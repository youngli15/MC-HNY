# Christmas digital gift

React + Vite. No backend, no database.

## Quick guide

**1. Run the website**
Install [Node.js](https://nodejs.org) (the LTS version), then in a terminal inside this folder:
`npm install` (first time only), then `npm run dev`. Open the address it prints (usually http://localhost:5173).
To put it on your phone, run `npm run dev -- --host` and open the address it shows (same Wi-Fi).

**2. Photos** go in `src/assets/pictures/`.
**3. Music** goes in `src/assets/music/`.
**4. Letter font**: replace `src/fonts/letter-font.woff2` with your font file, same name.
**5. Letter text**: `src/content/letter.js`. Each block is one page.
**6. Notes under the photos, and the closing memory note**: `src/content/pictures.js`.
Song names and the sweet note on the music page: `src/content/music.js`.
**7. Password**: the one line in `password.txt` (see "Keep it private" below).

Details for each are below. Before you give the website away:
- set `showDevTools: false` in `src/content/siteContent.js` (this hides the "Pages" shortcut menu)
- delete the sample songs, sample photos and placeholder letter
- run `npm run build`, then publish only the `dist/` folder (see "Put it online" below)

The letter, photos, notes and songs are locked inside one encrypted file with the password as the key. Without the exact password, nobody can read them, even with the link. Read "Keep it private" before you publish.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer (the LTS download is fine).

```bash
cd christmas-gift
npm install      # first time only
npm run dev      # open the address it prints, usually http://localhost:5173
```

Stop it with `Ctrl + C`.

| Command                 | What it does                                                   |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Runs the site and refreshes it when you save                   |
| `npm run dev -- --host` | Same, and prints an address to open on your phone (same Wi-Fi) |
| `npm run build`         | Makes the finished site in `dist/`                             |
| `npm run preview`       | Runs the finished site to check it                             |

Opening `index.html` by double-clicking will not work. Use the commands above.

## Common changes

| I want to...                   | Edit                                                      |
| ------------------------------ | --------------------------------------------------------- |
| Change any font or text size   | `src/fonts/fonts.css`                                     |
| Change words                   | `src/content/siteContent.js`                              |
| Change the password            | `password.txt` in this folder (one line, nothing else)    |
| Change the number of taps      | `settings.tapsToUnlock` (use 10 while testing)            |
| Change the messages while tapping | `content.present.cheers`                               |
| Change a gift's revealed name  | `content.music.title`, `letter.title`, `pictures.title`   |
| Change photos and their notes   | `src/content/pictures.js`                                 |
| Change the lines on the gift page | `content.gifts`                                        |
| Change gift order or colors    | `src/gifts/gifts.js`                                      |
| Change the music note or playlist | `src/content/music.js` (see "Add your songs" below)  |
| Write your letter              | `src/content/letter.js` (see "Write your letter" below)   |
| Change snow amount             | `settings.snow.density`                                   |
| Hide the "Pages" menu          | `settings.showDevTools: false` (do this before gifting)   |
| Change colors                  | `src/styles/tokens.css` (scenery shades: `Backdrop.css`)  |
| Change gift wrapping colors    | `src/components/present/GiftBox.css`                      |
| Replace the logo               | The two files in `src/assets/images/`                     |
| Change the logo color          | Find and replace `#e4c98c` inside those two files         |
| Speed up or slow a transition  | `src/components/transitions/transitions.js`               |

### Add your own font

1. Put the file (`.ttf`, `.otf`, `.woff` or `.woff2`) in `src/fonts/`.
2. In `src/fonts/fonts.css`, uncomment the example `@font-face` block and enter your file name.
3. Use its name where you want it, for example `--font-greeting: 'My Font', cursive;`

## Structure

```
src/
├── fonts/           font files and fonts.css
├── content/         text and settings
├── gifts/           the list of gifts and which ones are opened
├── styles/          colors, spacing, basic styles
├── navigation/      page list and page switching
├── screens/         one file per page
├── components/
│   ├── layout/      page frame and scenery
│   ├── effects/     snowfall and shared shapes
│   ├── transitions/ fade, intro burst, snow fill, present pop
│   ├── present/     gift box, ribbon progress, tap crumbs
│   ├── gifts/       wrapped gift reveal, emblems, shortcuts
│   ├── music/       player logic, spinning disc, playlist, lights
│   ├── letter/      book, cover, letter page
│   ├── pictures/    photo feed, grid, view switch
│   ├── ui/          buttons, ornament, card, text field, logo
│   └── dev/         "Pages" menu
├── assets/          logo, photos, music
├── utils.js         small shared helpers
└── useSwipe.js      sideways swipe, used by the book and the feed
```

### Add a page

1. Create a file in `screens/` that returns a `<ScreenLayout>`.
2. Add one line for it in `navigation/screens.js`.
3. Move to it with `goTo('name')`.

## Write your letter

All the words live in **`src/content/letter.js`**. Each block between backticks is one page.

- Add a page: copy a block (backticks and comma) and paste it where you want it. Remove a page: delete its block.
- A blank line starts a new paragraph. A single line break stays where you put it.
- A page holds about 70 words. Extra words are cut off; while running `npm run dev`, a red warning appears on a page with too much text. Move the extra words to a new page.
- The cover title and subtitle are at the top of the same file. The button labels are in `content.letter` in `siteContent.js`.

### Your own font for the letter

1. Delete `src/fonts/letter-font.woff2` (a free placeholder font, Lora).
2. Put your font file in `src/fonts/` and name it **`letter-font.woff2`**.
3. If your file is `.ttf` or `.otf`, name it `letter-font.ttf` / `letter-font.otf`, then in `src/fonts/fonts.css` change the file name and `format('woff2')` in the "Letter Font" block (`'truetype'` for .ttf, `'opentype'` for .otf).

Make the letter text bigger or smaller with `--text-letter` in `fonts.css`. Only use a font you have the right to use.

## Add your songs

1. Put your song files (`.mp3` or `.m4a`) in `src/assets/music/`. A cover picture (`.jpg`/`.png`) can go there too.
2. In `src/content/music.js`, edit `tracks`: one line per song with `title`, optional `artist`, `file`, and optional `cover`.
3. Delete the three `sample-...` files and their lines. They are original sample tunes, made only as placeholders.

Music never starts by itself. Without a `cover`, the disc shows a drawn winter scene. Only use music you have permission to share.

## Everything you can bring in

| What                     | Where it goes                                  | Formats and tips                                                                    |
| ------------------------ | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| Songs                    | `src/assets/music/` + `src/content/music.js`   | `.mp3` (best), `.m4a`, `.aac`, `.wav`. About 128 kbps keeps files small             |
| Song cover pictures      | same folder, `cover:` on the track             | `.jpg`, `.png`, `.webp`. Square works best (it is the CD label)                     |
| Photos                   | `src/assets/pictures/` + `content/pictures.js` | `.jpg`, `.png`, `.webp`, `.avif`. Not `.heic`. About 1200 px wide, under 400 KB     |
| Letter font              | `src/fonts/letter-font.woff2`                  | `.woff2` best; `.ttf` / `.otf` need two words changed (see below)                   |
| Fonts for the rest       | `src/fonts/fonts.css`                          | Every text style has its own variable at the top of the file                        |
| Letter words             | `src/content/letter.js`                        | One block per page, about 70 words each                                             |
| Logo on the book cover   | `src/assets/images/book-logo.svg`              | `.svg`, `.png`, `.webp`, `.jpg`. Delete the file to bring the wreath back           |
| Myrtle logo (password)   | `src/assets/images/myrtle-mark.svg`, `myrtle-wordmark.svg` | Replace the two files                                                    |
| Browser tab icon         | `public/favicon.svg`                           | An `.svg`                                                                           |
| Tab title and greeting   | `index.html`, `content.password.footer`        | Plain text                                                                          |
| Colors                   | `src/styles/tokens.css`                        | Gold, reds, greens in one place                                                     |
| Tap count, snow| `src/content/siteContent.js` (`settings`)      | `tapsToUnlock`, `countPerTap`, `snow.density`                                          |

Music starts only when she presses play (phones do not allow anything else). After that it keeps playing on every page, and a small controller in the top right of the letter and picture pages lets her pause or skip. On a phone, the lock screen also shows the song name and buttons.

The browser's Back button (or the iPhone's Back swipe) steps back inside the gift, for example from the letter to the three gifts. It never leaves the website, so she cannot lose her progress by accident.

## Keep it private

How it works: when you run `npm run build`, everything personal (the letter, photo notes, closing note, song list and note, and the song, photo and cover files) is packed into one file, `dist/vault-....bin`, and encrypted (AES-256) with a key made from your password. The website itself holds no readable copy and no copy of the password. When she types the password, her phone downloads that file, unlocks it, and the gifts appear. A wrong password unlocks nothing.

What this means for you:
- **The password is the lock.** `password.txt` holds it, one line, no extra spaces. It is never put in `dist/`. Change it, rebuild, and publish again.
- **Use a long password.** Anyone can copy the file and try guesses offline. `12345678` would be opened in seconds. The 32-character one is safe.
- **Type it exactly.** Capitals and symbols count.
- **Keep the source folder private.** The letter, photos and `password.txt` are plain files in this folder. Never publish the folder, and never put it in a public GitHub repository. `password.txt` is already in `.gitignore`, but the letter and photos are not.
- **Still public:** the website's own code, the buttons and labels, the Myrtle logo and the fonts. None of it is personal.
- **It needs https.** Browsers only allow the unlock step on `https://` links or `localhost`. Every host below gives you https. A plain `http://192.168...` link on a phone does not work for the unlock, except while running `npm run dev`, which has a built-in workaround.
- Phone photos carry hidden location data (EXIF). Remove it first. Mac: Preview > Tools > Show Inspector > GPS > Remove Location Info. iPhone: Share > Options > turn off Location.
- Search engines are asked not to list the site (`noindex`, `robots.txt`). That is only a request.

## Put it online

Publish **only the `dist/` folder**, never the source folder.

1. Finish the "Before you give the website away" list above.
2. Run `npm run build`. Check it first with `npm run preview`.
3. Upload `dist/` to a static host. The easiest are Netlify Drop (app.netlify.com/drop, drag the `dist` folder in) or Cloudflare Pages (Direct Upload). Both give you an https link. Use a hard-to-guess site name.
4. To change something later, edit, rebuild and upload the new `dist/`.
5. Send the link to her privately. Delete the site after the occasion if you want.

GitHub Pages also works, but only if the repository holds nothing but the contents of `dist/`. Make a separate new repository for that, because Pages on a repository that holds your source would publish your plain letter and photos. Keep your source repository, if you use one, **private**.

## Replace the logo on the book cover

Put your logo in `src/assets/images/` and name it **`book-logo.svg`** (or `.png`, `.webp`, `.jpg`). It replaces the gold wreath automatically. Delete the file to get the wreath back. A transparent PNG or SVG in gold or cream looks best on the red cover. The words on the cover are `cover.title` and `cover.subtitle` in `src/content/letter.js`.

## Add your photos

1. Put your photos (`.jpg`, `.png` or `.webp`; **not `.heic`**, see below) in `src/assets/pictures/`. About 1200 pixels wide is plenty.
2. In `src/content/pictures.js`, edit `photos`: one block per photo with its `file` name, its `month` and its `note`. The grid shows a month heading above each run of photos that share a month (keep same-month photos together; leave `month` out for no heading).
3. Edit `ending` for the closing note about memories. Delete the eight `sample-photo-...` files and their lines.

iPhone photos can be `.heic`, which Chrome and most browsers cannot show. Convert them to `.jpg` first: on the iPhone, Settings > Camera > Formats > Most Compatible makes new photos JPG; for existing ones, open the photo, tap Share > Save to Files after choosing Options > Most Compatible, or use a free converter such as heic.online. Then use the `.jpg` name in `pictures.js`.

Photos of any shape (wide, tall, square) work. Each one is shown whole inside the same frame, over a blurred copy of itself, so nothing is cropped and the note never moves. In the grid, tiles are cropped to the tile shape, like Instagram.

The feed shows each note under its photo; the grid shows only photos. The grid tile shape is `--grid-ratio` in `PhotoGrid.css` (`3 / 4`, or `1 / 1` for squares). The note font is `--font-caption` and the closing note font is `--font-memory`, both in `fonts.css`.

## Gift pages

All three gifts are built. A new page is a screen in `src/screens/` plus a line in `navigation/screens.js`.
Keep the bottom shortcuts with `<ScreenLayout footer={<GiftDock />}>`. The back button is automatic.

## Phones

Designed for the iPhone 12 (390 x 844), portrait and landscape. Needs iOS 16.4 or newer.

- The `--safe-...` values in `styles/tokens.css` keep content clear of the notch and home bar.
- Put hover effects inside `@media (hover: hover)`, or they stick after a tap.
- Keep tap targets at least 44px tall and input text at least 16px.

## Good to know

- Opened gifts stay open while the website is open.
- Refreshing the browser returns to the intro page, resets the tap counter and wraps the gifts again.
- The "Pages" shortcut menu only exists in `npm run dev`. It never appears in the built site. In dev, the vault opens by itself so the menu can jump to any page.
- If a device is set to reduce motion, snow is slower and lighter, taps don't shake the present,
  and the animated transitions become fades.
# MC-HNY
