# Aspire Plus — Editing Guide

This folder contains the Aspire Plus website. The names in the HTML and CSS use simple, readable words.

## Main files
- `index.html` — home page
- `about.html` — about page
- `contact.html` — contact page
- `style.css` — website colours, fonts, spacing, layout and responsive styles
- `script.js` — menus, forms and other interactive behaviour

## How names are organised
- `container` — keeps page content aligned and limits its width
- `button`, `button-outline` — button styles
- `site-header`, `site-footer` — shared header and footer
- `page-hero` — the banner at the top of an inside page
- `section`, `section-alt` — page content sections
- `card`, `card-grid` — content cards and their layout
- `contact-form` — contact form
- `fade-in` — an element that animates into view

## Finding a section
Open the relevant `.html` file and search for its section ID, such as `services`, `about`, `contact`, `process`, or `values`. Each section ID is short and describes what that section contains. IDs used by forms and JavaScript (for example `submit-btn`, `form-message`, and `nav-toggle`) are kept consistent so the website continues to work.

## Making common changes
1. To change colours, fonts, spacing or appearance, open `style.css`.
2. To change page text, open that page's `.html` file.
3. To change menu or form behaviour, open `script.js`.
4. Keep class names lowercase and descriptive, using hyphens between words (for example `service-card`).
5. Give every section on the same page its own unique ID. Do not reuse an ID on the same page.

## Important
When changing a class name, update both the HTML and its matching CSS selector. When changing an ID, also update any links or JavaScript that refer to it.
