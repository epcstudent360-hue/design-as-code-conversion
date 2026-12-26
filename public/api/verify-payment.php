<?php
// Confirms that a payment really came from Razorpay (signature check) before showing the thank-you page.
declare(strict_types=1);
require __DIR__ . '/_razorpay.php';

$in = read_json_body();
if (!keys_ready()) reply(503, ['error' => 'Online payment is not switched on yet.']);

$order = is_string($in['order_id'] ?? null) ? $in['order_id'] : '';
$payment = is_string($in['payment_id'] ?? null) ? $in['payment_id'] : '';
$signature = is_string($in['signature'] ?? null) ? $in['signature'] : '';

if ($order === '' || $payment === '' || $signature === '') reply(400, ['ok' => false, 'error' => 'Missing payment details.']);

$expected = hash_hmac('sha256', $order . '|' . $payment, RAZORPAY_KEY_SECRET);
if (!hash_equals($expected, $signature)) reply(400, ['ok' => false, 'error' => 'Payment could not be verified.']);

reply(200, ['ok' => true]);
