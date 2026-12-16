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
ctaHref: "/blog/how-to-use-epg-tv-guide"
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

Most IPTV providers already expose schedules directly in **XMLTV** (`xmltv.php`) format—so when a guide looks blank, you rarely need file conversion; instead, you either **add the provider's XMLTV URL** into your player or **match each M3U channel's `tvg-id` attribute to the exact `<channel id="...">` inside your XMLTV file**.

Understanding how XMLTV tags align solves persistent *"No Information"* rows on custom M3U setups.

## Inside the XMLTV Schema

Defined by the open-source [XMLTV project](https://github.com/XMLTV/xmltv) and documented in [ATSC broadcast guide metadata principles](https://www.atsc.org/atsc-documents/a65-program-and-system-information-protocol-for-terrestrial-broadcast-and-cable/), an XMLTV file contains two blocks:
- **`<channel id="NBC.us">`:** Declares the station name and logo URL.
- **`<programme start="20261211200000 -0500" stop="20261211210000 -0500" channel="NBC.us">`:** Lists show title, description, and UTC-offset timestamps.

## When Format Conversion or Remapping Is Needed

1. **Matching `tvg-id` Tags:** If your M3U line lists `tvg-id=""` (empty) or `NBC East`, while your XMLTV file uses `NBC.us`, the player cannot pair them automatically. Use TiviMate's *Assign EPG* menu or an [M3U playlist editor](/blog/how-to-edit-my-iptv-provider-m3u-playlist) to link the IDs.
2. **Compressing Large XML Files (`.xml.gz`):** Uncompressed 7-day US XML files often exceed 80 MB. Gzipping (`guide.xml.gz`) cuts file transfer size by ~85%—supported natively by TiviMate, Kodi, and Threadfin.
3. **Pulling Supplementary Schedules:** For missing regional subchannels, merge schedules from community grabbers covered in our [`iptv-org/epg` walkthrough](/blog/iptv-org-epg).
