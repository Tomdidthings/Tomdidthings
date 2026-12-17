# Quality Strokes • job book

I wanted to see how much a job earned after expenses without switching between lead notes, receipts and a spreadsheet. This standalone CRM groups leads, jobs, customers and financial entries in one browser.

## Try it

Download [index.html](index.html) and open it in a modern browser. Use fictional records. Add a lead, create a job, record a payment and an expense, then check the dashboard and reload the page to verify persistence.

The app uses IndexedDB with a separate demo database. Browser storage is local to the browser profile and origin. Clearing it can remove the records. A downloaded backup embeds the data in the HTML file, so keep backups out of Git. Optional receipt recognition loads Tesseract.js from a CDN, and map links open Google Maps. Use sample data only.
