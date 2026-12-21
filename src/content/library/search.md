---
title: When two searches deserve one page
topic: Search & NLP
date: "2026-12-12"
category: technical-notes
description: "A product-overlap baseline for deciding when marketplace pages serve the same search intent."
tldr: "Start by comparing the products each query returns. Before consolidating pages, check the effect on their combined traffic."
---
Imagine a marketplace with two pages, one for “running shoes” and another for “shoes for running.” The titles look interchangeable. What happens if one page lists sneakers and the other lists spikes for a track?

At Mercado Libre, the first experiment I tried was to look at the products each search returned. That gave us a way to test whether two pages served the same intent before investing in a language model.

## Start with ten products

Take the first ten distinct product IDs from each page. If eight appear on both, their intersection has eight items and their union has twelve. That gives a Jaccard similarity of 8/12, or about 67%.

Now try the same comparison on two unrelated queries with very little inventory. A handful of popular products can dominate both lists. A high score suddenly means very little.

## Check the cost of a merge

I’d review pairs by category and inventory depth, then compare traffic across the whole pair. If the surviving page gains 100 visits and the retired page loses 100, the apparent win disappears.

That’s the useful part of a cheap baseline. By the time you start clustering text, you already have examples of what a bad merge looks like and a way to measure its cost.
