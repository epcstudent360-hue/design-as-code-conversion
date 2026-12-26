<?php
// Creates a Razorpay order for the strategy call, with the booking form details attached.
declare(strict_types=1);
require __DIR__ . '/_razorpay.php';

$in = read_json_body();
if (!keys_ready()) reply(503, ['error' => 'Online payment is not switched on yet. Please try again later.']);

function field(array $in, string $key, int $max): string {
    $v = isset($in[$key]) && is_string($in[$key]) ? trim($in[$key]) : '';
    $v = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $v) ?? '';
    return mb_substr($v, 0, $max);
}

$roles = ['Developer', 'Landowner'];
$types = ['Plotted development', 'Independent villa', 'Apartment', 'Commercial building', 'Other'];
$times = ['Morning (10 AM – 1 PM)', 'Afternoon (2 PM – 5 PM)', 'Evening (5 PM – 7 PM)'];

$role = field($in, 'role', 20);
$name = field($in, 'name', 80);
$email = field($in, 'email', 120);
$phone = preg_replace('/\D/', '', field($in, 'phone', 20)) ?? '';
$type = field($in, 'projectType', 40);
$location = field($in, 'location', 120);
$date = field($in, 'date', 10);
$time = field($in, 'time', 40);

if (strlen($phone) === 12 && str_starts_with($phone, '91')) $phone = substr($phone, 2);

$errors = [];
if (!in_array($role, $roles, true)) $errors['role'] = 'Please choose developer or landowner.';
if (mb_strlen($name) < 2) $errors['name'] = 'Please enter your full name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
if (!preg_match('/^[6-9]\d{9}$/', $phone)) $errors['phone'] = 'Please enter a valid 10-digit WhatsApp number.';
if (!in_array($type, $types, true)) $errors['projectType'] = 'Please choose your project type.';
if (mb_strlen($location) < 2) $errors['location'] = 'Please enter your project location.';
$d = DateTime::createFromFormat('!Y-m-d', $date);
if (!$d || $d->format('Y-m-d') !== $date) $errors['date'] = 'Please choose a date.';
if (!in_array($time, $times, true)) $errors['time'] = 'Please choose a time window.';
if ($errors) reply(422, ['error' => 'Please check the highlighted fields.', 'fields' => $errors]);

$amount = (int) round(CALL_PRICE_RUPEES * 100);
$payload = [
    'amount' => $amount,
    'currency' => 'INR',
    'receipt' => 'r1_' . gmdate('ymdHis') . '_' . bin2hex(random_bytes(3)),
    'notes' => [
        'booking_for' => 'Property Sales Strategy Call',
        'role' => $role,
        'name' => $name,
        'email' => $email,
        'whatsapp' => '+91' . $phone,
        'project_type' => $type,
        'project_location' => $location,
        'preferred_date' => $date,
        'preferred_time' => $time,
    ],
];

$ch = curl_init(razorpay_api_base() . '/orders');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_USERPWD => RAZORPAY_KEY_ID . ':' . RAZORPAY_KEY_SECRET,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 20,
]);
$body = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
curl_close($ch);

$order = is_string($body) ? json_decode($body, true) : null;
if ($status !== 200 || !is_array($order) || empty($order['id'])) {
    error_log('Razorpay order failed: HTTP ' . $status . ' ' . (is_string($body) ? substr($body, 0, 300) : 'no response'));
    reply(502, ['error' => 'Could not start the payment. Please try again in a minute.']);
}

reply(200, [
    'key' => RAZORPAY_KEY_ID,
    'order_id' => $order['id'],
    'amount' => $amount,
    'currency' => 'INR',
]);
