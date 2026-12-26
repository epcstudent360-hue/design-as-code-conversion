<?php
// Shared helpers for the two payment endpoints. Not opened directly.
declare(strict_types=1);

require __DIR__ . '/config.php';
if (is_file(__DIR__ . '/keys.php')) require __DIR__ . '/keys.php';
defined('RAZORPAY_KEY_ID') || define('RAZORPAY_KEY_ID', '');
defined('RAZORPAY_KEY_SECRET') || define('RAZORPAY_KEY_SECRET', '');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function read_json_body(): array {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, ['error' => 'Method not allowed.']);
    $raw = file_get_contents('php://input', false, null, 0, 20000);
    $data = json_decode($raw === false ? '' : $raw, true);
    if (!is_array($data)) reply(400, ['error' => 'Invalid request.']);
    return $data;
}

function keys_ready(): bool {
    return RAZORPAY_KEY_ID !== '' && RAZORPAY_KEY_SECRET !== '';
}

function razorpay_api_base(): string {
    // Only used when testing on a developer machine; on Hostinger this is always Razorpay.
    $test = getenv('R1_TEST_API_BASE');
    return is_string($test) && $test !== '' ? rtrim($test, '/') : 'https://api.razorpay.com/v1';
}
