AP TREE SERVICES - WEBSITE
Kenilworth, Warwickshire
================================================================

WHAT THIS IS
------------
A complete, static, single-page website for AP Tree Services,
rebuilt from the original www.aptreesurgeons.co.uk content.
No database, no plugins, no build step. Pure HTML, CSS and
one small JavaScript file. It works on any static host.

All company details are taken from the original site:
  Phone     07969 146309
  Email     info@aptreesurgeons.co.uk
  Base      Kenilworth, Warwickshire
  Coverage  25-mile domestic radius (Kenilworth, Leamington Spa,
            Stratford-upon-Avon, Warwick, Balsall Common...);
            commercial work UK-wide
  Social    facebook.com/A-P-Tree-Services-237730892958010/
            instagram.com/ap_tree_services/

The original logo (assets/logo.png), the original favicon
(assets/favicon-32.png) and the original site photo of the
company truck and chipper (assets/work-truck.jpg) are the
company's own files, carried over unchanged.

NOTE ON PHOTOGRAPHY
-------------------
assets/work-truck.jpg is the company's real photo.
The other photographs in assets/ (canopy, rings, felling, crown,
hedge, stump, clearance, planting, domestic, estate) are
AI-generated illustrations of the trades the company offers.
They contain no other company's branding, but they are not the
company's own job photos. Replace them with real site photos
whenever you have them - keep the same filenames and nothing
else needs to change.

FILES
-----
  index.html          the whole site
  styles.css          all styling
  script.js           navigation, reveals, coverage checker, form
  404.html + 404.css  branded not-found page
  assets/             images and icons
  fonts/              self-hosted typefaces + licences
  robots.txt          search engine rules
  sitemap.xml         sitemap (update if the domain changes)
  site.webmanifest    web app metadata
  .htaccess           Apache config for cPanel (404 page, caching)

TYPEFACES (licences included in fonts/)
---------------------------------------
  Cabinet Grotesk - ITF, via Fontshare, free licence
  Switzer         - ITF, via Fontshare, free licence
Both are variable fonts, self-hosted. Nothing loads from
third-party servers, which keeps the site fast and private.

DEPLOYING
---------
cPanel / any shared hosting:
  1. Unzip this folder.
  2. In cPanel, open File Manager, go to public_html.
  3. Upload everything (or upload the ZIP and use "Extract").
  4. Make sure the domain points at this hosting.
  The .htaccess switches on compression, caching and the 404 page.

Netlify:
  Drag the unzipped folder onto https://app.netlify.com/drop.
  Done - no build command needed.

GitHub Pages:
  1. Create a repository and upload these files.
  2. Settings > Pages > Source: deploy from branch, main, /root.
  The 404.html is picked up automatically.

Cloudflare Pages:
  Create a project, upload the folder, deploy. No build settings.

AFTER DEPLOYING
---------------
- Update sitemap.xml and the canonical/OG tags in index.html
  if the final domain differs from www.aptreesurgeons.co.uk
  (search for "aptreesurgeons.co.uk" and adjust).

HOW THE CONTACT FORM WORKS
--------------------------
The quote form needs no backend: on submit it opens the
visitor's email app with a message pre-filled to
info@aptreesurgeons.co.uk. If you later add a form service
(Formspree, Netlify Forms, etc.), replace the submit handler
in script.js.

HOW THE COVERAGE CHECKER WORKS
------------------------------
The "Do we cover you?" checker runs entirely in the browser:
it matches the typed town or postcode against a built-in list
of Midlands places and measures the distance from Kenilworth.
To add or edit places, edit the TOWNS and POSTCODES lists in
script.js. No external service is called.

MAKING SMALL EDITS
------------------
- Phone number / email: search index.html for "07969" or
  "info@aptreesurgeons.co.uk" and replace.
- Year in the footer: updates itself (script.js).
- Colours: all palette values are at the top of styles.css.

================================================================
