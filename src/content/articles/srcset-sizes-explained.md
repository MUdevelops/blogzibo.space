---
title: "How a browser chooses a responsive image"
slug: "srcset-sizes-explained"
category: "tech-explained"
primaryKeyword: "srcset sizes explained"
description: "Width descriptors describe available files. The sizes attribute tells the browser how much layout space the image is expected to occupy."
excerpt: "Width descriptors describe available files. The sizes attribute tells the browser how much layout space the image is expected to occupy."
searchIntent: "Practical guide"
tags: ["browsers", "web"]
secondaryKeywords: ["Do the rough calculation", "Describe the actual column"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/srcset-sizes-explained.webp"
featuredImageAlt: "Three instant photo frames of different sizes"
canonicalURL: "https://blogzibo.space/articles/srcset-sizes-explained/"
sources: ["https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["sessionstorage-vs-localstorage", "http-304-explained"]
---

## Do the rough calculation

A card occupying 360 CSS pixels on a display with a pixel ratio of two might benefit from a file around 720 pixels wide. Give the browser a choice of sources near that size.

## Describe the actual column

For a card that becomes one third of the screen on desktop, declaring a full viewport slot can lead to needlessly large downloads. Match the sizes conditions to the breakpoints that change the column.

## Inspect the result

Look at the selected image URL in developer tools on a fresh load. Try a narrow and a wide viewport. A browser may keep a larger file it has already downloaded when you shrink the window.

