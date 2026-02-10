# SYB Builders Website - Complete Rebuild Task

## Objective
Transform the current website into a comprehensive, professional, multi-section website that showcases SYB Builders as the premier commercial construction company in Texas.

## New Assets Available
- **New Logo**: assets/syb-logo-250.png (use this for header)
- **New Logo Footer**: assets/syb-logo-footer.png (use in footer)
- **47 Project Photos** across categories:
  - Ventilation systems
  - Parking lot improvements  
  - High-quality finishes & floor refurbishing
  - Fencing & gates
  - Exterior finishes
  - Bus center projects
  - Drywall work
  - Interior finishes

## Header Requirements
1. Use new logo (assets/syb-logo-250.png)
2. Keep dark navbar (#1a1a2e background)
3. Make logo HIGHLY visible with gold accents
4. Maintain responsive navigation
5. Keep gold CTA button for Contact

## Pages to Expand & Enhance

### 1. Home Page (index.html)
**Current:** Basic hero + previews
**Target:** Comprehensive landing page with:
- Hero section with compelling value proposition
- "Why Choose SYB" section (4-6 benefit cards)
- Services overview (grid of 8 services)
- Featured projects gallery (12+ photos)
- Process/workflow section (how we work: 4-5 steps)
- Stats section (animated counters)
- Client testimonials section (3-5 testimonials)
- Service areas map/list (Texas cities)
- Multiple CTAs throughout
- Rich content: 2000+ words

### 2. About Page (about.html)
**Target:** Deep dive into company story
- Page header with compelling subtitle
- Company history/story (3-4 paragraphs)
- Mission/vision/values section
- Team section (if photos available, otherwise skip)
- Why choose us (expanded: 6-8 points)
- Stats section
- Photo gallery (12+ project photos)
- Certifications/awards section
- Service area details
- CTA section
- Rich content: 1500+ words

### 3. Services Page (services.html)
**Target:** Comprehensive service catalog
- Page header
- Main 8 services with detailed descriptions (each 150+ words):
  1. Office Space Modernization
  2. Medical Facility Renovations
  3. Tenant Build-Outs
  4. Truck Dealership Renovations
  5. Extensions & Add-Ons
  6. Metal Buildings
  7. Small Commercial Projects
  8. Large-Scale Warehouse Construction
- Additional specialty services section:
  - Ventilation systems
  - Parking lot improvements
  - Exterior finishes
  - Fencing & gates
  - Floor refurbishing
  - Drywall installation
- Service process section (consultation → planning → execution → completion)
- Photo showcase (20+ categorized photos)
- Multiple CTAs
- Rich content: 2500+ words

### 4. Projects Page (projects.html)
**Target:** Comprehensive portfolio
- Page header
- Project categories/filter tabs (if possible with CSS/JS)
- 30+ project cards with photos
- Organize by category:
  - Commercial Buildings
  - Office Renovations
  - Medical Facilities
  - Dealerships
  - Exterior Work
  - Interior Finishes
  - Specialty Projects
- Each project with title, category, brief description
- Before/after section if applicable
- CTA sections
- Rich content: 1000+ words

### 5. Contact Page (contact.html)
**Target:** Multiple contact methods
- Page header
- Contact form (enhanced with validation messaging)
- Contact information cards
- Service area map/description
- Hours of operation
- Emergency contact info
- Social proof (reviews/ratings if available)
- CTA for phone/email
- Rich content: 800+ words

## Design Requirements
1. **Consistent Brand Colors:**
   - Primary Gold: #FFD700
   - Primary Dark: #FFC107
   - Dark: #1a1a2e
   - White backgrounds, dark text

2. **Typography:**
   - Headings: Bold, impactful (Montserrat, 700-900 weight)
   - Body: Readable (Open Sans, 400-600 weight)
   - Plenty of white space

3. **Animations:**
   - Smooth, professional (not too fast)
   - Staggered entrances
   - Hover effects on cards/images
   - Keep existing animation styles

4. **Responsiveness:**
   - Mobile-first
   - Breakpoints at 768px, 1024px, 1440px
   - Touch-friendly buttons

5. **Photos:**
   - Use ALL 47 photos throughout the site
   - High-quality display (object-fit: cover)
   - Lazy loading ready
   - Shadows and rounded corners
   - Hover zoom effects

## SEO Optimization
- Unique meta descriptions per page (150-160 chars)
- Descriptive alt text on all images
- Semantic HTML5 structure
- Schema.org markup for business (add to footer)
- Internal linking between pages
- Clear heading hierarchy (H1, H2, H3)

## Content Guidelines
- Professional, confident tone
- Focus on benefits, not just features
- Use active voice
- Include specific details (20+ years, 500+ projects, Texas-based)
- Social proof throughout
- Clear CTAs every 2-3 sections

## Technical Requirements
- Valid HTML5
- Clean, organized CSS (keep existing styles.css structure)
- Minimal JavaScript (keep existing main.js, enhance if needed)
- Fast load times (optimize image references)
- Print-friendly (basic print styles)

## Footer Updates
- Use new footer logo (syb-logo-footer.png)
- Company info, quick links, contact
- Business hours
- Service areas
- Copyright
- Social media links placeholders

## New Sections to Add

### Testimonials Component
```html
<section class="testimonials section-padding">
  <!-- 3-5 testimonial cards with:
       - Quote
       - Client name
       - Company/project
       - Star rating (5 stars)
  -->
</section>
```

### Process Component
```html
<section class="process section-padding">
  <!-- 4-5 step cards showing workflow:
       1. Consultation
       2. Planning & Design
       3. Execution
       4. Quality Check
       5. Completion
  -->
</section>
```

### Service Areas Component
```html
<section class="service-areas section-padding">
  <!-- List of Texas cities/regions served -->
</section>
```

## Priority Order
1. Update header with new logo across all pages
2. Expand home page (most important)
3. Expand services page
4. Expand projects page with all photos
5. Expand about page
6. Enhance contact page
7. Update footer
8. Add new CSS for new sections
9. Final polish & testing

## Success Criteria
- Each page 1000+ words minimum
- All 47 photos used
- 5+ CTAs per page
- Professional, cohesive design
- Fast, smooth animations
- Mobile responsive
- No broken links
- Clean, maintainable code

## Files to Modify
- index.html
- about.html
- services.html
- projects.html
- contact.html
- css/styles.css (add new sections)
- Update logo references

## DO NOT Modify
- js/main.js (unless enhancing)
- File structure
- Existing animation timing functions

When complete, the website should be a comprehensive, impressive showcase that positions SYB Builders as the top choice for commercial construction in Texas.
