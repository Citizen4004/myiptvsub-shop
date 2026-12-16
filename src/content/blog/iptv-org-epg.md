---
title: "iptv-org/epg GitHub Guide & XMLTV Setup | My IPTV Sub"
h1: "How the Open-Source iptv-org/epg Project Works (2026 Guide)"
description: "Explore iptv-org/epg on GitHub: how the Node.js grabber compiles free XMLTV TV guides, how to match tvg-id tags, and how to run a local guide server."
primaryKeyword: "iptv-org/epg"
keywords:
  - "iptv-org/epg"
  - "iptv-org github epg"
  - "free xmltv epg github"
category: "Apps"
tags:
  - "epg"
  - "xmltv"
  - "github"
datePublished: "2026-10-24"
dateModified: "2026-12-09"
readTime: "7 min read"
ctaLabel: "Want Ready-Made US EPG?"
ctaHref: "https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial."
ctaNote: "My IPTV Sub bundles complete pre-mapped US & global EPG schedules out of the box—test free for 24h."
imageAlt: "iptv-org epg github repository XMLTV schedule guide"
quickSummary: "The open-source `iptv-org/epg` Node.js project compiles free XMLTV (`.xml` / `.xml.gz`) broadcast schedules from public websites using a targeted `custom.channels.xml` list—hosting schedule metadata only, with zero video streams."
whoThisIsFor: "This developer/power-user guide is for Kodi, TiviMate, Threadfin, and VLC users building custom free TV guides alongside public OTA or FAST playlists."
faqs:
  - question: "Does iptv-org/epg include live video streams?"
    answer: "No. `iptv-org/epg` generates TV guide schedule XMLTV files only, serving as a legal companion to public channel indexes like `iptv-org/iptv`."
  - question: "Why should I use `custom.channels.xml` when running iptv-org/epg?"
    answer: "Scraping every worldwide site produces 500 MB+ files and triggers rate limits, whereas listing only your watched `xmltv_id` stations keeps `guide.xml` fast and lightweight."
---

**`iptv-org/epg`** is a popular open-source Node.js toolkit on GitHub that pulls public broadcast schedules from hundreds of official television websites worldwide and compiles them into standard **XMLTV (`.xml` / `.xml.gz`)** files ready for Kodi, TiviMate, Threadfin, or VLC setups.

Unlike a commercial streaming provider, `iptv-org/epg` hosts **schedule metadata only**—no video streams—making it a legal companion to the [iptv-org/iptv public stream index](https://github.com/iptv-org/iptv).

## How `iptv-org/epg` Generates TV Guides

Per the [iptv-org/epg GitHub documentation](https://github.com/iptv-org/epg):
1. **Site Parsers (`/sites`):** Community contributors maintain site-specific scrapers for public US and international broadcast schedule pages.
2. **Custom Channel Selection (`custom.channels.xml`):** Rather than downloading 500 MB of worldwide listings, you define a small XML file listing only the specific `xmltv_id` stations you watch.
3. **CLI Grabbing & Local Serving:** Running `npm run grab -- --channels=custom.channels.xml` fetches 2–7 days of program data, and `npm run serve` serves `guide.xml` on your local network (`http://localhost:3000/guide.xml`).

## Linking `iptv-org/epg` Into Your Player

- **Check `tvg-id` Matching:** Ensure the `tvg-id` inside your M3U playlist matches the `xmltv_id` in your generated XMLTV file (see our [XMLTV mapping guide](/blog/how-to-convert-my-iptv-provider-epg-to-xmltv)).
- **Respect Site Rate Limits:** Run your local grabber once per day via cron rather than polling schedule sites every hour.

Prefer plug-and-play US television without maintaining Node.js scripts? Test our pre-mapped US EPG with a [free 24-hour trial](https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial.) or browse our [EPG troubleshooting guide](/blog/how-to-use-epg-tv-guide).
