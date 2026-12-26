(function () {
  "use strict";

  var TABS = ["home", "events", "shows", "roster", "merch", "sponsors", "fanzone"];
  var ALIAS = {
    top: "home", news: "home", about: "home",
    "goldfields-clash": "events", "match-card": "events", melbourne: "events",
    waitlist: "events", "waitlist-form": "events", tickets: "events",
    "shows-near-me": "shows", finder: "shows",
    talent: "roster", titles: "roster",
    "sponsor-showcase": "sponsors", "micro-sponsors": "sponsors", inquiry: "sponsors",
    polls: "fanzone", faq: "fanzone", "media-kit": "fanzone"
  };
  var EMAIL = "scwrestlingvic@gmail.com";
  var NIGHT1 = new Date("2027-03-05T19:00:00+11:00");
  var BLOCK = /battle championship wrestling|\bbcw\b/i;
  var UNSAFE = /\bn[- ]?word\b|\bnigg(?:er|a)s?\b/i;
  var NEWS_API = "https://southern-cross-wrestling.apps.grok.bot/api/wrestling-news";
  var NEWS_FALLBACK = "assets/news-fallback.svg";
  var RSS_FEEDS = [
    { name: "WrestleTalk", url: "https://api.rss2json.com/v1/api.json?rss_url=https://wrestletalk.com/feed/" },
    { name: "SEScoops", url: "https://api.rss2json.com/v1/api.json?rss_url=https://www.sescoops.com/feed/" }
  ];

  var TOWNS = [
    { id: "melbourne", name: "Melbourne", postcode: "3000", lat: -37.8136, lng: 144.9631 },
    { id: "ballarat", name: "Ballarat", postcode: "3350", lat: -37.5622, lng: 143.8503 },
    { id: "bendigo", name: "Bendigo", postcode: "3550", lat: -36.7570, lng: 144.2794 },
    { id: "geelong", name: "Geelong", postcode: "3220", lat: -38.1499, lng: 144.3617 },
    { id: "frankston", name: "Frankston", postcode: "3199", lat: -38.1410, lng: 145.1220 },
    { id: "dandenong", name: "Dandenong", postcode: "3175", lat: -37.9870, lng: 145.2150 },
    { id: "shepparton", name: "Shepparton", postcode: "3630", lat: -36.3833, lng: 145.4000 },
    { id: "warrnambool", name: "Warrnambool", postcode: "3280", lat: -38.3833, lng: 142.4833 },
    { id: "mildura", name: "Mildura", postcode: "3500", lat: -34.1850, lng: 142.1625 },
    { id: "traralgon", name: "Traralgon", postcode: "3844", lat: -38.1958, lng: 146.5403 },
    { id: "wodonga", name: "Wodonga", postcode: "3690", lat: -36.1218, lng: 146.8881 },
    { id: "melton", name: "Melton", postcode: "3337", lat: -37.6833, lng: 144.5833 },
    { id: "werribee", name: "Werribee", postcode: "3030", lat: -37.9000, lng: 144.6600 },
    { id: "sunbury", name: "Sunbury", postcode: "3429", lat: -37.5811, lng: 144.7139 },
    { id: "mornington", name: "Mornington", postcode: "3931", lat: -38.2179, lng: 145.0388 },
    { id: "castlemaine", name: "Castlemaine", postcode: "3450", lat: -37.0636, lng: 144.2172 },
    { id: "echuca", name: "Echuca", postcode: "3564", lat: -36.1400, lng: 144.7500 },
    { id: "horsham", name: "Horsham", postcode: "3400", lat: -36.7167, lng: 142.2000 }
  ];

  var SHOWS = [
    { id: "scw-ballarat", featured: true, region: "regional", category: "scw", name: "SCW: The Goldfields Clash — Night 1: Ballarat Brawl", place: "Ballarat, VIC", lat: -37.5622, lng: 143.8503, when: "Friday 5 March 2027 · 7:00 PM AEDT", detail: "Venue and prices TBC.", href: "#waitlist", cta: "Join Ticket Waitlist" },
    { id: "scw-bendigo", featured: true, region: "regional", category: "scw", name: "SCW: The Goldfields Clash — Night 2: Bendigo Bash", place: "Bendigo, VIC", lat: -36.7570, lng: 144.2794, when: "Saturday 6 March 2027", detail: "Venue, prices, and start time TBC.", href: "#waitlist", cta: "Join Ticket Waitlist" },
    { id: "scw-melbourne", featured: true, region: "metro", category: "scw", name: "SCW: Upcoming Melbourne Shows", place: "Melbourne, VIC", lat: -37.8136, lng: 144.9631, when: "2027 (Dates & Venues TBC)", detail: "Melbourne dates, venues, and prices are TBC.", href: "#melbourne", cta: "See Melbourne Shows" },
    { id: "mcw", featured: false, region: "metro", category: "indie", name: "Melbourne City Wrestling (MCW)", place: "Melbourne, VIC", lat: -37.8136, lng: 144.9631, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://melbournecitywrestling.com.au", cta: "Check official schedule", external: true },
    { id: "row", featured: false, region: "metro", category: "indie", name: "Renegades of Wrestling (ROW)", place: "Melbourne, VIC", lat: -37.8136, lng: 144.9631, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.instagram.com/rowrestlingau/", cta: "Check official schedule", external: true },
    { id: "mxw", featured: false, region: "regional", category: "indie", name: "MXW Pro Wrestling", place: "Ballarat, VIC", lat: -37.5622, lng: 143.8503, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.instagram.com/mxw_pw/", cta: "Check official schedule", external: true },
    { id: "relentless", featured: false, region: "metro", category: "indie", name: "Relentless / Mayhem Pro", place: "Melton, VIC", lat: -37.6833, lng: 144.5833, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://relentlessprowrestling.com.au/", cta: "Check official schedule", external: true },
    { id: "alpha", featured: false, region: "metro", category: "indie", name: "Alpha Pro Wrestling", place: "Sunbury / North-West Melbourne, VIC", lat: -37.5811, lng: 144.7139, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.instagram.com/alphaprowrestlingofficial/", cta: "Check official schedule", external: true },
    { id: "apw", featured: false, region: "metro", category: "indie", name: "Adrenaline Pro Wrestling (APW)", place: "Seaford / South-East Melbourne, VIC", lat: -38.1042, lng: 145.1278, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.instagram.com/adrenalineprowrestling/", cta: "Check official schedule", external: true },
    { id: "peak", featured: false, region: "metro", category: "indie", name: "Peak Pro Wrestling", place: "Melbourne / VIC", lat: -37.8136, lng: 144.9631, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.instagram.com/peakprowrestling/", cta: "Check official schedule", external: true },
    { id: "aow", featured: false, region: "regional", category: "indie", name: "Australian Outlaw Wrestling (AOW)", place: "Creswick / Ballarat, VIC", lat: -37.4242, lng: 143.8944, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.instagram.com/australianoutlawwrestling/", cta: "Check official schedule", external: true },
    { id: "vpw", featured: false, region: "metro", category: "indie", name: "Victoria Professional Wrestling (VPW)", place: "Strathmore, VIC", lat: -37.7380, lng: 144.9220, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.facebook.com/ProWrestlingVictoria", cta: "Check official schedule", external: true },
    { id: "gpw", featured: false, region: "regional", category: "indie", name: "Gippsland Pro Wrestling (GPW)", place: "Traralgon / Morwell, VIC", lat: -38.1958, lng: 146.5403, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.facebook.com/GippslandProWrestling", cta: "Check official schedule", external: true },
    { id: "pcw", featured: false, region: "metro", category: "indie", name: "PCW Entertainment", place: "Ferntree Gully / Hallam, VIC", lat: -37.8847, lng: 145.2953, when: "Check official schedule", detail: "Show dates and ticket prices are not listed here.", href: "https://www.pcwentertainment.com", cta: "Check official schedule", external: true }
  ];

  var CURATED = [
    {
      id: "scw-goldfields-dates",
      kind: "scw",
      category: "scw",
      dateLabel: "5–6 March 2027",
      publishedAt: "2026-12-20T00:00:00+11:00",
      source: "SCW Official",
      title: "The Goldfields Clash Locks In March 5–6, 2027 (Ballarat & Bendigo)",
      image: "assets/banners/scw-goldfields-clash-cover-1920x640.png",
      excerpt: "Night 1 Ballarat Brawl on Friday 5 March 2027 and Night 2 Bendigo Bash on Saturday 6 March 2027. Venues and the card are TBC. The early-bird waitlist is open.",
      body: [
        "Southern Cross Wrestling has locked in the launch weekend for The Goldfields Clash.",
        "Night 1 is Ballarat Brawl on Friday 5 March 2027 at 7:00 PM AEDT. Night 2 is Bendigo Bash on Saturday 6 March 2027. The Night 2 start time is TBC.",
        "Venues, ticket prices, the match card, and booked talent stay TBC until they are confirmed. Join the early-bird waitlist on the Events tab for General Admission, Front Row VIP, or the Weekend Pass. No payment is taken on this site."
      ]
    },
    {
      id: "scw-sponsors-2027",
      kind: "scw",
      category: "scw",
      dateLabel: "2027",
      publishedAt: "2026-12-18T00:00:00+11:00",
      source: "SCW Official",
      title: "2027 Official Sponsors Announced",
      image: "assets/scw-logo.png",
      excerpt: "Midnight Frontier, NextWave Interactive, TrueGrid Solar & Storage, and Relic Wear are backing SCW as official sponsors.",
      body: [
        "Midnight Frontier, NextWave Interactive, TrueGrid Solar & Storage, and Relic Wear are official sponsors of Southern Cross Wrestling.",
        "Each sponsor has its own card on the Sponsors tab, with a category label and a link to that brand’s page.",
        "Local Ballarat and Bendigo businesses can also enquire about Goldfields micro-sponsor tiers at $150, $250, and $500."
      ]
    },
    {
      id: "scw-regional-blog",
      kind: "scw",
      category: "scw",
      dateLabel: "SCW blog",
      publishedAt: "2026-12-16T00:00:00+11:00",
      source: "SCW Official",
      title: "Why Regional Victoria Is Ready for Independent Pro Wrestling",
      image: "assets/banners/scw-goldfields-clash-poster-1080x1350.png",
      excerpt: "Ballarat and Bendigo already turn out for live sport and local nights. SCW is bringing family-friendly independent wrestling to the Goldfields on 5–6 March 2027.",
      body: [
        "Ballarat and Bendigo already turn out for live sport, local halls, and nights built around a hometown crowd.",
        "Southern Cross Wrestling is bringing family-friendly independent wrestling to those Goldfields cities on 5–6 March 2027.",
        "The Goldfields Clash is the launch weekend: Ballarat Brawl on Friday 5 March 2027, then Bendigo Bash on Saturday 6 March 2027. Venues, prices, and the card remain TBC."
      ]
    },
    {
      id: "scw-melbourne-tbc",
      kind: "scw",
      category: "scw",
      dateLabel: "Dates TBC",
      publishedAt: "2026-12-14T00:00:00+11:00",
      source: "SCW Official",
      title: "Upcoming Melbourne Shows In Planning (TBC)",
      image: "assets/scw-logo.png",
      excerpt: "Melbourne dates and venues are TBC, alongside the regional Goldfields tour.",
      body: [
        "More SCW shows are planned for Melbourne alongside the regional Goldfields tour.",
        "Dates, venues, ticket prices, and the card are TBC. Join the waitlist to hear as soon as they are announced."
      ]
    },
    {
      id: "scw-talent-sponsors",
      kind: "scw",
      category: "scw",
      dateLabel: "Open now",
      publishedAt: "2026-12-12T00:00:00+11:00",
      source: "SCW Official",
      title: "Talent, Ring Crew & Local Micro-Sponsors ($150/$250/$500) Open",
      image: "assets/banners/scw-night1-ballarat-brawl-1080x1350.png",
      excerpt: "Wrestlers, ring crew, and Ballarat and Bendigo businesses can register interest. Local micro-sponsor tiers are $150, $250, and $500.",
      body: [
        "Australian pro wrestlers, referees, ring announcers, commentators, and ring crew can send a booking request for The Goldfields Clash and upcoming Melbourne shows.",
        "Ballarat and Bendigo businesses can enquire about local Goldfields micro-sponsor tiers: $150 Ring Partner, $250 Match Sponsor, and $500 Event Partner.",
        "Talent bookings for the card stay TBC until they are announced."
      ]
    },
    {
      id: "scw-titles",
      kind: "scw",
      category: "scw",
      dateLabel: "Champions TBC",
      publishedAt: "2026-12-10T00:00:00+11:00",
      source: "SCW Official",
      title: "Inaugural SCW Championships Named",
      image: "assets/banners/scw-night2-bendigo-bash-1080x1350.png",
      excerpt: "SCW has named three inaugural title divisions. Each inaugural champion is TBC.",
      body: [
        "Southern Cross Wrestling has named three inaugural championships: the SCW Heavyweight Men's Championship, the SCW Women's Championship, and the SCW Tag Team Championships.",
        "Each title is vacant. The inaugural champion is TBC, and no title match is confirmed yet."
      ]
    },
    {
      id: "scw-fanzone",
      kind: "scw",
      category: "scw",
      dateLabel: "Open now",
      publishedAt: "2026-12-08T00:00:00+11:00",
      source: "SCW Official",
      title: "Fan Zone Polls And Matchday FAQ Are Open",
      image: "assets/scw-logo.png",
      excerpt: "Fans can vote on the Goldfields crowd and the stipulation they want most. Matchday answers stay honest where details are still TBC.",
      body: [
        "The Fan Zone is open with two Goldfields polls, a matchday FAQ, and the SCW media kit.",
        "Poll results are fan opinion. They do not confirm a match, a stipulation, or a champion.",
        "Venues, ticket prices, the match card, and the roster remain TBC."
      ]
    },
    {
      id: "indie-shows-near-me",
      kind: "indie",
      category: "indie",
      dateLabel: "Victorian indie",
      publishedAt: "2026-12-19T00:00:00+11:00",
      source: "Victorian Indie",
      title: "Find Victorian Independent Wrestling Near You",
      image: "assets/banners/scw-night1-ballarat-brawl-1080x1350.png",
      excerpt: "SCW lists Victorian independent promotions with official schedule links. Dates and prices stay with each promotion.",
      body: [
        "Victoria has a working independent wrestling scene across Melbourne, Ballarat, Melton, Sunbury, Gippsland, and the south-east.",
        "The Shows Near Me tab lists SCW featured shows first, then other Victorian promotions. Distances are straight-line kilometres from your town, postcode, or location.",
        "SCW does not invent dates or ticket prices for other promotions. Use Check official schedule on each listing."
      ]
    },
    {
      id: "indie-goldfields-scene",
      kind: "indie",
      category: "indie",
      dateLabel: "Victorian indie",
      publishedAt: "2026-12-11T00:00:00+11:00",
      source: "Victorian Indie",
      title: "Ballarat And Goldfields Indie Wrestling Hubs",
      image: "assets/banners/scw-goldfields-clash-poster-1080x1350.png",
      excerpt: "MXW Pro Wrestling and Australian Outlaw Wrestling are listed for Ballarat and Creswick. Check each promotion for its own schedule.",
      body: [
        "Ballarat and the nearby Goldfields already host independent wrestling promotions, including MXW Pro Wrestling and Australian Outlaw Wrestling.",
        "SCW’s Ballarat Brawl on Friday 5 March 2027 is a separate SCW event. Venue and prices are TBC.",
        "For other promotions, follow the official schedule links on Shows Near Me."
      ]
    }
  ];

  var POLLS = [
    {
      id: "crowd",
      question: "Which Goldfields crowd is going to be louder?",
      options: ["Ballarat (Night 1 — Fri 5 Mar)", "Bendigo (Night 2 — Sat 6 Mar)", "Going to Both Nights"]
    },
    {
      id: "stipulation",
      question: "What stipulation do you want most on The Goldfields Clash?",
      options: ["No-DQ / Hardcore Brawl", "Tag Team Showcase", "Open Challenge", "Championship Main Event"]
    }
  ];

  var state = {
    newsFilter: "all",
    newsItems: CURATED.slice(),
    newsStatus: "Loading live wrestling headlines…",
    origin: null,
    showFilter: "all",
    showSort: "featured"
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function blocked(item) {
    var hay = [item.title, item.excerpt, item.source, item.url, (item.body || []).join(" ")].join(" ");
    return BLOCK.test(hay) || UNSAFE.test(hay);
  }
  function stripHtml(value) {
    var d = document.createElement("div");
    d.innerHTML = String(value || "");
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  function excerptOf(text, n) {
    var t = stripHtml(text);
    return t.length > n ? t.slice(0, n - 1).trim() + "…" : t;
  }
  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
  }
  function wweLike(item) {
    return /\bwwe\b/i.test([item.title, item.excerpt, item.category].join(" "));
  }
  function safeImageUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (u.indexOf("//") === 0) u = "https:" + u;
    if (/^http:\/\//i.test(u)) u = "https://" + u.slice(7);
    if (/^https:\/\//i.test(u) || u.indexOf("assets/") === 0) return u;
    return "";
  }
  function firstImgFromHtml(html) {
    var match = String(html || "").match(/<img[^>]+src=["']([^"']+)["']/i);
    return match ? match[1] : "";
  }
  function rssImage(item) {
    var enclosure = item && item.enclosure ? item.enclosure : {};
    var media = enclosure.media && enclosure.media[0] ? enclosure.media[0] : {};
    var candidates = [
      item && item.thumbnail,
      enclosure.link,
      enclosure.thumbnail,
      media.link,
      media.thumbnail,
      firstImgFromHtml(item && item.content),
      firstImgFromHtml(item && item.description)
    ];
    for (var i = 0; i < candidates.length; i++) {
      var url = safeImageUrl(candidates[i]);
      if (url) return url;
    }
    return NEWS_FALLBACK;
  }
  function newsImage(item) {
    return safeImageUrl(item && item.image) || NEWS_FALLBACK;
  }
  function bindNewsThumb(img, src, alt) {
    img.className = "news-thumb";
    img.alt = alt || "";
    img.width = 1280;
    img.height = 720;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.removeAttribute("data-fallback");
    if (!img.getAttribute("data-thumb-bound")) {
      img.setAttribute("data-thumb-bound", "1");
      img.addEventListener("error", function () {
        if (img.getAttribute("data-fallback") === "1") return;
        img.setAttribute("data-fallback", "1");
        img.removeAttribute("referrerpolicy");
        img.src = NEWS_FALLBACK;
      });
    }
    img.src = src || NEWS_FALLBACK;
  }
  function newsThumbWrap(item) {
    var wrap = document.createElement("div");
    wrap.className = "news-thumb-wrap";
    var img = document.createElement("img");
    bindNewsThumb(img, newsImage(item), item.title ? item.title + " photo" : "Wrestling news photo");
    if ((item.image || "").indexOf("scw-logo.png") !== -1) img.classList.add("news-thumb-logo");
    wrap.appendChild(img);
    return wrap;
  }

  /* ---------- Tabs ---------- */
  var panels = $all(".tab-panel");
  var links = $all(".hub-nav a[data-tab]");

  function resolve(hash) {
    var id = (hash || "").replace(/^#/, "");
    if (!id) return { tab: "home", target: null };
    if (TABS.indexOf(id) !== -1) return { tab: id, target: null };
    var el = document.getElementById(id);
    if (el) {
      var p = el.closest(".tab-panel");
      if (p) return { tab: p.getAttribute("data-panel"), target: el };
    }
    if (ALIAS[id]) return { tab: ALIAS[id], target: document.getElementById(id) };
    return { tab: "home", target: null };
  }

  function show(tab, target, scroll) {
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== tab;
    });
    links.forEach(function (link) {
      if (link.getAttribute("data-tab") === tab) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.body.setAttribute("data-active-tab", tab);
    var nav = $("#hub-nav");
    if (nav) nav.classList.remove("is-open");
    var toggle = $("#nav-toggle");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (!scroll) return;
    if (target) {
      var bar = $(".topbar");
      var y = target.getBoundingClientRect().top + window.pageYOffset - (bar ? bar.offsetHeight : 0) - 8;
      window.scrollTo(0, Math.max(0, y));
    } else {
      window.scrollTo(0, 0);
    }
  }

  function route(scroll) {
    var r = resolve(window.location.hash);
    show(r.tab, r.target, scroll);
  }

  window.addEventListener("hashchange", function () { route(true); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    if (a.getAttribute("href") === window.location.hash) route(true);
  });

  var toggle = $("#nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var nav = $("#hub-nav");
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Countdown ---------- */
  function pad(n) { return String(n).padStart(2, "0"); }
  function tickCountdown() {
    var now = Date.now();
    var diff = Math.max(0, NIGHT1.getTime() - now);
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins = Math.floor((diff % 3600000) / 60000);
    var secs = Math.floor((diff % 60000) / 1000);
    $all("[data-countdown]").forEach(function (box) {
      var map = { days: days, hours: hours, minutes: mins, seconds: secs };
      Object.keys(map).forEach(function (key) {
        var el = box.querySelector("[data-unit='" + key + "']");
        if (el) el.textContent = pad(map[key]);
      });
      var live = box.querySelector("[data-countdown-live]");
      if (live) live.hidden = diff > 0;
    });
  }

  /* ---------- News ---------- */
  function normalizeApiItem(item) {
    return {
      id: item.id || item.url,
      kind: "external",
      category: item.category === "wwe" || wweLike(item) ? "wwe" : "all",
      dateLabel: formatDate(item.publishedAt),
      publishedAt: item.publishedAt,
      source: item.source || "Wrestling news",
      title: item.title,
      excerpt: item.excerpt || "",
      url: item.url,
      image: rssImage(item)
    };
  }
  function normalizeRssItem(item, source) {
    var title = stripHtml(item.title);
    var excerpt = excerptOf(item.description || item.content || "", 220);
    var publishedAt = item.pubDate ? new Date(item.pubDate).toISOString() : "";
    return {
      id: source + ":" + (item.link || title),
      kind: "external",
      category: wweLike({ title: title, excerpt: excerpt }) ? "wwe" : "all",
      dateLabel: formatDate(publishedAt || item.pubDate),
      publishedAt: publishedAt || item.pubDate,
      source: source,
      title: title,
      excerpt: excerpt,
      url: item.link,
      image: rssImage(item)
    };
  }

  function fetchJson(url) {
    return fetch(url, { credentials: "omit" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  }

  function loadRssNews() {
    return Promise.all(RSS_FEEDS.map(function (feed) {
      return fetchJson(feed.url).then(function (data) {
        if (!data || data.status !== "ok") throw new Error("rss fail");
        return (data.items || []).map(function (item) { return normalizeRssItem(item, feed.name); });
      }).catch(function () { return []; });
    })).then(function (groups) {
      var items = [];
      groups.forEach(function (g) { items = items.concat(g); });
      if (!items.length) throw new Error("no rss");
      return { source: "public RSS", items: items };
    });
  }

  function loadLiveNews() {
    // GitHub Pages cannot read the SCW news API (no CORS header), so public RSS
    // is the live source that works cleanly in the browser. The API is still
    // attempted afterwards and merged in if a future response allows it.
    return loadRssNews().catch(function () {
      return fetchJson(NEWS_API).then(function (data) {
        var items = (data && data.items) || [];
        if (!items.length) throw new Error("empty api");
        return { source: "SCW news API", items: items.map(normalizeApiItem) };
      });
    });
  }

  function visibleNews() {
    return state.newsItems.filter(function (item) {
      if (blocked(item)) return false;
      if (state.newsFilter === "all") return true;
      if (state.newsFilter === "wwe") return item.category === "wwe";
      if (state.newsFilter === "indie") return item.category === "indie";
      if (state.newsFilter === "scw") return item.category === "scw";
      return true;
    });
  }

  function newsCard(item, featured) {
    var li = document.createElement("li");
    var body = document.createElement("div");
    body.className = "news-card-body";
    if (featured) {
      var kicker = document.createElement("p");
      kicker.className = "news-feature-kicker";
      kicker.textContent = "Featured Lead Story";
      body.appendChild(kicker);
    }
    var meta = document.createElement("p");
    meta.className = "news-meta";
    meta.innerHTML = '<span class="news-date"></span><span class="news-badge"></span>';
    meta.querySelector(".news-date").textContent = item.dateLabel || "";
    meta.querySelector(".news-badge").textContent = item.source || "";
    var heading = document.createElement("h3");
    heading.textContent = item.title || "";
    var excerpt = document.createElement("p");
    excerpt.className = "news-excerpt";
    excerpt.textContent = item.excerpt || "";
    body.appendChild(meta);
    body.appendChild(heading);
    body.appendChild(excerpt);
    if (item.kind === "external") {
      li.className = "news-card external-news-card" + (featured ? " news-feature" : "");
      var link = document.createElement("a");
      link.className = "btn btn-outline";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.href = item.url;
      link.textContent = "Read full story";
      body.appendChild(link);
      li.appendChild(newsThumbWrap(item));
      li.appendChild(body);
    } else {
      li.className = "news-card" + (featured ? " news-feature" : "");
      var button = document.createElement("button");
      button.className = "news-card-button";
      button.type = "button";
      var cta = document.createElement("span");
      cta.className = "text-link";
      cta.textContent = "Read announcement";
      body.appendChild(cta);
      button.appendChild(newsThumbWrap(item));
      button.appendChild(body);
      button.addEventListener("click", function () { openArticle(item); });
      li.appendChild(button);
    }
    return li;
  }

  function renderNews() {
    var list = $("#news-feed");
    var status = $("#news-status");
    if (!list) return;
    if (status) status.textContent = state.newsStatus;
    list.innerHTML = "";
    var items = visibleNews();
    if (state.newsFilter === "all") {
      var pinned = items.filter(function (item) { return item.kind !== "external"; }).slice(0, 2);
      var live = items.filter(function (item) { return item.kind === "external"; });
      var rest = items.filter(function (item) { return item.kind !== "external"; }).slice(2);
      items = pinned.concat(live, rest);
    }
    var insertedCta = false;
    items.forEach(function (item, i) {
      list.appendChild(newsCard(item, i === 0));
      if (!insertedCta && (i === 3 || i === items.length - 1) && state.newsFilter !== "wwe") {
        var cta = document.createElement("li");
        cta.className = "feed-banner";
        cta.innerHTML =
          '<p class="eyebrow">Catch live wrestling in Victoria</p>' +
          "<h3>The Goldfields Clash (5–6 March 2027)</h3>" +
          "<p>Night 1 Ballarat Brawl and Night 2 Bendigo Bash. Venues and prices TBC.</p>" +
          '<div class="cta-row"><a class="btn btn-gold" href="#events">See Events</a>' +
          '<a class="btn btn-outline" href="#waitlist">Join the Ticket Waitlist</a></div>';
        list.appendChild(cta);
        insertedCta = true;
      }
    });
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "news-card";
      empty.innerHTML = '<div class="news-card-body"><p class="news-excerpt">No stories in this filter yet.</p></div>';
      list.appendChild(empty);
    }
  }

  function openArticle(item) {
    var modal = $("#article-modal");
    if (!modal) return;
    $("#article-kicker").textContent = item.source + " · " + (item.dateLabel || "");
    $("#article-title").textContent = item.title;
    var thumbWrap = $("#article-thumb-wrap");
    var thumb = $("#article-thumb");
    if (thumbWrap && thumb) {
      thumbWrap.hidden = false;
      thumb.removeAttribute("data-fallback");
      bindNewsThumb(thumb, newsImage(item), item.title ? item.title + " photo" : "Wrestling news photo");
      thumb.classList.toggle("news-thumb-logo", (item.image || "").indexOf("scw-logo.png") !== -1);
    }
    var body = $("#article-body");
    body.innerHTML = "";
    (item.body || [item.excerpt]).forEach(function (p) {
      var el = document.createElement("p");
      el.textContent = p;
      body.appendChild(el);
    });
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    $("#article-title").focus();
  }

  function closeArticle() {
    var modal = $("#article-modal");
    if (!modal) return;
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  }

  $all("[data-news-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.newsFilter = btn.getAttribute("data-news-filter");
      $all("[data-news-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderNews();
    });
  });
  var closeBtn = $("#article-close");
  if (closeBtn) closeBtn.addEventListener("click", closeArticle);

  /* ---------- Shows near me ---------- */
  function haversine(a, b) {
    var R = 6371;
    var dLat = (b.lat - a.lat) * Math.PI / 180;
    var dLng = (b.lng - a.lng) * Math.PI / 180;
    var lat1 = a.lat * Math.PI / 180;
    var lat2 = b.lat * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function findTown(query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return null;
    return TOWNS.filter(function (t) {
      return t.postcode === q || t.name.toLowerCase() === q || t.id === q ||
        (t.name.toLowerCase() + " " + t.postcode) === q;
    })[0] || null;
  }

  function setOrigin(origin, label) {
    state.origin = origin;
    $all("[data-origin-label]").forEach(function (el) {
      el.textContent = origin ? ("Showing distances from " + label + ".") : "Choose a location to sort by distance.";
    });
    renderShows();
  }

  function filteredShows() {
    return SHOWS.filter(function (show) {
      if (state.showFilter === "all") return true;
      if (state.showFilter === "scw") return show.category === "scw";
      if (state.showFilter === "regional") return show.region === "regional";
      if (state.showFilter === "metro") return show.region === "metro";
      return true;
    }).map(function (show) {
      var copy = {};
      Object.keys(show).forEach(function (k) { copy[k] = show[k]; });
      copy.km = state.origin ? haversine(state.origin, show) : null;
      return copy;
    }).sort(function (a, b) {
      if (state.showSort === "featured") {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
      }
      if (a.km != null && b.km != null && a.km !== b.km) return a.km - b.km;
      return a.name.localeCompare(b.name);
    });
  }

  function renderShows() {
    var list = $("#show-list");
    if (!list) return;
    list.innerHTML = "";
    filteredShows().forEach(function (show) {
      var li = document.createElement("li");
      li.className = "show-card" + (show.featured ? " featured" : "");
      li.innerHTML =
        '<p class="news-badge"></p><h3></h3><p class="show-place"></p><p class="show-when"></p>' +
        '<p class="show-detail"></p><p class="show-distance"></p>';
      li.querySelector(".news-badge").textContent = show.category === "scw" ? "SCW Official" : "Victorian indie";
      li.querySelector("h3").textContent = show.name;
      li.querySelector(".show-place").textContent = show.place;
      li.querySelector(".show-when").textContent = show.when;
      li.querySelector(".show-detail").textContent = show.detail;
      li.querySelector(".show-distance").textContent = show.km == null
        ? "Distance available after you choose a location"
        : show.km.toFixed(1) + " km";
      var a = document.createElement("a");
      a.className = "btn " + (show.featured ? "btn-gold" : "btn-outline");
      a.href = show.href;
      a.textContent = show.cta;
      if (show.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function fillTownSelects() {
    $all("[data-town-select]").forEach(function (sel) {
      TOWNS.forEach(function (town) {
        var opt = document.createElement("option");
        opt.value = town.id;
        opt.textContent = town.name + " " + town.postcode;
        sel.appendChild(opt);
      });
    });
  }

  function bindFinder(form) {
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("[name='place']");
      var select = form.querySelector("[data-town-select]");
      var town = findTown(input && input.value) || (select && TOWNS.filter(function (t) { return t.id === select.value; })[0]);
      var status = form.querySelector("[data-finder-status]");
      if (!town) {
        if (status) status.textContent = "Enter a Victorian town or postcode from the list.";
        return;
      }
      if (select) select.value = town.id;
      if (input) input.value = town.name + " " + town.postcode;
      if (status) status.textContent = "";
      setOrigin(town, town.name + " " + town.postcode);
      if (form.getAttribute("data-jump-shows") === "true") {
        window.location.hash = "#shows";
      }
    });
    var geo = form.querySelector("[data-use-location]");
    if (geo) {
      geo.addEventListener("click", function () {
        var status = form.querySelector("[data-finder-status]");
        if (!navigator.geolocation) {
          if (status) status.textContent = "Location is not available in this browser. Choose a town or postcode.";
          return;
        }
        if (status) status.textContent = "Finding your location…";
        navigator.geolocation.getCurrentPosition(function (pos) {
          setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude }, "your location");
          if (status) status.textContent = "";
          if (form.getAttribute("data-jump-shows") === "true") window.location.hash = "#shows";
        }, function () {
          if (status) status.textContent = "Could not read your location. Choose a town or postcode.";
        }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
      });
    }
  }

  $all("[data-show-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.showFilter = btn.getAttribute("data-show-filter");
      $all("[data-show-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderShows();
    });
  });
  $all("[data-show-sort]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.showSort = btn.getAttribute("data-show-sort");
      $all("[data-show-sort]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderShows();
    });
  });

  /* ---------- Polls ---------- */
  function pollKey(id) { return "scw-poll-" + id; }
  function readPoll(id) {
    try { return JSON.parse(localStorage.getItem(pollKey(id)) || "null"); }
    catch (e) { return null; }
  }
  function writePoll(id, data) {
    localStorage.setItem(pollKey(id), JSON.stringify(data));
  }
  function renderPolls() {
    POLLS.forEach(function (poll) {
      var root = document.getElementById("poll-" + poll.id);
      if (!root) return;
      var saved = readPoll(poll.id) || { votes: poll.options.map(function () { return 0; }), choice: null };
      var total = saved.votes.reduce(function (a, b) { return a + b; }, 0);
      root.innerHTML = "<h3></h3><div class='poll-options'></div><ul class='poll-results'></ul><p class='poll-total'></p>";
      root.querySelector("h3").textContent = poll.question;
      poll.options.forEach(function (label, i) {
        if (saved.choice == null) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn btn-outline";
          btn.textContent = label;
          btn.addEventListener("click", function () {
            saved.votes[i] += 1;
            saved.choice = i;
            writePoll(poll.id, saved);
            renderPolls();
          });
          root.querySelector(".poll-options").appendChild(btn);
          return;
        }
        var li = document.createElement("li");
        var pct = total ? Math.round((saved.votes[i] / total) * 100) : 0;
        li.innerHTML = '<div class="poll-result-label"><span></span><strong></strong></div><div class="poll-bar"><span></span></div>';
        li.querySelector("span").textContent = label;
        li.querySelector("strong").textContent = saved.votes[i] + " · " + pct + "%";
        li.querySelector(".poll-bar span").style.width = pct + "%";
        root.querySelector(".poll-results").appendChild(li);
      });
      root.querySelector(".poll-total").textContent = saved.choice == null
        ? "Choose one option. Votes stay on this device. Fan opinion only."
        : total + " vote" + (total === 1 ? "" : "s") + " on this device. Fan opinion only.";
    });
  }

  /* ---------- Forms ---------- */
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function mailto(subject, body) {
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function val(form, name) { var el = form.elements[name]; return el ? String(el.value || "").trim() : ""; }
  function trapped(form) { var g = form.elements["_gotcha"]; return g && g.value; }

  $all("[data-tier]").forEach(function (link) {
    link.addEventListener("click", function () {
      var sel = document.getElementById("wl-tier");
      if (sel) sel.value = link.getAttribute("data-tier");
    });
  });
  $all("[data-night]").forEach(function (link) {
    link.addEventListener("click", function () {
      var v = link.getAttribute("data-night");
      var r = document.querySelector('#waitlist-form input[name="night"][value="' + v + '"]');
      if (r) r.checked = true;
    });
  });

  var wl = document.getElementById("waitlist-form");
  if (wl) wl.addEventListener("submit", function (e) {
    e.preventDefault();
    if (trapped(wl)) return;
    var st = document.getElementById("waitlist-status");
    var name = val(wl, "name"), email = val(wl, "email");
    var night = wl.querySelector('input[name="night"]:checked');
    var tier = val(wl, "tier"), qty = val(wl, "quantity");
    if (!name) { st.textContent = "Please enter your name."; wl.elements.name.focus(); return; }
    if (!emailOk(email)) { st.textContent = "Please enter a valid email address."; wl.elements.email.focus(); return; }
    if (!night) { st.textContent = "Please choose a night."; return; }
    if (!tier) { st.textContent = "Please choose a ticket tier."; wl.elements.tier.focus(); return; }
    st.textContent = "Opening your email app… If nothing opens, email " + EMAIL + ".";
    mailto("SCW Ticket Waitlist – " + tier + " – " + name,
      "Name: " + name + "\nEmail: " + email + "\nNight: " + night.value + "\nTier: " + tier + "\nTickets: " + (qty || "Not specified") + "\n");
  });

  var mf = document.getElementById("merch-form");
  if (mf) mf.addEventListener("submit", function (e) {
    e.preventDefault();
    if (trapped(mf)) return;
    var st = document.getElementById("merch-status");
    var email = val(mf, "email");
    if (!emailOk(email)) { st.textContent = "Please enter a valid email address."; mf.elements.email.focus(); return; }
    st.textContent = "Opening your email app… If nothing opens, email " + EMAIL + ".";
    mailto("SCW Merch Drop Notify – " + email, "Please notify me when the official SCW merch drop goes live.\nEmail: " + email + "\n");
  });

  var tf = document.getElementById("talent-form");
  if (tf) tf.addEventListener("submit", function (e) {
    e.preventDefault();
    if (trapped(tf)) return;
    var st = document.getElementById("talent-status");
    var name = val(tf, "name"), role = val(tf, "role"), city = val(tf, "city"), email = val(tf, "email");
    if (!name) { st.textContent = "Please enter your full name."; tf.elements.name.focus(); return; }
    if (!role) { st.textContent = "Please choose your role."; tf.elements.role.focus(); return; }
    if (!city) { st.textContent = "Please enter your city and state."; tf.elements.city.focus(); return; }
    if (!emailOk(email)) { st.textContent = "Please enter a valid email address."; tf.elements.email.focus(); return; }
    var shows = $all('input[name="shows"]:checked', tf).map(function (b) { return b.value; });
    st.textContent = "Opening your email app… If nothing opens, email " + EMAIL + ".";
    mailto("SCW Talent & Booking Request – " + name,
      "Full name: " + name + "\nRing name: " + val(tf, "ring_name") + "\nRole: " + role + "\nCity & state: " + city +
      "\nEmail: " + email + "\nPhone / Instagram: " + val(tf, "contact") + "\nTraining: " + val(tf, "training") +
      "\nReel: " + val(tf, "reel") + "\nShows: " + (shows.join(", ") || "Not specified") + "\nNotes: " + val(tf, "notes") + "\n");
  });

  var sf = document.getElementById("sponsor-form");
  if (sf) sf.addEventListener("submit", function (e) {
    e.preventDefault();
    if (trapped(sf)) return;
    var st = document.getElementById("sponsor-status");
    var name = val(sf, "name"), email = val(sf, "email"), type = val(sf, "type"), message = val(sf, "message");
    if (!name) { st.textContent = "Please enter your name."; sf.elements.name.focus(); return; }
    if (!emailOk(email)) { st.textContent = "Please enter a valid email address."; sf.elements.email.focus(); return; }
    if (!type) { st.textContent = "Please choose an inquiry type."; sf.elements.type.focus(); return; }
    if (!message) { st.textContent = "Please enter a message."; sf.elements.message.focus(); return; }
    st.textContent = "Opening your email app… If nothing opens, email " + EMAIL + ".";
    mailto("SCW Sponsor & Booking Inquiry – " + type + " – " + name,
      "Name: " + name + "\nBusiness / Promotion: " + val(sf, "business") + "\nEmail: " + email +
      "\nInquiry type: " + type + "\nMessage: " + message + "\n");
  });

  /* ---------- Boot ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  fillTownSelects();
  $all(".shows-finder").forEach(bindFinder);
  renderShows();
  renderPolls();
  renderNews();
  tickCountdown();
  setInterval(tickCountdown, 1000);
  route(true);
  window.addEventListener("load", function () { setTimeout(function () { route(true); }, 0); });

  loadLiveNews().then(function (result) {
    var live = result.items.filter(function (item) { return item.title && item.url && !blocked(item); });
    live.sort(function (a, b) { return new Date(b.publishedAt) - new Date(a.publishedAt); });
    state.newsItems = CURATED.filter(function (item) { return !blocked(item); }).concat(live);
    state.newsStatus = live.length
      ? "Live headlines from " + result.source + ", merged with SCW Official and Victorian Indie posts."
      : "Showing SCW Official and Victorian Indie posts.";
    renderNews();
  }).catch(function () {
    state.newsItems = CURATED.filter(function (item) { return !blocked(item); });
    state.newsStatus = "Live headlines are unavailable right now. Showing SCW Official and Victorian Indie posts.";
    renderNews();
  });
})();
