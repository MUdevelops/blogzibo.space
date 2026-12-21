---
title: "Build an expandable answer with native HTML"
slug: "html-details-summary-example"
category: "development"
primaryKeyword: "HTML details summary example"
description: "Use details for a disclosure and summary for the visible question. The browser handles the toggle without a separate click listener."
excerpt: "Use details for a disclosure and summary for the visible question. The browser handles the toggle without a separate click listener."
searchIntent: "Practical guide"
tags: ["data", "web"]
secondaryKeywords: ["Pick the right content", "Try a keyboard-friendly example"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/html-details-summary-example.webp"
featuredImageAlt: "A browser disclosure button with a downward arrow"
canonicalURL: "https://blogzibo.space/articles/html-details-summary-example/"
sources: ["https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["typescript-discriminated-union-loading-state", "pathlib-glob-vs-rglob"]
---

## Pick the right content

A shipping FAQ can hide a longer explanation behind a short question. Keep essential checkout instructions visible. Readers may never open an answer if the label says only “More”.

## Try a keyboard-friendly example

```html
<details>
  <summary>Can I change my delivery address?</summary>
  <p>Contact the shop before dispatch.</p>
</details>
```

## Test the closed state

Tab to the question and toggle it using the keyboard. Check that focus remains visible in both themes. To start expanded, add the open attribute. Remove it to start closed because the text false still leaves a Boolean attribute present.

