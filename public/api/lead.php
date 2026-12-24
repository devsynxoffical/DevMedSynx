<?php
// Lead capture for devmedsynx.com: emails each lead and keeps a CSV copy outside the web root.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

const LEAD_TO   = 'info@devmedsynx.com';
const LEAD_FROM = 'website@devmedsynx.com';

function out(int $code, array $body): void { http_response_code($code); echo json_encode($body); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'Method not allowed']);

$raw  = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) $data = $_POST;

// Spam traps: hidden field must stay empty, form must take at least 3 seconds to fill.
if (!empty($data['website'])) out(200, ['ok' => true]);
if (isset($data['elapsed']) && (int)$data['elapsed'] < 3000) out(200, ['ok' => true]);

$clean = function ($v, int $max = 300): string {
  $v = is_string($v) ? $v : '';
  $v = trim(preg_replace('/[\r\n\t]+/', ' ', $v));
  return mb_substr(strip_tags($v), 0, $max);
};

$type  = $clean($data['type'] ?? 'audit', 30);
$email = filter_var($clean($data['email'] ?? '', 200), FILTER_VALIDATE_EMAIL);
if (!$email) out(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);

$fields = [
  'Type'            => $type,
  'Name'            => $clean($data['name'] ?? ''),
  'Email'           => $email,
  'Phone'           => $clean($data['phone'] ?? '', 40),
  'Practice'        => $clean($data['practice'] ?? ''),
  'Specialty'       => $clean($data['specialty'] ?? ''),
  'State'           => $clean($data['state'] ?? '', 60),
  'Current billing' => $clean($data['method'] ?? '', 60),
  'Message'         => $clean($data['message'] ?? '', 3000),
  'Page'            => $clean($data['page'] ?? '', 300),
  'Referrer'        => $clean($data['referrer'] ?? '', 300),
  'UTM'             => $clean($data['utm'] ?? '', 300),
  'Submitted'       => gmdate('Y-m-d H:i:s') . ' UTC',
  'IP'              => $_SERVER['REMOTE_ADDR'] ?? '',
];

// Simple per-IP throttle: max 5 submissions per 10 minutes.
$store = dirname(__DIR__, 2) . '/devmedsynx-leads';
if (!is_dir($store)) @mkdir($store, 0750, true);
$throttle = $store . '/throttle-' . md5($fields['IP']) . '.json';
$hits = is_file($throttle) ? (json_decode((string)file_get_contents($throttle), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => $t > time() - 600));
if (count($hits) >= 5) out(429, ['ok' => false, 'error' => 'Too many requests. Please call us instead.']);
$hits[] = time();
@file_put_contents($throttle, json_encode($hits));

// Backup copy, in case email delivery fails.
$csv = $store . '/leads.csv';
$isNew = !is_file($csv);
if ($fh = @fopen($csv, 'a')) {
  if ($isNew) fputcsv($fh, array_keys($fields));
  fputcsv($fh, array_values($fields));
  fclose($fh);
}

$label   = $type === 'newsletter' ? 'Newsletter signup' : 'New audit request';
$subject = $label . ': ' . ($fields['Practice'] ?: $fields['Name'] ?: $email);
$body = '';
foreach ($fields as $k => $v) if ($v !== '') $body .= str_pad($k . ':', 18) . $v . "\n";
$headers = [
  'From: DevMedSynx Website <' . LEAD_FROM . '>',
  'Reply-To: ' . $email,
  'Content-Type: text/plain; charset=UTF-8',
];
$sent = @mail(LEAD_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . LEAD_FROM);

out(200, ['ok' => true, 'mailed' => (bool)$sent]);
