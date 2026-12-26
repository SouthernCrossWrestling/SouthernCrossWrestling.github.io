# Southern Cross Wrestling (SCW) – Hub site (GitHub Pages)

A free, static website for **GitHub Pages**. Plain HTML, CSS, and vanilla JavaScript: no frameworks, no paid services, no checkout.

## Hub tabs (hash navigation)

| Tab | Link | Contents |
|---|---|---|
| Home | `#home` | Victoria & WWE wrestling news hub with 16:9 photo cards, a Featured Lead Story, category filters, live headlines with SCW and Victorian Indie posts, sticky SCW sidebar with countdown and Shows Near Me widget |
| Events | `#events` | The Goldfields Clash (Ballarat Brawl Friday 5 March 2027, Bendigo Bash Saturday 6 March 2027), countdown, full 2027 tour schedule, match card TBC, early-bird waitlist |
| Shows Near Me | `#shows` | Town/postcode or browser location, Haversine distances in km, Featured SCW First / Closest First, SCW shows plus Victorian indie promotions |
| Roster & Titles | `#roster` | SCW Heavyweight Men's Championship, SCW Women's Championship, and SCW Tag Team Championships (Vacant / TBC), wrestler spotlights TBC, talent and booking form |
| Merch | `#merch` | Official SCW merch coming soon and Notify Me. Separate from Relic Wear |
| Sponsors | `#sponsors` | Four official sponsor cards with category labels, each linking to that sponsor's standalone GitHub Pages site, Why Sponsor SCW trust bar, four 2027 packages ($50–$100, $150–$250, $350–$500, $0 contra/community), 2027 sponsor pack PDF, inquiry form with copy-email fallback |
| Fan Zone | `#fanzone` | localStorage fan polls, matchday FAQ, press and media kit |

Without JavaScript, all sections are shown one after another.

## Live headlines

On Home, the page tries `https://southern-cross-wrestling.apps.grok.bot/api/wrestling-news`. If that request is blocked, it falls back to public RSS-to-JSON feeds from WrestleTalk and SEScoops. Curated SCW Official and Victorian Indie posts are always merged in.

## Files

```
index.html                 Page markup
styles.css                 Gold-rush styling
hub.js                     Tabs, news, countdown, Shows Near Me, polls, forms
assets/scw-logo.png        SCW logo
assets/sponsors/*.svg      Four official sponsor logos
assets/motifs/*.svg        Gold-rush motif kit and news fallback graphic
assets/banners/*.png       Goldfields Clash banners and posters
assets/titles/*.svg        Championship crests
assets/docs/*.pdf          2027 sponsor pack
sponsors/sponsor.css       Shared sponsor placeholder styling
sponsors/<slug>/index.html Dedicated sponsor pages
favicon.ico                Site icon
.nojekyll                  Serve files as-is on GitHub Pages
```

## Forms

Waitlist, merch notify, talent, and sponsor forms open the visitor's email app with a pre-filled message to **scwrestlingvic@gmail.com**. The sponsor form also offers a copy-email button and a copy-ready inquiry summary if no mail app opens. No payment is taken.

## Preview locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
