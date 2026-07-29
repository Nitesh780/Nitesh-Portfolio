# Nitesh Kumawat — Personal Portfolio

A modern, premium-quality personal portfolio website built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **Dark Theme** — Sleek dark UI with glassmorphism cards
- **Custom Cursor** — Smooth animated cursor with hover effects
- **Scroll Progress Bar** — Visual reading progress indicator
- **Typing Animation** — Rotating text animation in the hero section
- **AOS Animations** — Scroll-triggered entrance animations
- **Loading Screen** — Animated loader with progress bar
- **Responsive Design** — Fully mobile-friendly layout
- **Back to Top** — Smooth scroll button
- **SEO Ready** — Meta tags, Open Graph, Twitter Card support

## 📁 File Structure

```
Portfolio-Website-Template-main/
├── index.html          ← Main portfolio page (entry point)
├── css/
│   └── portfolio.css   ← All custom styles (dark theme, animations)
├── js/
│   └── portfolio.js    ← All interactive functionality
├── images/             ← Project images (add your own)
├── robots.txt          ← SEO: Search engine crawl rules
├── sitemap.xml         ← SEO: Site structure for search engines
└── README.md           ← This file
```

## 🚀 How to Run

### Option 1 — Open Directly (simplest)
Just open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).

### Option 2 — Local Development Server (recommended)
Using Python (built-in):
```bash
# Python 3
python3 -m http.server 8080

# Then visit: http://localhost:8080
```

Using Node.js:
```bash
npx serve .
# Then visit: http://localhost:3000
```

Using VS Code:
- Install the **Live Server** extension
- Right-click `index.html` → **Open with Live Server**

## 📝 TODO List (Before Deploying)

### Required — Fill in your actual URLs:
- [ ] **GitHub URL** — Search for `https://github.com/` and replace with your actual GitHub profile URL
- [ ] **LinkedIn URL** — Replace `https://linkedin.com/in/` with your LinkedIn profile URL
- [ ] **LeetCode URL** — Replace `https://leetcode.com/` with your LeetCode profile URL
- [ ] **Codeforces URL** — Replace `https://codeforces.com/profile/` with your Codeforces URL
- [ ] **CodeChef URL** — Replace `https://www.codechef.com/` with your CodeChef profile URL
- [ ] **Codolio URL** — Replace `https://codolio.com/` with your Codolio profile URL
- [ ] **Resume PDF** — Upload your resume PDF and replace `href="#"` in resume download links
- [ ] **Website URL** — Replace `TODO_WEBSITE_URL` in `sitemap.xml` and `robots.txt`

### Optional — Enhancements:
- [ ] **Your Photo** — Replace the "NK" initials in the hero with your actual photo:
  ```html
  <img src="images/your-photo.jpg" alt="Nitesh Kumawat" loading="lazy">
  ```
- [ ] **Project GitHub Links** — Replace `href="#"` in project cards with actual repo URLs
- [ ] **Project Demo Links** — Add live demo URLs for Decide-AI, ChainPass, Smart Traffic
- [ ] **OG Image** — Add an Open Graph image for social sharing previews
- [ ] **Favicon** — Add your favicon.ico to the root folder
- [ ] **Contact Form Backend** — Integrate EmailJS (free), Formspree, or a custom backend
- [ ] **Google Analytics** — Add your GA tracking ID if you want analytics

## 🎨 Design Customization

To change the color scheme, edit CSS custom properties at the top of `css/portfolio.css`:
```css
:root {
  --accent-primary:   #6c63ff;   /* Purple — main accent */
  --accent-secondary: #00d4ff;   /* Cyan — secondary accent */
  --bg-primary:       #080b14;   /* Background */
  /* ... */
}
```

## 🔧 External Dependencies (CDN — no install needed)

| Library        | Version | Purpose               |
|---------------|---------|----------------------|
| Inter Font    | —       | Body typography       |
| JetBrains Mono| —       | Code/mono typography  |
| Font Awesome  | 6.5.0   | Icons                 |
| AOS           | 2.3.1   | Scroll animations     |

## 📊 Sections

1. **Hero** — Name, typing animation, bio, CTA buttons, social links
2. **About** — Bio, personal details, info cards
3. **Education** — IIIT Lucknow B.Tech CSB with coursework
4. **Skills** — 6 categories: Languages, Frameworks, Backend, ML, AI, Core CS
5. **Projects** — Decide-AI, ChainPass, Smart Traffic Management
6. **Competitive Programming** — LeetCode, Codeforces, CodeChef stats
7. **Achievements** — 8 major achievements and awards
8. **Leadership** — ML Wing (Axios), NIVESH Finance Club
9. **Contact** — Email, phone, socials, contact form

## 🏗️ Built With

- **HTML5** — Semantic markup with ARIA accessibility attributes
- **Vanilla CSS** — Custom properties, Flexbox, CSS Grid, animations
- **Vanilla JavaScript** — No jQuery, no frameworks
- **AOS** — Animate on scroll library
- **Font Awesome** — Icon library

---

> Built for Nitesh Kumawat — IIIT Lucknow, 2026
