# CURANEST Client Website Demo

A responsive static HTML/CSS/JavaScript website with a separate browser-based admin content-editor demo.

## Project structure

```text
client-curanestwellness/
├── index.html
├── admin.html
├── css/
│   ├── styles.css
│   └── admin.css
├── js/
│   ├── script.js
│   └── admin.js
├── .nojekyll
├── robots.txt
└── sitemap.xml
```

## Run locally

From the repository root:

```powershell
python -m http.server 8000
```

Open http://localhost:8000/

## Admin demo

Open http://localhost:8000/admin.html

- Username: `admin`
- Password: `CuraNest@2026`

The editor updates the homepage hero, About text, contact details and SEO title/description. Changes are stored in the current browser's localStorage so they can be previewed in that same browser.

## Important production limitation

This repository is a static GitHub Pages demo. The admin credentials are visible in client-side JavaScript, and edits are stored only in the browser where they were made. This is not secure authentication, a production CMS, or shared content storage. Before client production use, connect a real authentication provider and a secured CMS/backend (for example, a role-protected API and database). Never use the demo credentials for real accounts.

## SEO

The public page includes a descriptive title, meta description, canonical URL, Open Graph metadata, Twitter card metadata, robots directive and LocalBusiness structured data. Verify the final production domain and business details before launch. A sitemap and robots.txt are included for the GitHub Pages project URL.

## Enquiry form

The enquiry form validates required fields and opens WhatsApp with the entered information. It does not store leads. Confirm the clinic's WhatsApp number and privacy wording before launch.

## Content and compliance

Verify clinic details, fees, credentials, service descriptions, statistics, images and testimonials with the client. Medical and wellness claims should be evidence-based and reviewed by a qualified professional. Do not present complementary therapies as a replacement for medical diagnosis or treatment.
