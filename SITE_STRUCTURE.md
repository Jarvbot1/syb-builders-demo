# SYB Builders Website - Multi-Page Structure

## Site Pages & URLs

### 1. Home Page
- **File:** `index.html`
- **URL:** `/` or `/index.html`
- **Purpose:** Main landing page with hero, company preview, services preview, and CTA
- **Content:**
  - Hero section with slideshow
  - About preview with stats
  - Services preview (3 featured services)
  - CTA section

### 2. About Page
- **File:** `about.html`
- **URL:** `/about.html`
- **Purpose:** Company information, history, and team
- **Content:**
  - Page header
  - Full about section with stats
  - Team/company image with badge
  - CTA section

### 3. Services Page
- **File:** `services.html`
- **URL:** `/services.html`
- **Purpose:** Complete list of all construction services
- **Content:**
  - Page header
  - 8 service cards:
    1. Office Space Modernization
    2. Medical Facility Renovations
    3. Tenant Build-Outs
    4. Truck Dealership Renovations
    5. Extensions & Add-Ons
    6. Metal Buildings
    7. Small Commercial Projects
    8. Large-Scale Warehouse Construction
  - CTA section

### 4. Projects Page
- **File:** `projects.html`
- **URL:** `/projects.html`
- **Purpose:** Portfolio/gallery of completed projects
- **Content:**
  - Page header
  - 6 project cards with images
  - Project categories
  - CTA section

### 5. Contact Page
- **File:** `contact.html`
- **URL:** `/contact.html`
- **Purpose:** Contact information and quote request form
- **Content:**
  - Page header
  - Contact information cards (Phone, Email, Location)
  - Contact form with fields:
    - Full Name
    - Phone Number
    - Email Address
    - Project Type (dropdown)
    - Project Details (textarea)

## Google Sitelinks URLs

When deploying to a domain (e.g., sybbuilders.com), use these URLs for Google Search Console sitelinks:

```
https://sybbuilders.com/
https://sybbuilders.com/about.html
https://sybbuilders.com/services.html
https://sybbuilders.com/projects.html
https://sybbuilders.com/contact.html
```

## Navigation Structure

All pages have consistent navigation:
- HOME → index.html
- ABOUT → about.html
- SERVICES → services.html
- PROJECTS → projects.html
- CONTACT → contact.html (styled as CTA button)

## Footer Links

All pages have consistent footer with:
- Quick Links (all 5 pages)
- Contact Info
- Company description

## SEO Benefits

1. **Separate URLs** for each page = better indexing
2. **Unique meta descriptions** per page
3. **Clear hierarchy** for search engines
4. **Sitelinks-ready** structure
5. **Mobile-friendly** responsive design
6. **Fast load times** (separate pages vs. one heavy page)

## Design Features

- Consistent header/navigation across all pages
- Page headers with gradient backgrounds
- CTA sections on all pages except contact
- Animated elements throughout
- Gold brand color (#FFD700) consistently applied
- Professional typography and spacing

## Next Steps for Deployment

1. Upload all HTML files to web server
2. Ensure proper .htaccess for clean URLs (optional)
3. Submit sitemap.xml to Google Search Console
4. Configure Google Sitelinks manually if needed
5. Test all internal links
6. Verify mobile responsiveness
7. Check page load speeds
