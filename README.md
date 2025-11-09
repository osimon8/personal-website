# Personal Website

A simple personal website for me

## Structure

This is a static website that uses reusable components for navigation and footer. All JavaScript is organized in the `js/` directory.

### File Organization

```
├── index.html
├── projects.html
├── astrophotography.html
├── styles.css
└── js/
    ├── partials.js    # Reusable HTML components (nav, footer)
    └── main.js        # Site interactivity (mobile menu, gallery filters)
```

### How Partials Work

Reusable components (navigation and footer) are stored as template strings in `js/partials.js`. This avoids CORS issues when opening files locally and works perfectly with S3 static hosting.

To modify the navigation or footer:
1. Edit the corresponding template string in `js/partials.js`
2. The changes will automatically apply to all pages

The partials are loaded into placeholder divs on each page:
```html
<div id="nav-placeholder"></div>
<!-- page content -->
<div id="footer-placeholder"></div>
``` 