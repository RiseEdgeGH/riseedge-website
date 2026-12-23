# RiseEdge Foundation website

Static v1 public website for RiseEdge Foundation, a Toronto nonprofit. Target domain: [https://riseedgefoundation.org](https://riseedgefoundation.org).

This site is plain HTML, CSS, and a little vanilla JavaScript. There is no framework and no build step. You can open it from any static host.

## File structure

```
index.html                 Home
about/index.html           About
programs/index.html        Programs (one page, five sections)
workshops/index.html       Workshops & Events
register/index.html        Register
organizations/index.html   For Organizations
get-involved/index.html    Get Involved
donate/index.html          Donate (donations are not open)
news/index.html            News
contact/index.html         Contact
privacy/index.html         Privacy Policy
404.html                   Page not found
css/styles.css             Site styles
js/site.js                 Menu, live forms, and bio panels
content/copy.md            Map of editable copy
images/                    Logo and visual placeholders
fonts/                     Self-hosted Montserrat and Source Sans 3
serve.py                   Local preview server with clean URLs
CNAME                      Custom domain for GitHub Pages
.nojekyll                  Serve the site as static files on GitHub Pages
```

Clean URLs such as `/about` and `/programs` are the public addresses. Each page lives in a folder with an `index.html` file so static hosts can serve those addresses.

## Preview locally

```bash
python3 serve.py
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## How to edit copy

1. Open the page listed in `content/copy.md`.
2. Find the labelled heading or section you want to change.
3. Edit the text in that HTML file and save.
4. Refresh the preview.

Header, footer, and navigation are repeated on every page. If you change a menu label, address, or footer line, update it on every page.

Keep the official wording for the mission, About blurb, and land acknowledgement unless RiseEdge approves a change.

## How to replace placeholders

Missing information is marked on the page in this exact form:

`[PLACEHOLDER: what is needed]`

To replace one:

1. Search the HTML files for `[PLACEHOLDER:`.
2. Replace the whole marker, including the brackets, with the approved text.
3. If the marker sits inside `<span class="placeholder">...</span>`, you can remove that span after the real text is in place.

Do not invent programs, statistics, testimonials, team names or bios, phone numbers, charity numbers, prices, or social links.

The only social link on the site is the official Facebook page: [https://www.facebook.com/p/RiseEdge-61582631933441/](https://www.facebook.com/p/RiseEdge-61582631933441/). Instagram, LinkedIn, and TikTok are omitted until official links exist.

The current photographs are RiseEdge-coloured visual placeholders, not photos of RiseEdge programs or participants. When rights-cleared community photos are ready, replace the files in `images/` or update the `src` and `alt` on each page.

## Forms (FormSubmit)

Built-in forms send submissions to `info@riseedgefoundation.org` through [FormSubmit](https://formsubmit.co/):

- Workshop registration on `/register`
- Organization session request on `/organizations`
- Volunteer inquiry on `/get-involved`
- Contact inquiry on `/contact`
- Newsletter sign-up on `/get-involved` and in the footer of every page

Each form posts to `https://formsubmit.co/info@riseedgefoundation.org`. `js/site.js` submits the same fields asynchronously to `https://formsubmit.co/ajax/info@riseedgefoundation.org`, shows a loading state on the button, then either an inline confirmation or an error that asks the visitor to email `info@riseedgefoundation.org`.

The first live submission triggers a one-time FormSubmit activation email to `info@riseedgefoundation.org`. Open that message and confirm the form before later submissions will be delivered.

Public contact email on the site: [info@riseedgefoundation.org](mailto:info@riseedgefoundation.org). Privacy enquiries: [admin@riseedgefoundation.org](mailto:admin@riseedgefoundation.org).

Do not add a payment form to the Donate page until RiseEdge has a bank account and Zeffy set up.

## Deploy to static hosting

The site can be published as-is to GitHub Pages, Cloudflare Pages, or Netlify.

### GitHub Pages

1. Push this repository to GitHub.
2. In Settings → Pages, publish from the `main` branch and the `/` (root) folder.
3. The repository root already includes `CNAME` (`riseedgefoundation.org`) and an empty `.nojekyll` file. In Settings → Pages, confirm the custom domain `riseedgefoundation.org`.
4. GitHub Pages serves folder URLs such as `/about/`. If you need `/about` without a trailing slash, add a redirect host or keep the folder URLs.

### Cloudflare Pages

1. Connect this repository, or upload the site folder.
2. Set the build command to empty and the output directory to `/` (the repository root).
3. After the `pages.dev` address works, add the custom domain `riseedgefoundation.org`.

### Netlify

1. Connect the repository or drag the folder into Netlify.
2. Leave the build command empty and set the publish directory to `.`
3. The `_redirects` file maps clean URLs and the 404 page.
4. Add the custom domain in Netlify's domain settings.

## Namecheap DNS

Do this after the host shows the DNS values for the custom domain.

1. Sign in to Namecheap and open Domain List → `riseedgefoundation.org` → Advanced DNS.
2. Remove parking records that conflict with the new host.
3. Add the records your host asks for. Typical patterns:
   - **GitHub Pages:** add A records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`, and a CNAME for `www` pointing to `<user>.github.io`.
   - **Cloudflare Pages:** change the domain's nameservers to the Cloudflare nameservers, or add the CNAME records Cloudflare shows for `@` and `www`.
   - **Netlify:** add an A record for `@` pointing to `75.2.60.5`, and a CNAME for `www` pointing to your Netlify site address.
4. Wait for DNS to update, then turn on HTTPS in the host dashboard.
5. Confirm that `https://riseedgefoundation.org` and `https://www.riseedgefoundation.org` both open the site.

Use the exact values from the host if they differ from the examples above.

## Accessibility notes

- Body text is at least 18px.
- Text uses navy on light backgrounds. Gold and orange are accents, not small text colours.
- Every page has a skip link, one H1, labelled fields, and visible focus styles.
- Live forms show an `aria-live="polite"` confirmation after a successful submission.
