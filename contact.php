<?php
/**
 * Secure Contact Form Handler — Ananya Dutta Portfolio
 * -----------------------------------------------------------------------------
 * Upload alongside index.html on any PHP-enabled hosting (cPanel, Apache, etc.).
 * Replace $recipient_email below with your real receiving email address.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed.'
    ]);
    exit;
}

// Configure your real email address here
$recipient_email = 'dattaananya601@gmail.com';
$site_domain = $_SERVER['SERVER_NAME'] ?? 'localhost';
$from_email = 'noreply@' . preg_replace('/[^a-zA-Z0-9.-]/', '', $site_domain);

// Read JSON or standard form-encoded payload
$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot check (bots fill hidden fields)
if (!empty($data['website'])) {
    echo json_encode(['success' => true, 'message' => 'Inquiry received.']);
    exit;
}

// Helper to prevent header injection & clean text
function clean_line(string $value, int $max = 200): string {
    $value = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value);
    $value = trim(strip_tags($value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

$name     = clean_line((string)($data['name'] ?? ''), 120);
$email    = filter_var(trim((string)($data['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$business = clean_line((string)($data['business'] ?? ''), 140);
$service  = clean_line((string)($data['service'] ?? ''), 140);
$budget   = clean_line((string)($data['budget'] ?? 'Prefer to discuss'), 100);
$message  = trim(strip_tags((string)($data['message'] ?? '')));
$message  = function_exists('mb_substr') ? mb_substr($message, 0, 4000) : substr($message, 0, 4000);

// Validate required fields
if (strlen($name) < 2) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter your name.']);
    exit;
}
if (!$email) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}
if ($service === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please select a service.']);
    exit;
}
if (strlen($message) < 10) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please provide brief project details.']);
    exit;
}

// Ensure a receiving email is configured
if (empty($recipient_email) || !filter_var($recipient_email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'message' => 'Please configure a valid $recipient_email inside contact.php before launching.'
    ]);
    exit;
}

// Compose plain-text email
$subject = 'New Portfolio Inquiry: ' . $service . ' — ' . $name;
$bodyLines = [
    'You received a new inquiry from your portfolio website.',
    '-------------------------------------------------------',
    'Name: ' . $name,
    'Email: ' . $email,
    'Business Name: ' . ($business !== '' ? $business : 'Not provided'),
    'Service Required: ' . $service,
    'Monthly Ad Budget: ' . ($budget !== '' ? $budget : 'Prefer to discuss'),
    '',
    'Project Details:',
    $message,
    '',
    '-------------------------------------------------------',
    'Sent at: ' . gmdate('Y-m-d H:i:s') . ' UTC',
];
$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Portfolio Contact <' . $from_email . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($recipient_email, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode([
        'success' => true,
        'message' => 'Your inquiry has been sent successfully.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server email delivery is unavailable right now.'
    ]);
}
