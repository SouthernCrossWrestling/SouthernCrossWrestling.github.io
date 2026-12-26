# Southern Cross Wrestling (SCW) – Hub site (GitHub Pages)

A free, static website for **GitHub Pages**. Plain HTML, CSS, and vanilla JavaScript: no frameworks, no paid services, no checkout.

## Hub tabs (hash navigation)

| Tab | Link | Contents |
|---|---|---|
| Home | `#home` | Victoria & WWE wrestling news hub with 16:9 photo cards, a Featured Lead Story, category filters, live headlines with SCW and Victorian Indie posts, sticky SCW sidebar with countdown and Shows Near Me widget |
| Events | `#events` | The Goldfields Clash (Ballarat Brawl Friday 5 March 2027, Bendigo Bash Saturday 6 March 2027), countdown, roadmap, match card TBC, Melbourne shows TBC, early-bird waitlist |
| Shows Near Me | `#shows` | Town/postcode or browser location, Haversine distances in km, Featured SCW First / Closest First, SCW shows plus Victorian indie promotions |
| Roster & Titles | `#roster` | Three inaugural SCW championships — Heavyweight Men's, Women's, and Tag Team (Vacant / TBC) — wrestler spotlights TBC, talent and booking form |
| Merch | `#merch` | Official SCW merch coming soon and Notify Me. Separate from Relic Wear |
| Sponsors | `#sponsors` | Four official sponsor cards with category labels linking to brand pages, $150 / $250 / $500 micro-sponsor tiers, sponsor pack PDF, inquiry form |
| Fan Zone | `#fanzone` | localStorage fan polls, matchday FAQ, press and media kit |

Without JavaScript, all sections are shown one after another.

## Live headlines

On Home, the page tries `https://southern-cross-wrestling.apps.grok.bot/api/wrestling-news`. If that request is blocked, it falls back to public RSS-to-JSON feeds from WrestleTalk and SEScoops. Each live headline uses the article thumbnail, enclosure image, or first image in the story content, with a gold-rush fallback graphic if the photo is missing or fails to load. Curated SCW Official and Victorian Indie posts use SCW banner, poster, and logo artwork. The top story is shown as a Featured Lead Story.

## Files

```
index.html                 Page markup
styles.css                 Gold-rush styling
hub.js                     Tabs, news, countdown, Shows Near Me, polls, forms
assets/scw-logo.png        SCW logo
assets/sponsors/*.svg      Four official sponsor logos
assets/motifs/*.svg        Gold-rush motif kit
assets/banners/*.png       Goldfields Clash banners and posters
assets/titles/*.svg        Championship crests
assets/news-fallback.svg   Gold-rush fallback graphic for news photos
assets/docs/*.pdf          Sponsor pack
sponsors/sponsor.css       Shared styling for sponsor placeholder pages
sponsors/<slug>/index.html Midnight Frontier, NextWave Interactive, TrueGrid Solar & Storage, Relic Wear
.nojekyll                  Serve files as-is on GitHub Pages
```

## Forms

Waitlist, merch notify, talent, and sponsor forms open the visitor's email app with a pre-filled message to **scwrestlingvic@gmail.com**. No payment is taken.

## Preview locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
