# Versalo
A fictional storefront translation demo made with AI assistance. [Open the demo](https://j0rgel0.github.io/versalo-storefront/).

The signup demo validates locally and pushes a single anonymous event to the in-memory data layer. It has no backend, external requests for analytics, tracking cookies or payment processing. No form data leaves the browser.

## Reproduce
Run `python -m http.server 8080` from this directory and open http://localhost:8080. Change the product language. Try blank fields, a whitespace-only name, and an invalid address. Correct the fields and submit with Enter. The URL should stay put and the success message should receive focus. Inspect `window.dataLayer` for one generate_lead event and a starter plan. Use a 390 pixel viewport to check the full page width.
