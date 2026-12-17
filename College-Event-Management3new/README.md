# College Event Management System
## Introduction
A Web Technology mini project for announcing college events and taking student registrations.
## Objectives
Publish events clearly, simplify registration and give an admin one place to manage records.
## Technologies
HTML5, CSS3, vanilla JavaScript, browser localStorage.
## Features
Event search and category filter, event details, validated registration with reference number and duplicate check (USN + event), contact form, admin login, dashboard, event add/edit/delete, registration search/filter/delete, contact messages.
## Structure
index.html (layout), css/style.css, js/main.js (routing, storage, Home, About, Contact), js/events.js (sample data, cards, search), js/registration.js, js/admin.js, build.py (merges everything into one file for hosting).
The pages are sections of one HTML file, switched by the URL hash. Events show an SVG illustration for their category until the admin uploads a photograph (Add or Edit event). Photos are resized with canvas and saved in localStorage, so they appear only in that browser. localStorage holds only a few megabytes.
## Design
Sticky navigation, hero with the next upcoming event, equal-height event cards, readable dates and highlighted dashboard statistics.
## How to run
Open index.html in a browser. No server or install needed.
## Admin login
Username: admin. Password: admin123.
## HTML5
Semantic tags (header, nav, main, article, footer), dialog, and email, tel, date and time inputs.
## CSS3
Variables, flexbox, grid, media queries and hover transitions.
## JavaScript
Renders pages, handles events, validates forms and filters lists. User text is escaped before display.
## localStorage
Stores events, registrations and messages as JSON text in the visitor's browser. Each browser has its own copy: the admin only sees data entered on that same device. Login is for demonstration only and is not secure, since the password is visible in the source.

## Run it
1. Unzip the file.
2. Double-click index.html (Chrome or Edge). Keep the css and js folders beside it.
3. After editing code, run `python build.py` only if you want a new single-file copy for hosting.
