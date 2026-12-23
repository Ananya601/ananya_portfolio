<?php
/**
 * Ananya Dutta Portfolio — WordPress Theme Functions
 * Copy the root `assets/` folder into this theme folder when installing in WordPress.
 */

if (!defined('ABSPATH')) {
    exit;
}

function ananya_portfolio_setup(): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'gallery', 'caption', 'style', 'script']);
}
add_action('after_setup_theme', 'ananya_portfolio_setup');

function ananya_portfolio_assets(): void {
    wp_enqueue_style(
        'ananya-google-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'ananya-portfolio-styles',
        get_template_directory_uri() . '/assets/css/styles.css',
        ['ananya-google-fonts'],
        '1.0.0'
    );

    wp_enqueue_script(
        'ananya-portfolio-data',
        get_template_directory_uri() . '/assets/js/data.js',
        [],
        '1.0.0',
        true
    );

    wp_enqueue_script(
        'ananya-portfolio-main',
        get_template_directory_uri() . '/assets/js/main.js',
        ['ananya-portfolio-data'],
        '1.0.0',
        true
    );

    // Override static form endpoint with secure WordPress AJAX handler
    wp_add_inline_script(
        'ananya-portfolio-data',
        'if (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.contact) { window.PORTFOLIO_DATA.contact.endpoint = ' . wp_json_encode(admin_url('admin-ajax.php?action=ananya_contact')) . '; }',
        'after'
    );
}
add_action('wp_enqueue_scripts', 'ananya_portfolio_assets');

function ananya_handle_contact_ajax(): void {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '', true);
    if (!is_array($data)) {
        $data = $_POST;
    }

    if (!empty($data['website'])) {
        wp_send_json(['success' => true, 'message' => 'Inquiry received.']);
    }

    $name     = sanitize_text_field($data['name'] ?? '');
    $email    = sanitize_email($data['email'] ?? '');
    $business = sanitize_text_field($data['business'] ?? '');
    $service  = sanitize_text_field($data['service'] ?? '');
    $budget   = sanitize_text_field($data['budget'] ?? 'Prefer to discuss');
    $message  = sanitize_textarea_field($data['message'] ?? '');

    if (strlen($name) < 2 || !is_email($email) || $service === '' || strlen($message) < 10) {
        wp_send_json(['success' => false, 'message' => 'Please complete all required fields.'], 422);
    }

    $to = get_option('admin_email');
    $subject = 'New Portfolio Inquiry: ' . $service . ' — ' . $name;
    $body = "Name: {$name}\nEmail: {$email}\nBusiness: {$business}\nService: {$service}\nBudget: {$budget}\n\nDetails:\n{$message}";
    $headers = [
        'Content-Type: text/plain; charset=UTF-8',
        'Reply-To: ' . $name . ' <' . $email . '>',
    ];

    $sent = wp_mail($to, $subject, $body, $headers);
    if ($sent) {
        wp_send_json(['success' => true, 'message' => 'Your inquiry has been sent.']);
    }

    wp_send_json(['success' => false, 'message' => 'Unable to send email right now.'], 500);
}
add_action('wp_ajax_ananya_contact', 'ananya_handle_contact_ajax');
add_action('wp_ajax_nopriv_ananya_contact', 'ananya_handle_contact_ajax');
