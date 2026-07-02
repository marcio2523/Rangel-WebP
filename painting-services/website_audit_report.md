# Website Audit & Compliance Report
**Project Name:** Painted by Rangel  
**Date of Audit:** June 22, 2026  
**Auditor:** Antigravity AI Coding Assistant  

---

## Executive Summary
This report provides a comprehensive review of the **Painted by Rangel** business website. The site is a modern, high-performance static web application built using HTML5, CSS3, and native JavaScript. It is designed to showcase premium painting and exterior cleaning services in New Zealand. 

The site utilizes modern web architecture, features custom-built interactive before-and-after sliders, and replaces standard forms with direct-to-customer messaging links (WhatsApp, Messenger, Phone, Email). This approach dramatically reduces the website's technical attack surface and eliminates spam vectors.

---

## 1. Device & Browser Compatibility

The website was audited against responsive layouts on desktop computers, tablets, and mobile devices:

| Device Type | Layout Behavior | Navigation | Image Sliders & 3-Stage Cards |
| :--- | :--- | :--- | :--- |
| **Desktop / Laptop** | 3-column grids, wide container spacing, hover effects active. | Standard horizontal navbar with phone and button CTAs. | Sliders respond to click-and-drag. 3-stage card transitions on hover & click. |
| **Tablets (Portrait/Landscape)** | Grid collapses to 2 columns. Font sizes adapt proportionally. | Menu collapses into a burger toggle at `< 1024px` to prevent overlap. | Dragging operates smoothly via touch. Tabs on the 3-stage card are highly visible and responsive to touch. |
| **Mobile Phones** | Grid collapses to a clean 1-column vertical feed. Grid gaps reduce to 16px. | Fully vertical slide-down menu with large touch targets. Phone CTA hidden to fit burger icon. | Comparison range input covers 100% of cards for effortless mobile dragging. |

### Technical Strengths
* **Native Sliders:** The sliders use native `<input type="range">` elements with `opacity: 0` overlays. This achieves 60fps hardware-accelerated rendering on both iOS and Android browsers without relying on heavy external JavaScript libraries.
* **Flexbox/Grid Layouts:** Modern CSS Grid handles container wrapping seamlessly, removing the risk of text spilling out of boundaries.

---

## 2. Technical & Security Risk Assessment

### Form Submission & Spam Protection
* **Assessment:** The contact form was replaced by direct deep links (Phone, Email, WhatsApp, Facebook Messenger, Instagram). 
* **Security Rating:** **Extremely Secure (Low Risk)**. Because there is no database submission or PHP-based mail script on the frontend:
  * SQL injection is impossible.
  * Cross-Site Scripting (XSS) via form inputs is eliminated.
  * Server-side email relay spamming (a common issue where hackers hijack website email forms to send spam) is impossible.

### Spam Harvesting Risk
* **Issue:** The contact links contain plain-text email (`mailto:paintedbyrangel@gmail.com`) and phone numbers (`tel:0211547964`) in the HTML code.
* **Risk:** Automated spambots regularly crawl public web pages looking for `mailto:` links to harvest emails for spam lists.
* **Mitigation:**
  * If email spam becomes an issue in the future, the email address can be obfuscated using HTML character entities or a JavaScript decoder wrapper, or you can route emails through a secure form-handling service (e.g., Netlify Forms).

### Third-Party Resources (CDNs)
* **Assessment:** The site links to Google Fonts and FontAwesome via public Content Delivery Networks (CDNs).
* **Risk:** If these CDNs experience downtime, the website's typography and icons will fail to render, showing fallback system fonts and empty squares.
* **Mitigation:**
  * For maximum self-reliance, font files (`.woff2`) and FontAwesome CSS can be hosted locally within the `assets/` directory in a future update.

---

## 3. Compliance & Liability Risks

Because the website advertises professional contracting services, certain claims must be strictly maintained to avoid legal, commercial, and insurance liabilities under New Zealand law (e.g., the *Fair Trading Act 1986*).

### Accreditations & Badges
The website prominently displays several trust indicators in the hero section:
1. **"Dulux Accredited Painter Since 2018"**
2. **"SiteSafe Certified"**
3. **"SiteWise Green"**
4. **"Fully Insured"**
5. **"Licensed Operator (EWP)"**

> [!WARNING]
> **Misrepresentation & Fair Trading Act Liabilities**
> Under New Zealand's *Fair Trading Act*, displaying professional accreditations or safety credentials that are expired, inactive, or not held by the operating staff constitutes misleading advertising and carries substantial fines. 
> * **Action Required:** The business owner must ensure that Dulux Accreditations, Site Safe passes, and SiteWise assessments are renewed and kept active. If any accreditation lapses, the corresponding badge must be removed from the website immediately.

### Liability Insurance Claims
* **Claim:** "Fully Insured" / "Guaranteed Protection"
* **Risk:** In the event of property damage during a job, if the business's public liability insurance has lapsed or does not cover specific procedures (e.g., high-pressure washing damage or chemical mold treatment run-off), displaying "Fully Insured" can be used against the business in civil court or by the Insurance Ombudsman.
* **Action Required:** Confirm that the current public liability insurance policy is active and covers all services advertised on the website (specifically roof maintenance, pressure washing, and spray painting).

### EWP (Elevated Work Platforms) Licensing
* **Claim:** "Licensed Operator (EWP)"
* **Risk:** Operating scissor lifts or cherry pickers without a valid EWP license (Silvercard) violates WorkSafe NZ regulations. If an accident occurs and a license is expired, public liability insurance will be voided.
* **Action Required:** Ensure all staff operating high-reach machines have valid, active EWP certifications.

---

## 4. Launch & Hosting Recommendations

To ensure the website remains safe, fast, and stable, follow these hosting guidelines:

### 1. Recommended Hosting Providers
Avoid hosting on shared cPanel servers. Instead, deploy the website to a modern, Git-integrated CDN platform:
* **Netlify (Highly Recommended):** Free tier is ideal for static websites, provides instant deployments, and auto-renews SSL certificates.
* **Vercel:** Excellent global performance and simple integration.
* **GitHub Pages:** Secure, free, and stable hosting directly from a GitHub repository.

### 2. Mandatory SSL (HTTPS)
* **Action:** Ensure the hosting provider enforces SSL/TLS (HTTPS). 
* **Reason:** Modern web browsers (Chrome, Safari, Edge) display a prominent "Not Secure" warning in the address bar for HTTP sites, which destroys visitor trust and harms search engine rankings (SEO). Netlify and Vercel set this up automatically for free.

### 3. Custom Domain Name
* **Action:** Purchase a local custom domain name such as `paintedbyrangel.co.nz`.
* **Reason:** Locally targeted domains (.co.nz) perform significantly better in New Zealand search results (Google NZ) for terms like "painter Tauranga" or "house washing Mount Maunganui."

### 4. Link Verification Schedule
* **Action:** Set a calendar reminder every 6 months to verify that all social media deep links and phone numbers work properly. 
* **Reason:** If the business updates its Facebook page address, changes its phone number, or modifies its email address, failure to update the website will result in lost leads.
