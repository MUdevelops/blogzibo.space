---
title: "Explain a code change in a pull request"
slug: "pull-request-description-example"
category: "careers"
primaryKeyword: "pull request description example"
description: "Start with the behavior a reviewer should observe. Follow it with the smallest reproducible example and a boundary you left alone."
excerpt: "Start with the behavior a reviewer should observe. Follow it with the smallest reproducible example and a boundary you left alone."
searchIntent: "Practical guide"
tags: ["browsers", "research"]
secondaryKeywords: ["Write a before and after", "Offer three checks"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/pull-request-description-example.webp"
featuredImageAlt: "Chrome binoculars on orange"
canonicalURL: "https://blogzibo.space/articles/pull-request-description-example/"
sources: ["https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["data-analyst-portfolio-case-study"]
---

## Write a before and after

For a search fix, describe a query with a trailing space that currently returns nothing. Explain that trimming outer whitespace should return the same results as the clean query. State whether spaces inside a phrase are preserved.

## Offer three checks

Ask the reviewer to try a normal query, a query padded with spaces and a blank query. Give an expected outcome for each. Clearly mark which checks you ran yourself.

## Keep unrelated work separate

If a formatting pass changes the entire file, move it to a separate change. A small behavioral diff makes it easier to see whether the fix introduced another filter.

