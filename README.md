# Krishankant Shastri — Portfolio

**Design Style:** Neobrutalism (Neo-Brutalist)  
**Stack:** HTML5 · CSS3 · Vanilla JS (zero dependencies)

---

## 📁 Project Structure

```
portfolio/
├── index.html                 ← Single-page app entry point
├── assets/
│   ├── css/
│   │   ├── style.css          ← Design system + all component styles
│   │   ├── animations.css     ← Scroll animations, marquee, hover effects
│   │   └── responsive.css     ← Mobile / tablet breakpoints
│   ├── js/
│   │   ├── main.js            ← Scroll animations, nav, typing effect
│   │   └── contact.js         ← Contact form handling
│   └── images/
│       ├── profile/           ← Add: krishankant.jpg
│       ├── projects/          ← Add: cicd-project.png, exoplanet-dashboard.png, etc.
│       ├── certifications/    ← Add: aws-cloud-practitioner.jpg, etc.
│       └── achievements/      ← Add: byte2beat.jpg, vibeathon.jpg, etc.
└── documents/
    └── Krishankant_Resume.pdf ← Add your resume PDF here
```

---

## 🖼️ Adding Your Images

Every image slot has a placeholder comment in `index.html`. To replace:

1. Drop your image file in the correct `assets/images/` subfolder
2. In `index.html`, find the relevant `<!-- <img ... /> -->` comment
3. Uncomment the `<img>` tag and remove the placeholder `<div>` above it

### Profile photo
```html
<!-- In hero section, replace the placeholder div with: -->
<img src="assets/images/profile/krishankant.jpg" alt="Krishankant Shastri" class="hero-img" />
```

### Project screenshots
Files expected: `cicd-project.png`, `exoplanet-dashboard.png`, `crud-api.png`, `cloudfront-alb.png`, `serverless-api.png`

### Certification images
Files expected: `aws-cloud-practitioner.jpg`, `oracle-foundations.jpg`, `multicloud-architect.jpg`, `generative-ai.jpg`, `osint.jpg`, `sql-advanced.jpg`

### Achievement photos
Files expected: `byte2beat.jpg`, `vibeathon.jpg`, `gemini-hackathon.jpg`, `gitlab-ai.jpg`

---

## 🔗 Update Your Social Links

In `index.html`, search for `https://linkedin.com`, `https://github.com`, and `https://hackerrank.com` and replace with your actual profile URLs.

---

## 📬 Contact Form

The form currently simulates sending. To make it real:

**Option A — Formspree (free):**
1. Go to formspree.io and create a form
2. In `contact.js`, replace the `await new Promise(...)` with a real fetch call to your Formspree endpoint

**Option B — EmailJS (free):**
1. Sign up at emailjs.com
2. Follow their vanilla JS integration guide

---

## 🚀 Deployment

**GitHub Pages:**
```bash
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
# Enable Pages in repo Settings → Pages → Deploy from main
```

**Netlify:** Drag and drop the `portfolio/` folder at netlify.com/drop

**Vercel:** `npx vercel` in the portfolio directory

---

## 🎨 Design Tokens

Edit `assets/css/style.css` `:root` to change the palette:

```css
:root {
  --yellow: #FFEE00;   /* Primary accent */
  --black:  #000000;   /* Borders + text */
  --orange: #FF3D00;   /* CTA + highlights */
  --cyan:   #00E5FF;   /* Secondary accent */
  --bg:     #F5F5F0;   /* Page background */
}
```
