# CURANEST Wellness — Static Client Website

A responsive static HTML/CSS/JavaScript recreation of the public CURANEST Holistic Health Hub website.

## Pages / Sections
Home, About, Services, Consultation, Testimonials, Blog, Contact, plus FAQ.

## Run locally
Open `index.html` in a modern browser. No build tools or framework are required.

## Features
- Responsive navigation and mobile menu
- Service category filters
- Testimonial carousel
- FAQ accordion using native HTML details/summary
- Consultation form with browser validation and WhatsApp handoff
- Original website's Razorpay, WhatsApp and social destination links

## Image assets
The HTML/CSS currently references the live site's image assets at `https://curanestwellness.com/assets/...` because the image binaries could not be fetched from this runtime. The `assets/` directory is intentionally present for client-provided/licensed local copies. To make the project fully self-contained, place the authorized images there and update the corresponding URLs to local `assets/...` paths.

## Form handling
The consultation form validates in the browser and opens WhatsApp with the entered details. It does not store submissions or send data to a backend.

## Notes
This is a static front-end recreation based on publicly visible website content and navigation. It is not an exact pixel-perfect copy and does not include a CMS, database, or backend form processor. Confirm that you have permission to reuse the client's logos, photos and testimonials before production use.
