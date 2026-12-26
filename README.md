# Margalla Web Works: Interactive Business Website

**Devixo Solutions, Web Development Internship Program · Task 02**

A responsive, five-page business website built by hand with HTML5, CSS3 and vanilla JavaScript. It is a demonstration site for **Margalla Web Works**, a small web studio in Islamabad that builds sites for local shops, clinics and schools.

> The studio, its people, clients, prices, address, phone number and email are all invented for this task. Contact details use `.example` addresses and `+92 51 000 0000`. The project pictures are original SVG illustrations, not real client work.

- **GitHub repository:** https://github.com/HishamRashid/devixo-business-website-task02
- **Live demo (GitHub Pages):** https://hishamrashid.github.io/devixo-business-website-task02/

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Typing headline, image slider, animated counters, ruled list of services with prices, a sample quote, call to action |
| About | `about.html` | Studio story, what we believe, 2020 to 2026 timeline, three team members |
| Services | `services.html` | Four services with starting prices, four-step process, FAQ accordion |
| Portfolio | `portfolio.html` | Six sample projects with a category filter |
| Contact | `contact.html` | Validated contact form and plain contact details |

## JavaScript features (all 8 from the task, plus 2 extras)

All code is in `js/main.js`, one function per feature, no libraries.

| # | Feature | Where | How it works |
|---|---|---|---|
| 1 | Responsive navigation menu | All pages | "Menu" button on screens up to 820 px. Updates `aria-expanded`, closes on link click, `Esc` or resize. |
| 2 | Image slider | Home | Four slides, previous / next buttons, dots, a "1 / 4" counter, keyboard arrows, touch swipe, autoplay that pauses on hover and focus. |
| 3 | FAQ accordion | Services | One answer open at a time, keyboard accessible, `aria-expanded` and `aria-controls`. |
| 4 | Form validation | Contact | Checks name, email, optional phone, subject and message (max 500). Inline errors, live character counter, success message. Nothing is sent anywhere. |
| 5 | Scroll-to-top button | All pages | "↑ Top" button appears after 500 px of scrolling. |
| 6 | Dark mode | All pages | Toggle button. Follows the system setting on the first visit, then remembers the choice in `localStorage`. |
| 7 | Animated counters | Home | Numbers count up when they scroll into view (`IntersectionObserver`). |
| 8 | Typing animation | Home | The headline types and deletes six business types. |
| + | Portfolio filter | Portfolio | Filter by All, Websites, Online shops, Booking, Redesigns. |
| + | Reveal on scroll | All pages | Sections fade in as they enter the screen. |

Motion respects `prefers-reduced-motion`.

## Technologies

- **HTML5**: semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `form`)
- **CSS3**: custom properties for the light and dark themes, Grid, Flexbox, media queries
- **Vanilla JavaScript**: no frameworks, no jQuery
- System fonts only (Georgia for headings), so there are no external requests

No Bootstrap, Tailwind, templates or UI libraries were used.

## Design

- One warm colour scheme: paper background, dark ink text, brick-red accent and a green secondary colour, with a matching dark theme
- Editorial layout: ruled lists, a few offset-shadow buttons, a sticky-note announcement, staggered portfolio grid
- Responsive from 320 px to 2560 px with no horizontal scrolling. Breakpoints: 1000, 820, 560 and 400 px. The hero is two columns on laptops and desktops and stacks on tablets and phones; a Menu button replaces the nav bar at 820 px and below
- Softly rounded buttons, slider and project pictures, a light header shadow, hover states on lists, and a wider layout on screens of 1500 px and up
- Accessible: skip link, visible focus, labelled form fields, `aria-live` errors, alt text on pictures

## Folder structure

```text
margalla-web-works/
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── favicon.svg
│   ├── slide-*.svg      (4 slider pictures)
│   └── project-*.svg    (6 portfolio pictures)
```

## Run it locally

```bash
git clone https://github.com/HishamRashid/devixo-business-website-task02.git
```

Open the folder and double-click `index.html`, or use the **Live Server** extension in VS Code. There is nothing to install or build.

## Deploy

**GitHub Pages:** repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.** The site goes live at `https://<username>.github.io/<repository>/` after about a minute.

**Netlify:** go to https://app.netlify.com/drop and drag the project folder onto the page. Or choose **Add new site → Import an existing project**, pick the GitHub repository, leave the build command empty and set the publish directory to `.`.

## Author

Ali · Web Development Intern, Devixo Solutions
