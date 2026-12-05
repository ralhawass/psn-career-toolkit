# PSN Pediatric Pharmacy Career Toolkit

A simple bilingual (English / العربية) website for the SSCP Pediatric Specialty Network. It is designed to be shared with a QR code.

There is **no build step**. It is plain HTML, CSS and JavaScript, so you can edit it straight on GitHub, even from an iPad.

```
index.html          the page
css/style.css       the look
js/data.js          ALL text, links, dates and webinars  ← edit this
js/app.js           pages, short labels and navigation
img/                official logo, icon, and KSA/USA flags (flag-icons, MIT – see FLAGS-LICENSE.txt)
apps-script/Code.gs Google Sheet connector for the sign-up form
```

## Pages

`#` home · `#roadmap` · `#residency` → `#ksa` (requirements, dates, calculator, checklist) and `#usa` · `#resources` (Guidelines, KIDs List, Drug info) · `#safety` · `#connect` (mailing list).

## Common updates (all in `js/data.js`)

| To update… | Find… |
|---|---|
| Application dates | `PSN.periods`. Set `status` to `'open'`, `'closed'` or `'expected'`. An `open` or `expected` item appears as the alert on the home screen. |
| Guidelines | `PSN.guidelines`. Copy a line and change `title`, `org`, `year`, `url` and `cat`. |
| Calculator, roadmap, USA steps | Short labels in `js/app.js` (search for `road`, `usSteps`, `ksa/calculator`). |
| Review date | `PSN.config.lastReviewed` |

Every text has `en:` and `ar:` versions, so always update both.

## Connecting the sign-up form

The form collects names and emails, so it stays **off** until the PSN connects its own Google Sheet:

1. Using the PSN Google account, create a Google Sheet.
2. Go to **Extensions → Apps Script**, paste in `apps-script/Code.gs` and save.
3. Go to **Deploy → New deployment → Web app**. Set *Execute as: Me* and *Who has access: Anyone*. Copy the URL.
4. Paste the URL into `PSN.config.signupEndpoint` in `js/data.js`.

Each sign-up then becomes a new row in the sheet. Only people with access to that sheet can see the data. Share it with PSN admins only.

## Publishing (GitHub → Vercel, Render or GitHub Pages)

1. Create a GitHub repository and upload all the files in this folder.
2. Choose where to host it:
   * **Vercel:** Add New → Project → import the repository. Set Framework preset to *Other*, with no build command. Deploy.
   * **Render:** New → Static Site → choose the repository. Leave the build command empty and set the publish directory to `.`.
   * **GitHub Pages:** go to Settings → Pages → Deploy from branch `main` / root.
3. Make the QR code from the final address. Test it with two or three phones before printing.

Any edit committed on GitHub goes live automatically in about a minute.
