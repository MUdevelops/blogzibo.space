---
title: "Why a CSV splits a single address into two fields"
slug: "csv-commas-inside-quotes"
category: "fixes"
primaryKeyword: "CSV commas inside quotes"
description: "A comma inside a quoted address belongs to the value. Splitting a line at every comma breaks that distinction."
excerpt: "A comma inside a quoted address belongs to the value. Splitting a line at every comma breaks that distinction."
searchIntent: "Practical guide"
tags: ["practice", "web"]
secondaryKeywords: ["Make a tiny reproduction", "Check the dialect"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/csv-commas-inside-quotes.webp"
featuredImageAlt: "Purple quotation marks on mint"
canonicalURL: "https://blogzibo.space/articles/csv-commas-inside-quotes/"
sources: ["https://docs.python.org/3/library/csv.html"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["broken-image-network-panel", "chrome-network-waterfall-slow-page"]
---

## Make a tiny reproduction

Use a header with two fields, name and address. The line Ada,"12 Hill Road, York" should become two values. If York lands in a third column, the import is ignoring the quoting convention.

## Check the dialect

Select the actual delimiter and quotation character in the importer. In Python use csv.reader on a file opened with newline set to an empty string. Inspect row lengths before transforming the data.

## Keep the original

Save the repaired output under a new name. Test a row containing a quotation mark and another with a blank final field before replacing any downstream copy.

