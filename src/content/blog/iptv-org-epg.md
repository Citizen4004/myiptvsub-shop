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

**`iptv-org/epg`** is a popular open-source Node.js toolkit on GitHub that downloads public broadcast program schedules from hundreds of official television network websites worldwide and compiles them into clean **XMLTV (`.xml` / `.xml.gz`)** files ready for Kodi, TiviMate, Threadfin, Jellyfin, or Plex setups.

Unlike a video streaming provider, `iptv-org/epg` hosts **schedule metadata only**—containing zero live channels or pirated video feeds—making it a 100% legitimate companion to the [iptv-org/iptv public broadcast index](https://github.com/iptv-org/iptv).

## How `iptv-org/epg` Generates Custom TV Guides

Per the official [iptv-org/epg GitHub documentation](https://github.com/iptv-org/epg), the workflow avoids forcing users to host giant 500 MB multi-country guide files by letting you scrape only the exact US or international stations you watch (make sure **Node.js 20 or higher** is installed first):

1. **Install the Repository Locally (or in Docker):**
```bash
git clone --depth 1 -b master https://github.com/iptv-org/epg.git
cd epg
npm install
```
2. **Define a Lean `custom.channels.xml` Target File:** Browse the repo's `/sites` list (`SITES.md`) to pick authoritative guide scrapers and assemble a short XML file declaring strictly your watched channels and their matching `xmltv_id`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<channels>
  <channel site="tvguide.com" lang="en" xmltv_id="PBS.us" site_id="1234">PBS</channel>
</channels>
```
3. **Run the Grabber With Useful CLI Flags:** Notice npm requires triple dashes (`---`) before passing CLI options through scripts:
```bash
npm run grab --- --channels=custom.channels.xml --days=3 --maxConnections=3 --output=guide.xml --gzip=true
```
- `--days=3`: Pulls 72 hours of schedules without overloading source websites.
- `--gzip=true`: Generates a compressed **`guide.xml.gz`** (~85% smaller file size) so low-RAM Firesticks and Smart TVs never crash parsing raw XML text.
- `--maxConnections=3`: Keeps request concurrency polite while avoiding IP rate bans.

## Serving Your Generated XMLTV Over Home Network or Cron

Once `guide.xml` or `guide.xml.gz` finishes building, you do not have to manually copy files onto USB drives every week:

- **Instant Local HTTP Testing (`npm run serve`):** Running `npm run serve` exposes your newly compiled schedule locally at `http://localhost:3000/guide.xml` (and across your home Wi-Fi via `http://<your-PC-LAN-IP>:3000/guide.xml`) for Plex, Jellyfin, Threadfin, or TiviMate on the same router.
- **Automated Daily Refresh via Cron / GitHub Actions:** Schedule a single daily cron job (`0 4 * * *`) to rebuild `guide.xml.gz` at 4:00 AM so EPG rows stay fresh automatically without hammering schedule sites every hour.

## Linking `iptv-org/epg` Cleanly Into TiviMate, Plex or Kodi

For any player to match a show description onto the correct live video channel automatically:

1. **Match `tvg-id` Character-for-Character:** Confirm the `tvg-id="..."` tag inside your M3U playlist matches your `xmltv_id="..."` value identically (see exact XML examples in our [XMLTV mapping guide](/blog/how-to-convert-my-iptv-provider-epg-to-xmltv/)).
2. **Attach as Secondary EPG Source (`Source #2`) in TiviMate:** Keep your IPTV provider's built-in Xtream EPG enabled as Primary Source #1, and attach your custom `iptv-org/epg` URL strictly as **Additional EPG Source #2** to backfill any missing niche or local OTA subchannels without disrupting major networks.
3. **Inspect Timezone Offsets:** Confirm generated `<programme start="... +0000">` UTC timestamps align with your TV device's US timezone setting (`EST/CST/PST`), correcting any 1-hour DST slip inside player settings rather than hacking XML output manually.

## Common Grabber Errors & Quick Troubleshooting Fixes

- **Node.js Runtime Errors (`fetch` or `undici` Crashes):** Older Debian/Ubuntu, Raspberry Pi, or Synology NAS Docker hosts still defaulting to Node 16 or Node 18 routinely fail modern dependency imports inside `iptv-org/epg`—always confirm `node -v` returns **Node 20 LTS or newer** before running `npm install`.
- **Rate Limits & Timeout Failures on Large Custom XML Files:** Grabbing 500+ channels simultaneously from one regional broadcast guide website triggers `HTTP 429 Too Many Requests` or Cloudflare blocks. Keep `--maxConnections=2` or `--maxConnections=3`, limit output retention with `--days=3`, and space grabs via automated early-morning cron runs ([public M3U ecosystem safety tips](/blog/iptv-filetype-m3u/)).
- **Broken Static URLs on LG webOS / Samsung Smart TVs:** Remember `http://localhost:3000/guide.xml` only resolves on that exact PC—to point a living-room Smart TV or bedroom Firestick at your local grabber, use your server's static LAN IP (`http://192.168.1.50:3000/guide.xml`) and open port `3000` inside your local router/OS firewall.

Prefer plug-and-play US television with pre-mapped schedules across 17,000+ to 33,000+ channels without maintaining Node.js cron scripts? Test our ready-mapped US EPG firsthand with a [free 24-hour trial](https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial.) or read our complete [EPG TV guide troubleshooting manual](/blog/how-to-use-epg-tv-guide/).
