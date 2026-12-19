---
title: "3 Types of IPTV: Live TV, VOD & Catch-Up | My IPTV Sub"
h1: "The 3 Main Types of IPTV: Live TV, VOD, and Catch-Up"
description: "Understand the three core types of IPTV—Live Television, Video on Demand (VOD), and Time-Shifted Catch-Up TV—and how each works inside your player."
primaryKeyword: "types of iptv"
keywords:
  - "types of iptv"
  - "live iptv vs vod"
  - "time shifted iptv"
category: "Basics"
tags:
  - "iptv basics"
  - "vod"
  - "catch-up"
datePublished: "2026-10-16"
dateModified: "2026-12-02"
readTime: "5 min read"
ctaLabel: "Explore All 3 Modes in USD Plans"
ctaHref: "/pricing/"
ctaNote: "Every My IPTV Sub plan includes Live TV, 100,000+ (Standard) to 120,000+ (Premium) VOD titles, and catch-up support on supported networks."
imageAlt: "types of iptv displaying Live TV, Movies, and Series on a smart TV"
quickSummary: "IPTV splits into three delivery modes: real-time Live TV broadcasts (2–5 second buffer), file-based Video on Demand movies and series (30–60 second buffer), and rolling 3-to-7 day Time-Shifted Catch-Up TV replayed straight from your EPG."
whoThisIsFor: "This foundational explainer is for cord-cutters learning why live sports need tighter home Wi-Fi speeds than paused VOD movies or server Catch-Up."
faqs:
  - question: "Why does Video on Demand rarely buffer when live TV channels stutter?"
    answer: "VOD players pre-buffer 30 to 60 seconds ahead from file storage over HTTPS, whereas live broadcasts keep a tight 2–5 second buffer near real time."
  - question: "Do I need a local hard drive for Time-Shifted Catch-Up TV?"
    answer: "No. Server-side Catch-Up keeps a 3-to-7 day rolling archive inside your EPG timeline automatically with no USB storage required."
---

IPTV falls into **three core functional categories**—**Live Television**, **Video on Demand (VOD)**, and **Time-Shifted / Catch-Up TV**—plus an important architectural split on the network layer between **closed-network IP Multicast** and **open-internet Unicast**.

Understanding how each type behaves under the hood explains why a 4K VOD movie streams cleanly on average hotel Wi-Fi while live NFL sports punish congested home wireless routers immediately.

## The 3 Core Functional IPTV Categories Side by Side

| IPTV Type | Playback Source & Timing | Typical Player Buffer | Main Viewer Use Case |
|---|---|---|---|
| **Live IPTV** | Real-time broadcast segments (`HLS` / `MPEG-TS`) | Tight (`2–5 seconds`) | Local CBS/NBC/ABC/FOX news, live NFL/NBA/UFC sports, linear cable nets |
| **Video on Demand (VOD)** | Pre-encoded cinema `.mp4` / `.mkv` files | Deep (`30–60+ seconds` lookahead) | On-demand movies, TV series seasons, pause/scrub/subtitle control |
| **Time-Shifted / Catch-Up TV** | Provider's rolling **3–7 day SSD archive** | Dynamic seek via EPG timestamps | Replaying missed evening shows or international time-zone sports |

## 1. Live IPTV (Unicast OTT vs. Telecom Multicast)

Live IPTV broadcasts real-time networks (`ABC`, `CBS`, `ESPN`, `CNN`) over IP packets as programs unfold:

