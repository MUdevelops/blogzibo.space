---
title: "Why one browser tab remembers you and another forgets"
slug: "sessionstorage-vs-localstorage"
category: "tech-explained"
primaryKeyword: "sessionStorage vs localStorage"
description: "Session storage belongs to a page session. Local storage can persist across sessions for the same origin."
excerpt: "Session storage belongs to a page session. Local storage can persist across sessions for the same origin."
searchIntent: "Practical guide"
tags: ["browsers", "web"]
secondaryKeywords: ["Choose a lifetime", "Try a harmless experiment"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/sessionstorage-vs-localstorage.webp"
featuredImageAlt: "Exploded microchip"
canonicalURL: "https://blogzibo.space/articles/sessionstorage-vs-localstorage/"
sources: ["https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API"]
featured: true
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["http-304-explained", "srcset-sizes-explained"]
---

## Choose a lifetime

A half-written filter in a temporary comparison view belongs to the tab. A light or dark theme is often useful after a restart. Map the user expectation to the storage lifetime before writing code.

## Try a harmless experiment

On a local test page, store a color in each storage area. Reload, then type the same address in a fresh independent tab. Compare the two values. A duplicated tab can start with copied session data, so open it independently.

## Design for missing data

Settings, private browsing and clearing site data can remove or restrict storage. Use sensible defaults when a value is missing and avoid putting private information into either example.

