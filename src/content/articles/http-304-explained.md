---
title: "What a 304 response actually saves"
slug: "http-304-explained"
category: "tech-explained"
primaryKeyword: "HTTP 304 explained"
description: "A 304 tells a client that a stored representation can be reused after a conditional request."
excerpt: "A 304 tells a client that a stored representation can be reused after a conditional request."
searchIntent: "Practical guide"
tags: ["browsers", "web"]
secondaryKeywords: ["Follow one image request", "Separate transfer from latency"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/http-304-explained.webp"
featuredImageAlt: "A red coiled cable for data transfer"
canonicalURL: "https://blogzibo.space/articles/http-304-explained/"
sources: ["https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/304"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["sessionstorage-vs-localstorage", "srcset-sizes-explained"]
---

## Follow one image request

Imagine a browser has saved a logo and its ETag. When it needs to check freshness it sends the validator back with the request. If the selected version still matches, the server can reply without another copy of the image.

## Separate transfer from latency

The browser may save the bytes of the logo and still wait for a network round trip. That explains why a small transfer figure does not always mean instant display.

## Read the network panel

Compare request and response headers on an ordinary reload. A fresh memory-cache hit can avoid contacting the origin altogether. Disabling caching changes the experiment and may produce a full response.

