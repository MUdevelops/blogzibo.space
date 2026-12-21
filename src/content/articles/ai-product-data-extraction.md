---
title: "A prompt for turning product descriptions into clean rows"
slug: "ai-product-data-extraction"
category: "ai-tools"
primaryKeyword: "AI product data extraction"
description: "Define each column and show an incomplete example before asking a model to extract product data."
excerpt: "Define each column and show an incomplete example before asking a model to extract product data."
searchIntent: "Practical guide"
tags: ["data", "automation"]
secondaryKeywords: ["Keep quantities separate", "Make blanks meaningful"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/ai-product-data-extraction.webp"
featuredImageAlt: "A barcode scanner reading a product box"
canonicalURL: "https://blogzibo.space/articles/ai-product-data-extraction/"
sources: ["https://ai.google.dev/gemini-api/docs/prompting-strategies"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["ai-meeting-summary-prompt", "ai-automation-test-cases"]
---

## Keep quantities separate

“Two packs of six blue pencils” needs fields for packs, items per pack and color. Ask for 2, 6 and blue. Calculate the total in a spreadsheet so a reviewer can see how 12 was obtained.

## Make blanks meaningful

Supply a second example, “Blue pencil refill”, with both numeric fields marked unknown. Require a source phrase next to each number. Reject an answer that silently assumes one pack.

## Catch accidental duplication

Give every input row a stable identifier. Compare input and output IDs before sorting. A repeated description can represent two distinct stock records, so merging on the name alone can lose information.