- **Closed-Network IP Multicast (Telcos, Hotels & Campuses):** Managed networks—such as hospitality properties, hospitals, or government buildings—send *one single shared stream per channel* across local Ethernet switches governed by [IETF IGMPv3 standards](https://datatracker.ietf.org/doc/html/rfc3376). switches copy video packets solely to rooms tuned in, saving enormous campus WAN capacity ([enterprise multicast guide](/blog/iptv-business-solution/)).
- **Open-Internet Unicast (`HLS` & `MPEG-TS`):** Consumer home IPTV services cannot push multicast across the public internet; instead, edge CDN servers open an independent **unicast HTTP stream** straight to your Firestick or Apple TV ([examples of US IPTV platforms](/blog/examples-of-iptv/)). Because live feeds cap buffering at 2–5 seconds so touchdowns stay reasonably current, even brief 2.4 GHz Wi-Fi interference causes spinning circles ([how to fix buffering](/blog/how-to-fix-iptv-buffering/)).

## 2. Video on Demand (VOD)

VOD gives IPTV subscribers Netflix-style self-paced catalogs inside their exact same player app—for instance, **100,000+ movies and TV episodes on Standard** or **120,000+ (including 4K HDR) on Premium** ([compare tiers](/pricing/)). Movies sit pre-compressed on high-IOPS NVMe storage over HTTPS via [HLS](https://datatracker.ietf.org/doc/html/rfc8216) or [MPEG-DASH](https://dashif.org/guidelines/). Because players pull 30–60 seconds of upcoming video chunks immediately when you tap Play, VOD shrugs off minor hotel or home wireless hiccups effortlessly—and lets you pick alternate audio tracks or switch to VLC when cinema `.mkv` files carry TrueHD/DTS surround tracks ([complete VOD audio & subtitle guide](/blog/iptv-video-on-demand/)).

## 3. Time-Shifted Media, Start-Over & Catch-Up TV

Traditional television forced households either to rearrange dinner around 8:00 PM broadcasts or buy local hard-drive DVR boxes. **Time-shifted IPTV** bridges live TV and VOD seamlessly:

- **Rolling Server Catch-Up (`3–7 Days`):** Origin servers cache live broadcasts continuously for major news, sports, and prime-time channels. Simply scroll backward inside your [EPG TV guide](/blog/how-to-use-epg-tv-guide/) to replay Tuesday's late-night broadcast or morning Premier League kickoff ([Catch-Up walkthrough](/blog/catchup-iptv/)).
- **Start-Over TV:** Tune into a live broadcast 25 minutes late and tap *Play from Beginning* cleanly without programming timers ahead of time.
- **Personal Cloud / Local USB DVR:** When a niche channel omits Catch-Up, players like TiviMate and Sparkle TV record live `.ts` feeds onto SMB network folders or exFAT USB drives ([local DVR recording guide](/blog/iptv-service-with-dvr/)).

## 4. What About 24/7 Single-Series Marathon Streams?

Many modern playlists also feature **24/7 Entertainment channels**—server-hosted continuous loops dedicated to classic sitcoms, anime, or movie franchises ([24/7 entertainment players](/blog/live-tv-hd-iptv-player-for-entertainment-24-7/)). Technically they behave like linear Live TV (`no manual episode picking`), merging passive comfort surfing with on-demand nostalgia.

## How Player Protocol Choice (`HLS` vs. `MPEG-TS`) Impacts Every Type

Notice that even within the exact same subscription, selecting **`.ts` (`MPEG-TS`)** versus **`.m3u8` (`HLS`)** changes playback stability across different IPTV modes:
- **Use `MPEG-TS` at home over Ethernet / fiber:** Opens live TV feeds roughly 1–2 seconds quicker when surfing between US local channels in TiviMate or UHF.
- **Switch to `HLS` (`HTTP Live Streaming`) on hotels, 5G hotspots, or Apple AirPlay:** Adaptive HTTP chunks survive temporary cellular signal dips cleanly without resetting your whole stream socket ([M3U vs. Xtream configuration](/blog/m3u-vs-xtream-codes/)).

Test how seamlessly Live TV, 4K VOD, and 7-day Catch-Up work together on your own television via a [free 24-hour trial](https://wa.me/12097559199?text=Hello%20My%20IPTV%20Sub%2C%0AI%20would%20like%20to%20get%20a%20free%20Trial.), or browse all [US and international channel categories](/channels/).
