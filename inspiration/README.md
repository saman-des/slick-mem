# Inspiration

Reference images for SlickMemory's look, collected on 2026-11-28 from links the
designer chose. Delete any image you do not want to steer the design; whatever
stays in this folder is treated as "more like this".

These are other designers' work, kept here for private reference only. Nothing
in this folder ships, and nothing should be copied screen-for-screen.

Images are screen captures (776 x 970 for posts, 1157 wide for the website),
not the original files.

## Sources

| Folder | What it is | Source |
|---|---|---|
| `01-that-design-life-helios` | Project app with a green glow header, folder cards, floating tab bar and mic button | https://www.instagram.com/that.design.life/p/DcRxs_-DXT1/ |
| `02-iconlypro-finance-tabbar` | Finance app with a blue-to-black gradient and a glossy tab bar. Slides 2 to 5 are light-mode icon-set promos | https://www.instagram.com/iconlypro/p/DdZE0d0lid4/ |
| `03-shohan-real-estate` | Real-estate app, lime accent, glowing primary button, circular tab bar | https://www.instagram.com/shohan.designs/p/DgO8rUckkHF/ |
| `04-shohan-fitness` | Fitness app, teal glass cards over blurred photos, dot-matrix numbers | https://www.instagram.com/shohan.designs/p/DffCenmFASU/ |
| `05-shohan-aivo-meditation` | Meditation app, orange glow fading to black, glowing centre tab. Slide 4 is a different (events) app | https://www.instagram.com/shohan.designs/p/DfPtauOknvI/ |
| `06-shohan-unipay-finance` | Finance app, deep-blue glow header, glowing orb tab, lit "Convert" button | https://www.instagram.com/shohan.designs/p/Df978CFlMsF/ |
| `07-forgesite-landing-page` | Landing page reference: the full Forgesite page, top to bottom | https://forgesite.framer.website/ |
| `08-uiuxikbal-fitscan-landing` | Landing page for a mobile app. **Layout only, not the look.** Slides 2 to 6 are the page turned sideways | https://www.instagram.com/uiuxikbal/p/Dd0t4QVoIB6/ |
| `09-sajibur-finexa-landing` | Landing page for a mobile app. **Layout only, not the look.** Slide 1 is the whole page; slides 2 to 8 are sideways close-ups | https://www.instagram.com/sajiburdesign/p/DddQYuDE2ki/ |
| `10-orbix-payno-landing` | Landing page for a mobile app. **Layout only, not the look.** Reads top to bottom across the slides | https://www.instagram.com/orbixstudiollc/p/DZXzRkWDYPM/ |

## Landing page: what to take from 08, 09 and 10

These three are light-themed and are **not** a style reference. The landing page
keeps the SlickMemory look (dark, blue, lit glass) and Forgesite's structure and
motion. What these add is how to present a *mobile app* on a website:

1. **The phone is the hero.** One large phone in the middle of the first
   screen, cut off by the bottom edge, with two or three small cards floating
   beside it that show one detail each.
2. **"Download app" is the main button** in the top bar, the hero and the last
   section, with App Store and Google Play badges close by (09 and 10), and a
   QR code for people reading on a computer (08).
3. **Feature list that drives a phone.** A short list on one side, a phone in a
   tinted tile on the other; the highlighted line has a progress bar and the
   phone shows the matching screen (10, "Finance made simple").
4. **Phone plus a 2 by 2 of small feature cards** (08 and 10).
5. **Three numbered steps**, each with a small piece of real interface (09).
6. **A closing download section**: headline, two buttons, a phone rising from
   the bottom edge with floating cards (09 and 10).
7. **Footer with a very large, faded wordmark** (09 and 10), like Forgesite.

Left out on purpose: the final "contact us" slide of the four Shohan posts,
which is the studio's advert, not a design.

## What the designer asked for

- Dark mode only.
- Nothing flat. Gradients that look modern and carefully made.
- Buttons and tabs that feel lit: inner shadow, soft lighting, or a gradient.

## What these references have in common

1. **Near-black base.** True black or very dark, never mid-grey.
2. **One accent colour per app, used as light.** A large, soft glow at the top
   of the screen that fades down into black (green, blue, orange, teal, lime).
3. **Glass cards.** Slightly translucent dark panels with a hairline light edge,
   often brighter along the top, and a faint pool of light inside.
4. **Controls that look lit.** Buttons and chips carry an inner highlight or
   inner glow, and the main button often glows underneath.
5. **Floating pill tab bar.** It sits above the bottom edge instead of touching
   it. The active tab is a lighter pill or a glowing circle, and one special
   action (mic, AI, plus) sits apart as its own glowing button.
6. **Round shapes.** Pill buttons and chips, cards with large corners.
7. **Clean sans type in white.** Medium weights, large numbers, and now and
   then a display or dot-matrix face for a headline figure.
8. **Depth from light, not from lines.** Layers are separated by glow and
   brightness more than by borders or drop shadows.

## Exact recipes read from the Forgesite page

- Page background: `rgb(2, 3, 22)`.
- Primary button: solid `rgb(41, 122, 255)`, fully round, with
  `box-shadow: inset 0 -4px 7px rgba(255, 255, 255, 0.67)`.
- Light button: `rgb(225, 227, 231)` with the same inner glow.
- Navigation pill: `rgb(33, 35, 89)`, 34px radius, with
  `box-shadow: inset 0 1px 3px rgba(168, 177, 200, 0.37)`.
- Fonts: Switzer for headings, Inter for text.
