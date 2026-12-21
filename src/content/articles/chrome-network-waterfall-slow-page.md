---
title: "How to find the slowest part of a page load"
slug: "chrome-network-waterfall-slow-page"
category: "fixes"
primaryKeyword: "Chrome network waterfall slow page"
description: "Sort requests by time and check the waterfall before deciding whether to compress files."
excerpt: "Sort requests by time and check the waterfall before deciding whether to compress files."
searchIntent: "Practical guide"
tags: ["practice", "web"]
secondaryKeywords: ["Record a repeatable load", "Read two different delays"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/chrome-network-waterfall-slow-page.webp"
featuredImageAlt: "An hourglass with lime sand"
canonicalURL: "https://blogzibo.space/articles/chrome-network-waterfall-slow-page/"
sources: ["https://developer.chrome.com/docs/devtools/network/overview/"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["broken-image-network-panel", "csv-commas-inside-quotes"]
---

## Record a repeatable load

Open Network, choose one throttling profile and reload the same address twice. Keep the first and repeat visits separate. Note when the main document completes and when the largest visible image starts.

## Read two different delays

A large image that starts early and downloads slowly suggests a transfer problem. A small image that starts after several scripts finish points toward delayed discovery. Inspect the initiator for that second case.

## Change one thing

Try reducing the first image or exposing the second in the initial HTML. Repeat under the same conditions and check the visible page as well as the request list.

