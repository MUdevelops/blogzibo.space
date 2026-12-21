---
title: "Model loading and error states with TypeScript unions"
slug: "typescript-discriminated-union-loading-state"
category: "development"
primaryKeyword: "TypeScript discriminated union loading state"
description: "Give every state a literal tag. A check on the tag then narrows the fields available in that branch."
excerpt: "Give every state a literal tag. A check on the tag then narrows the fields available in that branch."
searchIntent: "Practical guide"
tags: ["data", "web"]
secondaryKeywords: ["Why two flags get awkward", "Try the three states"]
author: "Blogzibo"
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
featuredImage: "/blog-images/typescript-discriminated-union-loading-state.webp"
featuredImageAlt: "Two angle bracket keycaps"
canonicalURL: "https://blogzibo.space/articles/typescript-discriminated-union-loading-state/"
sources: ["https://www.typescriptlang.org/docs/handbook/2/narrowing.html"]
featured: true
draft: false
reviewed: true
contentStatus: "published"
relatedArticles: ["html-details-summary-example", "pathlib-glob-vs-rglob"]
---

## Why two flags get awkward

A pair of booleans for loading and failed allows both to be true. An optional data field adds more combinations. For a view that can show only one state at once, put each valid combination in a separate union member.

## Try the three states

```ts
type State =
  | { kind: "loading" }
  | { kind: "failed", message: string }
  | { kind: "ready", value: number }

function label(s: State) {
  if (s.kind === "loading") return "Loading"
  if (s.kind === "failed") return s.message
  return String(s.value)
}
```

## Check what the model excludes

Try constructing a ready state without a value. The compiler should reject it. If your UI keeps the previous value during refresh, add a refreshing member with that value instead of relying on an optional property everywhere.

