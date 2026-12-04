# Abhishek Prajapati: Portfolio

Pure HTML + CSS + vanilla JavaScript. No build step, no framework.

## Structure
```
index.html     website (never needs editing)
admin.html     add / edit projects, skills, certificates, profile
data/data.js   ALL content lives here
css/style.css  design system, theme, effects
js/main.js     renders sections from data.js
js/extras.js   aurora, spotlight cards, marquee, Ctrl+K palette
img/  pdf/     assets
```

## Add a project (30 seconds)
1. Drop the screenshot in `img/projects/`.
2. Open `admin.html` (via Live Server), fill the form, click Add.
3. Click **Download data.js** and replace `data/data.js`.
4. Push to GitHub.

## Notes
- Admin edits preview in your browser first; the live site changes only after you replace `data.js` and deploy.
- `admin.html` has no password. Keep it local or delete it before deploying.
- Press **Ctrl/Cmd + K** on the site for the command palette.


## Recent portfolio update
- Replaced `pdf/resume.pdf` with the refreshed ATS-friendly resume; the existing Resume button now serves this file.
- Added a dedicated Generative AI & LLM skill group, including RAG and Agentic AI (Learning), with icons.
- Project cards already open in a detailed case-view modal, similar to the certificate lightbox. Existing rendering code was left unchanged.

## Responsive / HD / animation layer (v5)
- `css/responsive.css`: loaded last. Fixes sideways scroll, adds 4K/2K scaling, tablet + phone + landscape layouts, hover effects (mouse) and tap feedback (touch).
- `js/polish.js`: staggered entrance animations, button ripple, image fade-in + broken-icon fallback, auto-hiding header on mobile.
- Fixed: Certificates 3D gallery was making the page scroll sideways; Projects diary "Open Folder" buttons were clipped on tablets.
- `css/robot.css` + `js/robot.js`: animated 3D robot on a spinning globe in the Certifications section (left side on desktop, centered under the gallery on tablet/phone). Click it to make it wave. It also reacts to the certificate arrows: holds out its hand and shows the certificate name below.
