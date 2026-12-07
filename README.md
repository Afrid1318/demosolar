# Aadil Solar Energy (ASE) - Corporate Website

A premium, production-ready, multi-page corporate website for **Aadil Solar Energy (ASE)** built using pure **HTML5, CSS3, and Vanilla JavaScript (ES6+)**. The design and technical architecture communicate engineering precision, utility-scale solar capabilities, and corporate reliability without external frameworks or backend runtime dependencies.

---

## 1. Project Structure

```
aadil-solar/
├── index.html              # Home Page (Hero, Company Intro, Expertise, Why ASE, Selected Projects, CTA)
├── about.html              # About Us (Company Profile, Mission, Vision, Technical Execution, Experience)
├── services.html           # Services (Turnkey EPC, BOOT/PPA, Mounting, Distribution, Approvals, MW, O&M, FAQ)
├── projects.html           # Projects Portfolio (All 15 brochure client records with live JS filtering)
├── contact.html            # Contact Page (3 Office locations, validated enquiry form, direct channels)
├── assets/
│   ├── about.jpg, contact.jpg, projects.jpg, services.jpg
│   ├── landing.mp4         # Homepage background video
│   ├── logo.png, logowhite.png, favicon.png
│   ├── contact/            # Numbered portfolio images (1.jpeg–8.jpeg)
│   └── service images      # Turnkey EPC, PPA, mounting, distribution, approvals, MW, and O&M
├── css/
│   ├── style.css           # Core design system, variables, typography, layouts, components
│   ├── responsive.css      # Fluid responsive breakpoints (desktop, tablet, mobile)
│   └── animations.css      # Smooth IntersectionObserver transitions & reduced-motion support
├── js/
│   ├── navigation.js
│   ├── projects-data.js, projects.js, project-detail.js
│   ├── contact.js, contact-map.js
│   └── main.js
├── _headers                # Security and cache headers for Netlify/Cloudflare Pages
├── robots.txt              # Search engine crawler directives
├── sitemap.xml             # XML sitemap for search indexation
└── README.md               # Documentation & deployment guide
```

---

## 2. Technology Stack & Zero-Build Architecture

- **Markup:** Semantic HTML5 with accessibility attributes (`aria-expanded`, `aria-hidden`, landmarks).
- **Styling:** Modular CSS3 utilizing CSS Custom Properties, modern CSS Grid, and Flexbox.
- **Scripting:** Vanilla JavaScript (ES6+) structured into modular, single-responsibility files.
- **Dependencies:** **Zero build tools, zero npm packages, zero server runtimes.** Directly deployable to any static host.

---

## 3. How to Run & Preview Locally

Because there are no compile or build steps:
1. **Directly open in browser:** Double-click `index.html` or drag it into any modern web browser (Chrome, Firefox, Safari, Edge).
2. **Via local static server (optional):**
   - Python 3: `python -m http.server 8000`
   - Node: `npx serve .`
   - VS Code Live Server extension.

## 4. Security, Caching, and Traffic

The site is static and has no application server or database. `_headers` supplies a Content Security Policy, browser security headers, and cache rules on hosts that support this file format, including Netlify and Cloudflare Pages. For Nginx, Apache, or another host, configure equivalent response headers and HTTPS at the host/CDN.

A CDN-backed static host is recommended for bursts of 1,000 concurrent visitors. The repository alone cannot guarantee or verify that capacity: validate it with a load test against the deployed domain and the selected host's limits. No website can be guaranteed “100% secure”; keep third-party dependencies updated and review host configuration and logs after deployment.

---

## 5. Linux Server Deployment (Apache / Nginx / cPanel)

### Method A: cPanel / Shared Hosting
1. Compress the project folder into a `.zip` archive.
2. Log into cPanel > File Manager.
3. Upload to `public_html/`.
4. Extract files so `index.html` resides directly in `public_html/`.

### Method B: Nginx (Ubuntu / Debian / CentOS)
1. Copy the directory files to `/var/www/aadilsolarenergy`:
   ```bash
   sudo rsync -avz ./ /var/www/aadilsolarenergy/
   sudo chown -R www-data:www-data /var/www/aadilsolarenergy
   sudo chmod -R 755 /var/www/aadilsolarenergy
   ```
2. Configure your Nginx server block (`/etc/nginx/sites-available/aadilsolarenergy`):
   ```nginx
   server {
       listen 80;
       server_name aadilsolarenergy.com www.aadilsolarenergy.com;
       root /var/www/aadilsolarenergy;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache static assets
       location ~* \.(png|jpg|jpeg|gif|ico|svg|css|js)$ {
           expires 30d;
           add_header Cache-Control "public, no-transform";
       }
   }
   ```
3. Test and reload Nginx:
   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

### Method C: Apache HTTP Server
Ensure `DocumentRoot` points to `/var/www/aadilsolarenergy` or add an `.htaccess` file for caching and clean URL rewriting.

---

## 6. Connecting the Contact Form to a Production Submission Service

The website is currently 100% static. When a user submits the enquiry form:
- Form fields are validated client-side for completeness and formatting.
- A transparent modal/alert displays advising the user to click the generated `mailto` link or telephone number directly.

### To enable automated backend form submissions (e.g. without building a custom backend):
1. **Using Formspree:**
   In `contact.html`, update the `<form>` tag:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
2. **Using Web3Forms:**
   Add `<input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">` inside the form.
3. **Using a custom PHP or Node.js endpoint:**
   In `js/contact.js`, replace the `window.location.href = mailtoUrl;` line with a standard `fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })`.

---

## 7. How to Update Client & Project Information

All 15 client records from the corporate brochure are defined semantically in `projects.html`.
To add or update records:
1. Open `projects.html`.
2. Locate the `<div class="project-grid">` container.
3. Add or edit an `<article class="project-card" data-category="..." data-district="...">`:
   ```html
   <article class="project-card" data-category="industrial" data-district="perambalur">
     <div class="project-visual">
       <img src="assets/projects.jpg" alt="Client Name Solar Installation" loading="lazy">
       <span class="project-category-tag">Industry Type</span>
     </div>
     <div class="project-body">
       <h3 class="project-title">Client Name</h3>
       <div class="project-location">
         <svg ...></svg>
         <span>Location, District</span>
       </div>
       <p class="project-desc">Description of the installation.</p>
     </div>
   </article>
   ```

---

## 8. Company Information Source of Truth

- **Company Name:** Aadil Solar Energy (ASE)
- **Tagline:** POWER OF NATURE
- **Experience:** 15+ Years in kW & MW solar execution across India (as recorded in company brochure).
- **Head Office:** 8A, 8B, Vardharajapuram, near Kiskindha, Kundrathur Taluk, Kanchipuram District, Chennai – 600132.
- **Registered Office:** 36A, Main Road, Thittachery, Nagapattinam District – 609703.
- **Branch Office:** No. 1103, 11th Floor, Sattava Building, Avinashi Road, Coimbatore.
- **Telephone:** +91 9894384197
- **Email:** info@aadilsolarenergy.com
- **Website:** www.aadilsolarenergy.com
