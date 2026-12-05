# Reon Infotech Website

A responsive four-page website prototype built with plain HTML, CSS and JavaScript.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `manufacturing.html` — Manufacturing
- `contact.html` — Contact and enquiry form

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## Editing
- Page text and section order: edit the relevant HTML page.
- Shared colours, typography, spacing and responsive layouts: `assets/css/styles.css`.
- Navigation, mobile menu, reveal animations and footer year: `assets/js/main.js`.
- Replace photographs in `assets/images/` and keep the same filenames, or update the corresponding `src` paths in the HTML.
- Brand asset: `assets/brand/reon-logo.webp`.

## Enquiry form setup — required before launch
The Contact page uses FormSubmit (`https://formsubmit.co/reoninfotech@gmail.com`) as a simple email delivery service. On the first real submission, FormSubmit sends an activation email to `reoninfotech@gmail.com`. The mailbox owner must open that email and activate the form. Test a submission after activation. The form is not guaranteed to deliver enquiries until this activation and a live-domain test are completed.

Before launch:
1. Replace the `_next` hidden field in `contact.html` with the real thank-you page URL (or remove it to use the provider's default confirmation page).
2. Confirm the address spelling and Google Maps pin.
3. Confirm that the group/event photograph is appropriate to publish and that people pictured have consented.
4. Confirm all manufacturing categories and descriptions.
5. Add a privacy notice and consent wording appropriate to the business and applicable law.
6. Test form delivery, spam handling, phone/email links, navigation and mobile layout.

## Content accuracy notes
- Machine labels are deliberately broad where the photo does not establish an exact type or model.
- The visible EHP 200 marking is described as such; no additional specification is claimed.
- Photos are from the files supplied for this project. Do not present external illustrative imagery as Reon-owned equipment.
- The address is reproduced from the details supplied in the project and should be checked before publishing.

## Deployment
Upload the complete folder to a static host or web server while preserving the folder structure. Configure HTTPS and connect the intended domain.

## Motion and interactions
- Subtle hero background drift and animated accent beam.
- Scroll-reveal entrance effects on selected sections.
- Hover lift and image zoom on cards and photographs.
- People photo carousel auto-advances every 5.2 seconds, pauses on hover/focus, and has manual arrows/dots.
- Click or keyboard-activate supported photographs to open an accessible image lightbox; press Escape or the close button to dismiss.
- Motion respects the visitor's reduced-motion system preference.

- The People Behind the Work carousel uses the two latest user-supplied Reon-branded photographs: team courtyard and campus aerial view. Slides automatically advance, support arrows/dots, and use a smooth horizontal transition.
