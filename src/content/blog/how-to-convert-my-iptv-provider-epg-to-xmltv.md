---
title: "Convert IPTV EPG to XMLTV & Fix Mapping | My IPTV Sub"
h1: "How to Map and Convert an IPTV Provider EPG to XMLTV Format"
description: "Understand XMLTV format for IPTV TV guides, match channel tvg-id tags to xmltv_id schedules, compress .xml.gz files, and fix missing guide data."
primaryKeyword: "how to convert my iptv provider epg to xmltv"
keywords:
  - "how to convert my iptv provider epg to xmltv"
  - "xmltv tvg-id mapping"
  - "iptv xmltv epg guide"
category: "Apps"
tags:
  - "epg"
  - "xmltv"
  - "playlists"
datePublished: "2026-10-21"
dateModified: "2026-12-06"
readTime: "6 min read"
ctaLabel: "Read Main EPG Guide"
ctaHref: "/blog/how-to-use-epg-tv-guide/"
ctaNote: "Get quick step-by-step instructions for loading built-in EPGs in Smarters and TiviMate."
imageAlt: "how to convert my iptv provider epg to xmltv code structure"
quickSummary: "Most IPTV guides already run on standard XMLTV (`xmltv.php`), so fixing blank 'No Information' TV schedules usually means mapping each M3U channel's `tvg-id` to the exact `<channel id>` inside your XMLTV guide or using gzipped `.xml.gz` files."
whoThisIsFor: "This guide is for custom M3U, TiviMate, Kodi, and Threadfin users fixing missing channel schedules or slow 80+ MB EPG downloads."
faqs:
  - question: "Why do M3U channels show 'No Information' even after loading an XMLTV URL?"
    answer: "If the `tvg-id` string on an M3U `#EXTINF` line is blank or differs from the `<channel id>` declared in the XMLTV file, the player cannot match them until you assign the EPG channel manually or align the IDs."
  - question: "Why use `.xml.gz` instead of a plain `.xml` TV guide URL?"
    answer: "Uncompressed 7-day US XMLTV guides can exceed 80 MB, whereas gzipping into `.xml.gz` shrinks transfer size by roughly 85% across TiviMate, Kodi, and Threadfin."
---

Most IPTV providers already expose schedules directly in **XMLTV** (`xmltv.php`) format—so when a TV guide looks blank, you rarely need file format conversion; instead, you either **add the provider's XMLTV URL** into your player or **match each M3U channel's `tvg-id` attribute character-for-character to the `<channel id="...">` inside your XMLTV document**.

Understanding the XMLTV DTD specification and how playlist attributes link to schedule nodes resolves persistent *"No Information"* rows on custom M3U setups.

## Inside the XMLTV Schema

