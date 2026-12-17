# FASTNET Chiniot website

## Put it online with GitHub Pages
1. Create a new repository on GitHub (for example `fastnet-website`). Make it Public.
2. Upload every file from this folder to the main branch (drag and drop in the browser works). Keep the file names exactly the same, including `.nojekyll`.
3. In the repository open Settings, then Pages. Under Build and deployment choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY/`. To use your own domain, add it in the same Pages screen and follow GitHub's DNS steps.

## Notification pop-up (admin panel)
Open `/admin.html` on your site, for example `https://YOUR-USERNAME.github.io/REPOSITORY/admin.html`. Bookmark it and do not link it anywhere.
1. One time: create a GitHub token (the page shows the steps). Use a fine-grained token for this repository only, with Contents set to Read and write.
2. Write a title and message, choose Problem, Maintenance or Information, then press Publish notification.
3. The pop-up appears for visitors after about 1 to 2 minutes. Press Turn notification off when the problem is solved.
The panel only edits one file, `notice.json`. Without your token nobody can change it.

## Check every screen size
Open `/responsive-preview.html` on your site to see all pages on phone, tablet, laptop and desktop screens, and in desktop mode on a phone. Do not link it anywhere.

## Before launch
1. Domain: the files assume `https://www.fastcablenetwork.com`. If you use another address, find and replace it in all `.html` files, `sitemap.xml`, `robots.txt` and `llms.txt`.
2. Social links: search `data-soc` in every page footer and replace each `href="#"` with the real link, then add them to `sameAs` in the structured data.
3. QR codes: replace `qr-jazzcash.png` and `qr-bank-alfalah.png`, keeping the same names.
4. Google Business Profile: create it with the same name, address and phone numbers as the site, add the website link and ask happy customers for reviews.
5. Google Search Console: add the site, submit `sitemap.xml`, and request indexing for the home page.
6. Prices: if packages change, update `index.html`, `pricing.html`, `app.js`, `llms.txt` and the structured data, then change the date in the footer.

## Hosting note: `_headers` and `.htaccess`
GitHub Pages ignores both files. They only work on other hosts: `_headers` on Cloudflare Pages or Netlify, `.htaccess` on Apache (cPanel) hosting. On GitHub Pages the site works normally without them; they just add extra security headers and caching if you move to one of those hosts later.
