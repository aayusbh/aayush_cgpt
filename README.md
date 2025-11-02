# project-name (Personal site — Aayush Bhatta style)

A minimal, responsive, accessible personal website recreated from a dark-themed design screenshot. Mobile-first, performance-minded, and ready to deploy to GitHub Pages.

## Features
- Pixel-oriented recreation of the provided design (dark theme).
- Semantic HTML5 and accessible markup (skip link, ARIA, keyboard friendly).
- Responsive layout (mobile / tablet / desktop).
- Smooth scroll navigation and mobile hamburger menu.
- Lazy-loaded images for performance.
- CSS variables for color/spacing; easy to theme.
- Minimal JS and no heavy dependencies.

## Installation
1. Clone this repository:
```bash
git clone https://github.com/<your-username>/project-name.git
cd project-name
```
2. Replace `images/profile.jpg` with your profile photo.
3. Edit content in `index.html` (posts, links, email).
4. Commit and push.

## File structure
```
project-name/
├── index.html
├── css/
│   ├── styles.css
│   └── responsive.css
├── js/
│   └── script.js
├── images/
│   └── profile.jpg (replace)
├── assets/
│   └── icons/ (favicons, svg icons)
├── README.md
└── .gitignore
```

## Deployment (GitHub Pages)
1. Create a new repo (or use an existing one).
2. Push the project to `main` (or `gh-pages`).
3. In repo Settings → Pages, set the source to `main` branch root (or the branch where `index.html` sits).
4. Save — the site will be available at `https://<username>.github.io/<repo>/` (or custom domain if configured).

## Accessibility & Performance
- Images use `loading="lazy"`.
- Keyboard navigation and focus states are defined.
- `prefers-reduced-motion` respected.
- Minimal external requests (only Google Fonts).

## Customization
- Update CSS variables at the top of `css/styles.css` to change color scheme and spacing.
- Replace the Google Font by editing the `<link>` in `index.html`.

## Credits
Design recreation based on the provided screenshot. Icons and images: replace with appropriate images or Unsplash credits.

## License
MIT — feel free to reuse and adapt.