Maintained by the open-source [XMLTV project](https://github.com/XMLTV/xmltv) and standardized under the [XMLTV DTD structure](http://wiki.xmltv.org/index.php/XMLTVFormat) (serving as the internet playlist counterpart to [ATSC PSIP digital TV metadata](https://www.atsc.org/atsc-documents/a65-program-and-system-information-protocol-for-terrestrial-broadcast-and-cable/)), an XMLTV guide wraps two relational lists inside a root `<tv>` node:

1. **`<channel id="ESPN.us">` Definitions:** Placed at the top of the file, declaring the unique `id`, one or more `<display-name>` strings, and an optional `<icon src="...">` channel logo URL.
2. **`<programme start="..." stop="..." channel="ESPN.us">` Entries:** Lists individual broadcast slots anchored to a declared channel `id`, using strict timestamp formatting (`YYYYMMDDHHMMSS ±HHMM`, defaulting to UTC when no offset appears), `<title>`, `<sub-title>`, `<desc>`, `<category>`, and `<episode-num system="xmltv_ns">`.

```xml
<tv source-info-name="USGuide">
  <channel id="ESPN.us">
    <display-name>ESPN HD</display-name>
  </channel>
  <programme start="20261216200000 -0500" stop="20261216223000 -0500" channel="ESPN.us">
    <title lang="en">NBA Basketball</title>
    <desc lang="en">Live Eastern Conference matchup coverage.</desc>
    <category lang="en">Sports</category>
  </programme>
</tv>
```

## How `tvg-id` Bridges Your M3U Playlist to XMLTV

For players like TiviMate, Kodi PVR Simple Client, Plex/Threadfin, or Emby to display show grids automatically, your M3U `#EXTINF` metadata attribute **`tvg-id`** must match the XMLTV `<channel id="...">` string exactly:

```m3u
#EXTINF:-1 tvg-id="ESPN.us" tvg-name="ESPN HD" group-title="US Sports",ESPN HD
http://server.example:8080/user/pass/12345
```

If the M3U line reads `tvg-id=""` (empty) or `ESPN East`, while the XMLTV declares `id="ESPN.us"`, automatic pairing fails and the guide renders `"No Information"`.

## When Format Conversion or Remapping Is Actually Needed

1. **Fixing Unmatched `tvg-id` Tags:** In **TiviMate**, long-press the blank channel &rarr; **Assign EPG** and search for the station name manually—or clean up dozens of mismatched IDs once using a cloud [M3U playlist editor](/blog/how-to-edit-my-iptv-provider-m3u-playlist/) like M3U4U, IPTVEditor, or Threadfin.
2. **Compressing Oversized `.xml` Feeds (`.xml.gz`):** Uncompressed 7-day multi-country XMLTV schedules routinely exceed 80–150 MB, causing timeouts on low-RAM Firesticks. Compressing with `gzip` (`guide.xml.gz`) shrinks download payload by ~85% and is decoded natively by TiviMate, Kodi, and Threadfin.
3. **Pulling Supplementary Local Channel Guides:** If a niche local subchannel or regional feed lacks schedule data in your provider's `xmltv.php`, generate a lean secondary guide via the open-source [`iptv-org/epg` Node.js grabber](/blog/iptv-org-epg/) using a filtered `custom.channels.xml` target list and attach it as EPG Source #2 in your player.
4. **Fixing Timezone Shifts (UTC vs. EST/PST):** When schedule blocks appear 1 or 5 hours early or late (especially around US Daylight Saving shifts), verify whether the XML timestamps carry explicit `-0500` / `+0000` offsets, or adjust **EPG Time Offset** inside your player settings per our [main EPG troubleshooting guide](/blog/how-to-use-epg-tv-guide/).

## Quick Diagnostic Checklist Before Converting Files

| Symptom | Root Cause | Solution |
|---|---|---|
| **Guide empty on all channels** | Missing XMLTV URL on M3U login or expired app cache | Switch login to Xtream Codes (`xmltv.php` auto-loads) or paste XMLTV URL cleanly |
| **Blank rows on 5–10 US channels only** | Mismatched or missing `tvg-id` attribute | Map individually via TiviMate *Assign EPG* or align in Threadfin/M3U4U |
| **App crashes while updating EPG** | Uncompressed 100 MB+ multi-country XML file | Switch to `.xml.gz` compressed URL and limit EPG retention to 3–7 days |
| **Programs shifted by 1–5 hours** | Missing timezone offset or local DST mismatch | Set *Time Shift* inside player EPG settings rather than editing XML manually |

## Hosting & Auto-Refreshing Custom XMLTV Files

If you use a local mapper or merge two provider XMLTV feeds into one clean `.xml.gz` guide for TiviMate or Plex Threadfin, make sure your player pulls fresh program blocks automatically without blocking your living-room box during prime-time sports:

- **Configure Daily Off-Peak Refresh Windows:** In TiviMate (**Settings &rarr; EPG &rarr; Update interval**), set schedule polling to **every 24 hours** and check *Update on app start* off so changing rooms does not stall Firestick RAM re-parsing a 50 MB guide.
- **Mind HTTP vs. HTTPS Redirects on Static Hosts:** Older LG webOS and Samsung Tizen Smart TV apps occasionally fail TLS SNI handshakes or HTTP 302 redirects when downloading self-hosted GitHub raw XML links—verify your target URL returns `HTTP 200 OK` directly before pasting it onto a smart TV screen.

Want a ready-mapped US and international guide without writing XML scripts? Test live pre-mapped XMLTV schedules on your preferred player using a [24-hour free trial](https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial.).
