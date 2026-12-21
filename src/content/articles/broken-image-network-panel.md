---
title: "Find the reason a website image is missing"
slug: "broken-image-network-panel"
category: "fixes"
primaryKeyword: "broken image network panel"
description: "Open the Network panel before reloading and inspect the image request that actually ran."
excerpt: "Open the Network panel before reloading and inspect the image request that actually ran."
searchIntent: "Practical guide"
tags: ["practice", "web"]
secondaryKeywords: ["Find the request", "Distinguish two failures"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/broken-image-network-panel.webp"
featuredImageAlt: "A magnifying glass over a cracked frame"
canonicalURL: "https://blogzibo.space/articles/broken-image-network-panel/"
sources: ["https://developer.chrome.com/docs/devtools/network/overview/"]
featured: true
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["chrome-network-waterfall-slow-page", "csv-commas-inside-quotes"]
---

## Find the request

Filter to images, reload and look for a filename from the broken card. If the image is lazy loaded, scroll the card into view. Open the selected request and read the full address.

## Distinguish two failures

A missing file can return 404. A misleading 200 can return the site’s HTML fallback instead of image bytes. Compare the response type and preview before changing a CSS rule.

## Check the deployed path

Compare capitalization and folder names against the published build. A file named Cover.webp may work locally while a link to cover.webp fails on another host. Reload after publishing the corrected path.

