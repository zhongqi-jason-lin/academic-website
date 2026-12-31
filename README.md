<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset=".github/readme/page-dark.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset=".github/readme/page-light.webp">
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/hero-dark.webp">
    <img src=".github/readme/hero-light.webp" width="880" alt="A researcher's homepage on graph paper: a taped photo, a name, and cards with small moving drawings. A card opens beside its drawing, a phrase lights the planet it speaks of, and further down each paper's drawing takes its colors under the pointer while a plant grows in the margin">
  </picture>
</p>

<h1 align="center">Notebook</h1>

<p align="center">
  <b>A hand-drawn homepage for researchers.</b><br>
  Any field&nbsp;·&nbsp;no build step&nbsp;·&nbsp;free to host&nbsp;·&nbsp;nothing that tracks your visitors
</p>

<p align="center">
  <a href="https://zhongqilin.org"><b>See one in use</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#put-yours-online-in-three-steps"><b>Put yours online in three steps</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#make-it-yours">Make it yours</a>
</p>

<br>

## What you get

- **It feels made by hand.** Graph paper, a taped photo and soft drawings, with a cat asleep on your books and a plant that grows as the reader scrolls.
- **Your work is one click deep.** Every project and paper is a card. It opens in place, and the rest of the page stays where it was.
- **Your words point at your figures.** Underline a phrase in a description and it lights the part of the drawing it speaks of.
- **You only edit words.** Your text is in one short HTML file. To add a paper, copy a card.

## Eight drawings to start from

Each card comes with a drawing from a different field, in light and dark. Keep one, draw your own, or use a photo or a figure.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/drawings-dark.webp">
    <img src=".github/readme/drawings-light.webp" width="880" alt="Eight drawings on cards: a ringed planet for astronomy, a prism for physics, notes that become a figure for data, two neurons for neuroscience, mountains for ecology, a flask and a molecule for chemistry, a whale under a research ship for oceanography, and a mended vase for archaeology">
  </picture>
</p>

On your page the papers' drawings rest in gray. They take their colors and start to move when a reader touches the card.

## Pick your ink

One word at the top of `index.html` colors the links, the rules and the graph paper: `<html data-accent="plum">`.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/inks-dark.webp">
    <img src=".github/readme/inks-light.webp" width="880" alt="The five inks: blue, green, plum, brick and ochre">
  </picture>
</p>

## Good on every screen

<table>
  <tr>
    <td width="38%" align="center" valign="top">
      <img src=".github/readme/phone.webp" width="280" alt="On a phone, a tapped card opens its details in a drawer right under it. The theme switch then turns the page dark and back">
    </td>
    <td valign="top">
      <h3>Made for phones too</h3>
      <p>On a small screen the details open in a drawer under the card. The layout follows the window from a 320&nbsp;px phone to a 4K monitor and always stays centered.</p>
      <h3>Light and dark</h3>
      <p>The page follows the reader's system. The switch in the corner changes it with a small eclipse.</p>
      <img src=".github/readme/theme.webp" width="440" alt="The theme switch: the moon crosses the sun inside the button while the page turns dark, and back">
      <h3>Kind to every reader</h3>
      <p>It works by keyboard and with a screen reader, in high contrast, with larger text and on paper. Without JavaScript every detail is still there, and all motion stops for anyone who asks their system for less.</p>
    </td>
  </tr>
</table>

## Light on every visit

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/numbers-dark.webp">
    <img src=".github/readme/numbers-light.webp" width="880" alt="A first visit downloads 313 KB in 10 files, with 0 third-party requests and 23 KB of script. The median desktop home page in 2025 is 2,862 KB with 697 KB of JavaScript. Lighthouse on desktop: 100 for performance, accessibility, best practices and SEO.">
  </picture>
</p>

<details>
<summary>The same numbers as a table</summary>
<br>

| | This template | Median desktop home page, 2025 |
|---|---:|---:|
| Everything a first visit downloads | 313 KB | 2,862 KB |
| JavaScript | 23 KB | 697 KB |
| Files | 10, all from your own site | |
| Third-party requests | 0 | |

Lighthouse 12 (desktop): Performance 100 · Accessibility 100 · Best practices 100 · SEO 100.

