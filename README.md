# Saad El Haddadi — Property Consultant Website

A responsive, single-page consultant website built with plain HTML, CSS and JavaScript. No build tools or dependencies required.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
cd saad-el-haddadi-website
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` — all content and contact details
- `styles.css` — design, layout and responsive rules
- `script.js` — mobile menu, scroll reveals, FAQ, enquiry form
- `assets/favicon.svg` — site icon
- `assets/profile-placeholder.svg` — fallback portrait shown until a real photo is added

## Add your LinkedIn profile photo

LinkedIn blocks automated downloads of profile photos behind a sign-in wall, so the photo could not be pulled automatically.

1. Open <https://www.linkedin.com/in/saadelhaddadi> while signed in.
2. Right-click your profile photo → **Save image as…** (or open it in a new tab and save it).
3. Save it in `assets/` with the exact filename **`saad-profile.jpg`**.

The About section automatically loads `assets/saad-profile.jpg`. Until that file exists, the elegant monogram placeholder is shown instead. If your saved image is PNG or WebP, either rename it to `saad-profile.jpg` after converting, or update the `src` in `index.html` (and the matching fallback filename in its `onerror` attribute).

## Edit the content

- **Contact details** appear in the Contact section and Footer of `index.html`, plus the WhatsApp links (`https://wa.me/971581803404`).
- **Properties** are illustrative examples, clearly labelled as such on the page. Replace the three cards in the “Featured properties” section with your live listings (image, area, title, description, price and enquiry link).
- **Contact form** opens the visitor's email app with a prefilled message addressed to `saadelhaddadi@outlook.com`. To collect enquiries on the site instead, connect a form service (Formspree, FormSubmit, Netlify Forms, etc.) in `script.js`.
- **Colours and fonts** are defined as variables at the top of `styles.css`.

## Contact details included

- Instagram: [@h.0.sa](https://www.instagram.com/h.0.sa)
- Phone / WhatsApp: +971 58 180 3404
- Email: [saadelhaddadi@outlook.com](mailto:saadelhaddadi@outlook.com)
- LinkedIn: [linkedin.com/in/saadelhaddadi](https://www.linkedin.com/in/saadelhaddadi)

## Sections

Hero · About · Services (6) · Featured properties · Working process · Promise · FAQ · Contact · Footer · Floating WhatsApp button.
