# Fraction Buddies Website

Six pages: `index.html` (HOME), `about.html` (ABOUT US), `goals.html` (OUR GOALS), `originality.html` (ORIGINALITY), `copyright.html` (COPYRIGHT), `system.html` (SYSTEM).
Plain HTML, CSS and JavaScript. No build step, no paid tools.

## Open it in VS Code
1. Extract the ZIP. In VS Code choose File > Open Folder and pick the `fraction-buddies-site` folder.
2. Install the extension "Live Server" (Extensions icon on the left, search "Live Server").
3. Right-click `index.html` and choose "Open with Live Server". The page refreshes every time you save.
Use Live Server (or a web host) to test music and PDFs. Some browsers block them when you double-click a file.
The pixel fonts load from Google Fonts, so be online the first time. Offline, the site still works with a fallback font.

## Folder guide
- `css/style.css`: all styling. Colours are the variables at the top (`:root` light mode, `[data-theme=dark]` dark mode).
- `js/sprites.js`: all the pixel art (each sprite is a list of rectangles).
- `js/content.js`: Practice Battle questions (see below).
- `js/audio.js`: music and sound effects. `js/main.js`: dark mode, animations, battle game, expandable sections.
- `assets/images/`: pictures. `assets/audio/`: music and sound effects. `assets/documents/`: PDFs.

## What changed in this update
- Text updated from `ISI_DIGITAL_REPORT_fixed.pdf`: About Us problem statement (with the Syed Ismail et al., 2024 citation) and solution, Goals objective 2, "Our Audiences" with two photo spots, and the "COPYRIGHTED FRACTION BUDDIES (c)" line on the Copyright page. All other text was already the same.
- New: background music, sound effects, a music button and a sound-effects button in the header.
- New: Pseudocode and Flowchart are now expandable sections.
- New: five new Practice Battle questions in random order, with upright fractions.
- Fixed: Copyright member photos are centred, in rows of 3 and 2 on desktop, 2 per row on tablet, 1 per row on phones.

## Practice Battle questions (js/content.js)
Open `js/content.js`. Each question looks like this:
`{q: "3/4 − 1/4", options: ["2/8", "1/2", "1/4"], answer: 1, hint: "..."}`
- Write fractions as `number/number`. The site draws them with the top number above a bar and the bottom number underneath, in the question, the answers and the hints.
- `answer` is the position of the correct option, counting from 0 (0 = A, 1 = B, 2 = C).
- The battle uses every question once, in a new random order each time it starts or restarts. Keep `rounds` equal to the number of questions.
- IMPORTANT: question 3 (2/3 + 1/6) is kept exactly as supplied, with B (6/8) as the correct answer. The true answer is 5/6, which is not one of the options. To correct it, change one option to `"5/6"` and set `answer` to that option's position.

## Music and sound effects
- Background music: `assets/audio/music/background-music.mp3`. It is an original cheerful chiptune loop (about 30 seconds) made for this project, so there are no licensing problems. To use your own music, save an MP3 over this file with the same name (keep it royalty-free or licensed for you, and small, about 1 MB or less). To change the volume, edit `MUSIC_VOL` at the top of `js/audio.js` (0.22 is quiet; 1 is full).
- Sound effects are in `assets/audio/sfx/`: `click, hover, open, close, select, correct, attack, hit, wrong, hurt, start, restart, win, lose`. Replace any of them with your own short MP3 of the same name. Change `SFX_VOL` in `js/audio.js` for loudness.
- The music button (note icon) plays/pauses the music. The speaker button turns sound effects on/off. A red line means "off". Both choices are remembered on every page.
- If the browser blocks autoplay, the music button pulses with "CLICK FOR MUSIC". The first click, tap or key press anywhere also starts the music (unless the visitor switched it off).
- Between pages, the music carries on from roughly where it was. A page change reloads the page, so there can be a very short gap.

## Pseudocode and Flowchart (system.html)
Each section has a "VIEW ..." button that opens and closes it. Inside are images (scroll inside the box; click an image to open it large in a new tab) and a PDF viewer.
Folders:
```
assets/
  images/
    pseudocode/   pseudocode-1.png, pseudocode-2.png
    flowchart/    flowchart-1.png, flowchart-2.png
  documents/      pseudocode.pdf, flowchart.pdf
```
**Replace an image:** in VS Code, drag your picture into the folder, delete the placeholder, and rename yours to the same name (for example `pseudocode-1.png`). Use PNG, JPG or WebP. If your file is `.jpg`, also change `.png` to `.jpg` in that line of `system.html` (use Ctrl+F to find `pseudocode-1`).
**Add more images:** in `system.html`, find the comment "IMAGES", copy a whole `<figure class="doc-img"> ... </figure>` block, paste it after the last one, then change the number in the file name and the label.
**Replace a PDF:** drag your PDF into `assets/documents/` over `pseudocode.pdf` or `flowchart.pdf` (keep the names). The viewer is tall and scrolls. If a browser cannot show PDFs inline, the "Open the PDF" link works.
**Remove the PDF or images:** delete the `<object class="pdf" ...>` line, or the `<figure>` blocks.
No JavaScript or CSS editing is needed.

## Other replaceable items
- Member photos (`copyright.html`) and audience photos (`goals.html`): put your photo in `assets/images/` and save it over `member-1.png` to `member-5.png`, or `audience-1.png` and `audience-2.png` (or change the `src="..."`). Any shape works. Photos keep their proportions.
- Problem-statement photo (`about.html`): save your picture over `assets/images/problem-statement-placeholder.png`. The reference sits under it in the same card.
- Demo video (`about.html`): replace the placeholder block with `<video controls poster="assets/images/demo-video-placeholder.png" src="assets/demo.mp4"></video>` or a YouTube `<iframe>`.
- PLAY button link (`index.html`): edit the `href` on the line marked `PLAY LINK`.

## Publish as a static site
Upload the whole folder to GitHub Pages, Netlify (drag and drop) or Cloudflare Pages.

## Notes
- The PDF spells "subraction" and "divisons". The site shows "subtraction" and "divisions". Edit `index.html` if you want the original spelling.
- The sentence under "Our Audiences" (primary school students) is not in the new PDF. It was kept from the earlier version. The Feedback section was removed from the Goals page.
- Dark mode is remembered in the browser. Animations and the cursor trail switch off for visitors with "reduce motion" turned on.
