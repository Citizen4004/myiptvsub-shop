---
title: "What Is Catch-Up TV on IPTV? Full Guide | My IPTV Sub"
h1: "What Is Catch-Up TV on IPTV? How Rolling Replay Works"
description: "Learn how IPTV Catch-Up TV lets you replay missed broadcasts from the past 3 to 7 days inside your EPG without scheduling a DVR or buying hard drives."
primaryKeyword: "catchup iptv"
keywords:
  - "catchup iptv"
  - "iptv catch up tv explained"
  - "replay missed iptv shows"
category: "Apps"
tags:
  - "catch-up"
  - "epg"
  - "tivimate"
datePublished: "2026-10-30"
dateModified: "2026-12-06"
readTime: "5 min read"
ctaLabel: "Test Catch-Up on 24h Free Trial"
ctaHref: "https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial."
ctaNote: "Check supported Catch-Up US channels inside TiviMate, UHF, or Smarters with a 24h trial."
imageAlt: "catchup iptv EPG timeline showing past broadcast replay"
quickSummary: "Catch-Up TV on IPTV is a server-side 3-to-7 day rolling archive built directly into your EPG guide, letting you replay aired programs on supported channels without a USB drive or manual DVR schedule."
whoThisIsFor: "This guide is for TiviMate, UHF, Chillio, and IPTV Smarters Pro users who miss live broadcasts and want instant EPG replay instead of local DVR hardware."
faqs:
  - question: "How far back can IPTV Catch-Up replay past programs?"
    answer: "Catch-Up windows typically store the previous 3 to 7 days of programming on supported news, sports, and US entertainment channels."
  - question: "Does Catch-Up playback use a second simultaneous connection?"
    answer: "No extra connection is used while broadcasts air on the server; your active playback simply counts as the single stream you are currently watching."
---

**Catch-Up TV on IPTV** is a server-side rolling archive—typically spanning **3 to 7 days** on major news, entertainment, and sports channels—that lets you scroll backward inside your EPG TV guide and replay shows you missed without needing a local USB hard drive or remembering to hit "Record."

It delivers the convenience of cloud DVR without consuming extra simultaneous connections while a show airs.

## How Catch-Up TV Works Technically

When your player signs in via Xtream Codes (`player_api.php`), supported channels return `tv_archive=1` and `tv_archive_duration` flags (as documented in standard [TiviMate](https://play.google.com/store/apps/details?id=ar.tvplayer.tv) and Xtream player integrations). Clicking an already-aired show on the EPG timeline sends a timeshift query (`timeshift.php` or HLS rewind segment) asking the server for that exact timestamp window.

## Using Catch-Up Inside Top Apps

- **TiviMate:** Look for the small **circular clock icon** next to a channel name. Hold **Left** on your remote inside the TV Guide to jump backward through past days and press **Select** to play.
- **UHF / Chillio (Apple TV & iOS):** Past EPG programs remain clickable directly inside the schedule timeline; learn more on our [Apple TV setup page](/setup-guide/iptv-apple-tv).
- **IPTV Smarters Pro:** Open the dedicated **Catch Up** tile on the home dashboard to browse archived channels only.

Note that if your device clock or EPG timezone offset is wrong, Catch-Up timestamps will mismatch—fix that quickly in our [EPG TV guide troubleshooting post](/blog/how-to-use-epg-tv-guide). And if you prefer permanent offline recordings, compare [local IPTV DVR options](/blog/iptv-service-with-dvr) or check [ATSC broadcast guide metadata standards](https://www.atsc.org/atsc-documents/a65-program-and-system-information-protocol-for-terrestrial-broadcast-and-cable/).
