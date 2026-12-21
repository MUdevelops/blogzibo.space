---
title: "Practice Python dictionaries with a tiny reading log"
slug: "python-dictionary-practice-exercise"
category: "learning"
primaryKeyword: "Python dictionary practice exercise"
description: "Count repeated book categories using a dictionary and predict the result before running the loop."
excerpt: "Count repeated book categories using a dictionary and predict the result before running the loop."
searchIntent: "Practical guide"
tags: ["browsers", "learning"]
secondaryKeywords: ["Start with four entries", "Compare your solution"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/python-dictionary-practice-exercise.webp"
featuredImageAlt: "An index card box with violet dividers"
canonicalURL: "https://blogzibo.space/articles/python-dictionary-practice-exercise/"
sources: ["https://docs.python.org/3/tutorial/datastructures.html"]
featured: false
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["mdn-html-beginner-project"]
---

## Start with four entries

Write down history, fiction, history and poetry. Expect history to reach two and the remaining categories to stay at one. A missing category needs a starting value of zero.

## Compare your solution

```python
counts = {}
for item in ["history", "fiction", "history", "poetry"]:
    counts[item] = counts.get(item, 0) + 1
print(counts)
```

## Extend the exercise

Add History with a capital H and a trailing space. Watch a separate entry appear. Normalize with strip and casefold before counting, then decide whether that rule is appropriate for book titles as well as categories.

