---
title: "Plan a file cleanup without moving anything"
slug: "python-file-inventory"
category: "productivity"
primaryKeyword: "Python file inventory"
description: "Create a read-only inventory first. Group by extension to discover which files actually need attention."
excerpt: "Create a read-only inventory first. Group by extension to discover which files actually need attention."
searchIntent: "Practical guide"
tags: ["creators", "automation", "pick"]
secondaryKeywords: ["Start with one folder", "Try a preview"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/python-file-inventory.webp"
featuredImageAlt: "Yellow folders in a lavender tray"
canonicalURL: "https://blogzibo.space/articles/python-file-inventory/"
sources: ["https://docs.python.org/3/library/pathlib.html"]
featured: true
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["csv-header-validation-python", "decision-meeting-agenda-template"]
---

## Start with one folder

Pick a small project folder and list its immediate files. Exclude directories so a folder named archive.zip cannot inflate the count. Normalize the extension to lowercase for grouping.

## Try a preview

```python
from collections import Counter
from pathlib import Path

counts = Counter(p.suffix.lower() or "no extension"
                 for p in Path(".").iterdir() if p.is_file())
print(counts)
```

## Read the edge cases

A name like report.final.pdf counts as PDF. A file with no suffix lands in a separate group. The script inspects only the current folder and never moves a file. Compare the total with your file manager before expanding the scope.

