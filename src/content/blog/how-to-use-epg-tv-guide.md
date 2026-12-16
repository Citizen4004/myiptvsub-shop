---
title: "How to Use IPTV EPG TV Guide & Fix It | My IPTV Sub"
h1: "What Does EPG Mean on TV? How to Use & Fix Your IPTV TV Guide"
description: "Learn what EPG stands for on TV, how IPTV Smarters and TiviMate load XMLTV schedules, how to use catch-up TV, and how to fix blank guides or wrong times."
primaryKeyword: "how to use epg tv guide"
keywords:
  - "how to use epg tv guide"
  - "iptv smarters epg"
  - "iptv tv guide"
  - "what does epg stand for on tv"
category: "Apps"
tags:
  - "epg"
  - "iptv smarters"
  - "tivimate"
datePublished: "2026-11-11"
dateModified: "2026-12-10"
readTime: "7 min read"
isMirrored: true
featured: false
ctaLabel: "Test Full EPG on 24h Trial"
ctaHref: "https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial."
ctaNote: "Try our built-in US & international Electronic Program Guide on your preferred player app free for 24 hours."
imageAlt: "iptv smarters epg tv guide schedule displayed on smart TV"
quickSummary: "An EPG (Electronic Program Guide) displays your live TV schedule grid inside apps like TiviMate, IPTV Smarters Pro, UHF, and Chillio; Xtream Codes loads `xmltv.php` automatically, while wrong times or blank rows are fixed with Time Shift offsets or a manual EPG refresh."
whoThisIsFor: "This guide is for US subscribers learning how to refresh EPG schedules in Smarters or TiviMate and fix empty rows or DST timezone offsets."
faqs:
  - question: "What does EPG stand for on TV?"
    answer: "EPG stands for Electronic Program Guide—the on-screen interactive schedule grid showing channel numbers, current program titles, start and end times, and upcoming broadcasts."
  - question: "Why does my IPTV Smarters EPG say 'No Information'?"
    answer: "A blank EPG usually means the initial XMLTV sync timed out on a slow Wi-Fi boot, your app cache is stale, or you logged in via M3U without pasting the companion XMLTV URL."
---

**EPG stands for Electronic Program Guide**—the cable-style digital TV schedule grid inside your IPTV app showing what is airing now and over the next several days. When you sign in using **Xtream Codes**, apps like TiviMate and IPTV Smarters Pro load the EPG automatically; if shows look blank or shifted by an hour, a manual EPG refresh or timezone offset fix restores it in under a minute.

Built originally for digital broadcast standards like [ATSC PSIP in the United States](https://www.atsc.org/atsc-documents/a65-program-and-system-information-protocol-for-terrestrial-broadcast-and-cable/) and formalized for internet playlists via the open-source [XMLTV project specification](https://github.com/XMLTV/xmltv), the EPG is what turns a raw channel list into an effortless living-room TV experience.

## How the IPTV TV Guide Loads (Xtream vs. M3U)

- **Xtream Codes API (Automatic):** Entering your Server URL, Username, and Password tells your player where to query `xmltv.php` automatically. You do not need to paste a separate guide link.
- **M3U Playlist (Manual or Tag-Based):** Unless the M3U file header contains an `x-tvg-url` link, you must copy the XMLTV URL from your welcome email into your player's EPG settings. See our [M3U vs. Xtream Codes comparison](/blog/m3u-vs-xtream-codes) for full details.

## Loading & Refreshing EPG in Popular Apps

### IPTV Smarters Pro (`iptv smarters epg`)
1. From the main dashboard, select **Install EPG** (or click the circular **Refresh** icon next to *Live TV*).
2. Wait 30–90 seconds while the app downloads schedule XML for US and international categories.
3. Open **Live TV &rarr; TV Guide** to browse channels in grid view.

### TiviMate & Apple TV (UHF / Chillio)
In **TiviMate**, open *Settings &rarr; EPG &rarr; Update EPG* and enable *Update on app start* so tomorrow's sports games stay fresh. On **Apple TV**, UHF and Chillio pull Xtream guide schedules automatically during playlist setup—check our [Apple TV setup guide](/setup-guide/iptv-apple-tv) for walkthrough steps.

## Fixing Empty Guides, Wrong Times & Missing Channels

1. **Shows Display 1–5 Hours Off (Daylight Saving / UTC Mismatch):** Open *Settings &rarr; EPG &rarr; Time Shift* inside Smarters or TiviMate and adjust the offset (`-5:00` EST, `-6:00` CST, `-8:00` PST, or `+1/-1` hour for Daylight Saving changes).
2. **"No Information" Across All Channels:** Force a manual EPG update over stable Wi-Fi, or clear your player's **Cache** (never Clear Data) under device app settings.
3. **Catch-Up TV Replay:** Channels marked with a small clock/rewind icon let you scroll backward inside the EPG grid to replay shows aired within the past 3 to 7 days without setting a manual DVR recording.

For advanced users who curate custom playlists and map missing `tvg-id` tags manually, see our upcoming XMLTV mapping and [best IPTV player apps](/blog/best-iptv-player-apps) guides—or test a live US guide immediately with a [free 24-hour trial](https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial.).
