# Southern Cross Wrestling (SCW) – Hub site (GitHub Pages)

A free, static, zero-dependency website for **GitHub Pages**. Plain HTML, CSS and a little vanilla JavaScript: no frameworks, no paid services, no external fonts, no checkout.

## Hub tabs (hash navigation)

The top navigation switches tabs instantly and supports deep links:

| Tab | Link | Contents |
|---|---|---|
| Home (default) | `#home` | SCW hero with gold-rush styling, **News & Announcements** feed (Goldfields Clash 5–6 March 2027 date announcement, Goldfields tour hype, Upcoming Melbourne Shows TBC, Official 2027 Sponsors), quick links |
| Events | `#events` | The Goldfields Clash showcase (Night 1 Ballarat Brawl – Friday 5 March 2027, Night 2 Bendigo Bash – Saturday 6 March 2027), Match Card (TBC), Upcoming Melbourne Shows (TBC), GA / Front Row VIP / Weekend Pass ticket waitlist (`#waitlist`) |
| Roster | `#roster` | Wrestler spotlight cards (TBC), Talent & Booking request form (`#talent`) |
| Merch | `#merch` | Official SCW Merch coming soon + Notify Me signup |
| Sponsors | `#sponsors` | Four standalone official sponsors (Midnight Frontier, NextWave Interactive, TrueGrid Solar & Storage, Relic Wear) + $150 / $250 / $500 Local Goldfields Micro-Sponsor tiers |

Without JavaScript, all sections are shown one after another.

## Files

```
index.html                 Page markup, tab routing + form logic
styles.css                 All styling (mobile-first), Victorian Goldfields theme
assets/scw-logo.png        SCW logo
assets/sponsors/*.svg      Four standalone official sponsor logos
assets/motifs/*.svg        Gold-rush motif kit (crossed pickaxes, assay seals, gold pan badge, riveted corner bracket)
assets/banners/*.png       Goldfields Clash cover banner + 4:5 posters
.nojekyll                  Tells GitHub Pages to serve files as-is
```

## Forms

The ticket waitlist, merch notify and talent & booking forms open the visitor's email app with a pre-filled message to **scwrestlingvic@gmail.com** (mailto). No payment is taken. Each form has a hidden spam-trap field.

## Updating content

- Venues, ticket prices and the match card are **TBC**. Search `index.html` for `TBC` to update them once confirmed.
- Dates are confirmed: Ballarat Brawl Friday 5 March 2027 (Night 1), Bendigo Bash Saturday 6 March 2027 (Night 2).

## Publish on GitHub Pages (free)

1. Create a public GitHub repository and upload `index.html`, `styles.css`, `README.md`, `.nojekyll` and the `assets` folder.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute or two the live link appears at the top of the Pages settings.

## Preview locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
