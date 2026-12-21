---
title: "Choose between Python glob and rglob"
slug: "pathlib-glob-vs-rglob"
category: "development"
primaryKeyword: "pathlib glob vs rglob"
description: "Use glob with a simple pattern for one directory. Use rglob when nested folders belong in the same search."
excerpt: "Use glob with a simple pattern for one directory. Use rglob when nested folders belong in the same search."
searchIntent: "Practical guide"
tags: ["data", "web"]
secondaryKeywords: ["Build a predictable folder tree", "Print the matches"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/pathlib-glob-vs-rglob.webp"
featuredImageAlt: "Yellow folders on a branching stand"
canonicalURL: "https://blogzibo.space/articles/pathlib-glob-vs-rglob/"
sources: ["https://docs.python.org/3/library/pathlib.html"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["typescript-discriminated-union-loading-state", "html-details-summary-example"]
---

## Build a predictable folder tree

Suppose reports contains one CSV file at its root and another inside January. Searching for *.csv at the top level should return the first. A recursive search can return both.

## Print the matches

```python
from pathlib import Path

root = Path("reports")
for path in sorted(root.rglob("*.csv")):
    if path.is_file():
        print(path.relative_to(root))
```

## Keep outputs separate

A recursive scan can pick up last week’s merged result if you saved it under reports. Write generated files outside the input tree. Sort paths for reproducible output and inspect any unexpectedly large jump in count.