Measured on a first visit, with HTML, CSS and script gzip-compressed and fonts and images as stored. The median comes from the [HTTP Archive Web Almanac 2025, Page Weight](https://almanac.httparchive.org/en/2025/page-weight).
</details>

## Put yours online in three steps

1. **Get your copy.** Click [**Use this template**](https://github.com/zhongqi-jason-lin/academic-website/generate) and choose **Create a new repository**. Keep it public, which GitHub Pages needs on a free account. For the address `https://<you>.github.io`, name it `<you>.github.io`.
2. **Write your page.** Open `index.html`. Numbered notes from 1 to 6 lead you from top to bottom, and everything to replace says `Jane`, `Example` or `your-`. Change the same words in `404.html`.
3. **Publish it.** In your copy, open **Settings → Pages** and choose **Deploy from a branch → `main` → `/ (root)`**. It is live about a minute later.

To look at it on your computer first, run `python3 -m http.server` in the folder and open <http://localhost:8000>.

## Make it yours

| What | Where in `index.html` |
|---|---|
| **Name, photo, tagline** | Note 3. The part of your name inside `<i>` takes the ink. Put a square photo in `assets/`. |
| **Links and CV** | Note 2. Put the PDF in `assets/` and give its name. |
| **Research cards** | Note 4. Two or three cards with a kind, a short title, a question and a few sentences. |
| **Papers** | Note 5. Any number of cards, three to a row. When two or four are left over they share wider rows. |
| **Search and link previews** | Note 1. Replace `assets/og-card.jpg` (2400×1260, under about 600 KB), `favicon.ico` and `assets/favicon-192.png`, and put your address in `robots.txt` and `sitemap.xml`. |
| **Ink** | `data-accent` on the `<html>` line, here and in `404.html`. |

### Add a card or a section

Copy a whole `<li data-item>` … `</li>` and change its words. The rows, the folded cards, the buttons and the links follow by themselves. For a new section, such as Teaching or Software, copy a whole `<section data-sec>` with the divider above it and give its heading a new `id`.

Every card has an address of its own. A paper's is its `data-k`, as in `your-domain.example/#newest`. A research card's is its kind, as in `your-domain.example/#method`.

### Use your own picture

Put an `<img src="assets/my-figure.webp" alt="">` or your own `<svg viewBox="0 0 360 225">` where the card's drawing is. A picture of 720×450 or more, cropped to 16:10, fills the card.

<details>
<summary>Draw with the page's colors and motion</summary>
<br>

- **Colors.** `assets/notebook.css` starts with every color as a pair, `light-dark(on the light page, on the dark page)`. Use one in a drawing with `style="fill:var(--d-planet)"` and it changes with the theme.
- **Motion.** Give a part `data-anim` and a CSS animation of its `opacity` or `transform`. It moves while its card is touched, stops when it is out of view, and stays still for readers who ask for less motion. Its first frame is the still picture, so make that one complete.
- **Lit words.** Mark a part of the drawing with `data-part="ring"` and the words with `<span data-lk="ring">`.
- **Folded cards.** A folded card shows a slice of its drawing. `data-cut="x y width height"` on the `<svg>` picks the slice.
- **Wide cards.** In a row of two a drawing has room on both sides. Whatever you draw past the 360 units shows there.
</details>

<details>
<summary>A long journal name, or a page without the cat</summary>
<br>

- Give a long journal name a short form with `<i data-short="Conf. Proc.">Conference Proceedings</i>`. The folded card shows it when the full name doesn't fit.
- The cat, the plant, the paper plane and the row of books are one element each: `data-cat`, `data-plant`, `data-plane` and `data-floor`. Delete an element and it is gone.
</details>

## Optional: your own domain

GitHub Pages takes a custom domain under **Settings → Pages → Custom domain**. Cloudflare is the other way: a small Worker (`worker/index.js`) serves the same files with security headers and sends `www` to your bare domain.

<details>
<summary>Cloudflare setup</summary>
<br>

1. **Connect the repository** (**Workers & Pages → Create → Connect to Git**). Each push to `main` then deploys.
2. **Add your domain** under **Workers & Pages → your project → Settings → Domains & Routes**. If you serve both `example.com` and `www.example.com`, set `APEX_HOST` at the top of `worker/index.js` to `example.com`, and `www` will redirect to it.
3. **Missing addresses** get `404.html` with a 404 status (`not_found_handling` in `wrangler.jsonc`). GitHub Pages serves it by itself.

To run it locally with the Worker: `npx wrangler dev`.
</details>

<details>
<summary>Privacy</summary>
<br>

- **Nothing is tracked.** There are no cookies, no analytics, and no visit or download counts.
- **The page calls no one else.** The fonts are self-hosted, and there are no CDNs or third-party scripts.
- **The Worker keeps nothing.** It adds headers and the `www` redirect, and stores no data.
</details>

<details>
<summary>What's in the box</summary>
<br>

```
.
├── index.html           your words and the drawings, with notes 1 to 6
├── 404.html             the page for a missing address
├── assets/
│   ├── notebook.css     the look; the colors are the first thing in it
│   ├── notebook.js      how the cards open, the theme, the page art
│   ├── headshot.svg     placeholder portrait (replace)
│   ├── og-card.jpg      link-preview picture, 2400×1260 (replace)
│   ├── favicon-192.png  site icon (replace)
│   ├── tex-*.webp       the paper's grain
│   └── fonts/           Newsreader and EB Garamond, self-hosted
├── favicon.ico
├── robots.txt, sitemap.xml
├── worker/index.js      optional Cloudflare Worker
├── wrangler.jsonc       its configuration
└── .github/readme/      the pictures on this page (not published with your site)
```
</details>

## License

[MIT](LICENSE). The fonts keep their own SIL Open Font License (texts in `assets/fonts/`).
