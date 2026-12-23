# Customization Guide — Ananya Dutta Portfolio

Your portfolio is structured so you can update almost everything from **one single file** (`assets/js/data.js`) without hunting through HTML.

## 1. Update Your Remaining Contact Details
Open `assets/js/data.js` and edit the `contact` object:
- `email`: Your real business email address.
- `whatsappNumber` / `whatsappDisplay`: Already configured to `+880 1882-247406`.
- `facebook`: Already configured with your Facebook link.
- `instagram`: Add your full Instagram profile URL.

Also open `contact.php` and update:
```php
$recipient_email = 'your-real-email@example.com';
```

## 2. Add Real Campaign Screenshots & Verified Case Studies
1. Save your anonymized Meta Ads or Google Ads screenshots inside `assets/images/campaigns/`.
2. Open `assets/js/data.js` and find `caseStudies`.
3. Set `screenshot` to the relative image path, for example:
   ```js
   screenshot: "assets/images/campaigns/meta-local-leadgen.png",
   ```
4. Update `audience`, `strategy`, `description`, and `performanceValue` with **real, verified facts only**.

> Tip: Always blur client account IDs, billing details, and private contact information before publishing screenshots.

## 3. Edit Work Experience Dates & Details
Open `assets/js/data.js` and edit the `experience` array (Sajgoch, Freelance Projects, Home Renovation, and Local Service Business projects).

## 4. Add Real Client Testimonials
Open `assets/js/data.js` and edit the `testimonials` array only once you have genuine, client-approved quotes.

## 5. Deploy Options
- **Static Hosting (Netlify, Vercel, GitHub Pages)**: Upload the root folder as-is. The contact form will validate and offer one-click pre-filled Email and WhatsApp buttons automatically.
- **PHP / cPanel Hosting**: Upload all files as-is and update `$recipient_email` in `contact.php`. Direct server email delivery works automatically.
- **WordPress Theme**: Copy `assets/` into `wordpress-theme/`, paste the `<main>` and `<header>`/`<footer>` sections from `index.html` into a `wordpress-theme/index.php` wrapper (using `wp_head()` / `wp_footer()` and `get_template_directory_uri()` for images), zip `wordpress-theme/`, and upload via **Appearance → Themes → Add New**.
