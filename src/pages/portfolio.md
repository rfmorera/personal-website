---
layout: ../Layout.astro
title: Portfolio
description: Case studies in production LLM extraction at Canals and search optimization at Mercado Libre.
---

Two projects where I used feedback from production systems to decide what to build and how to measure it.

## Canals

**LLM order extraction · 85% lower LLM cost**

**Problem.** Turning an email thread into an order means reconciling the attachment with what the customer says later in the conversation. A quantity can be read correctly from the attachment and still be wrong for the final order.

**My role.** I lead engineering work on order extraction. I used corrections from reviewed orders to identify recurring mistakes and guide prompt revisions. I tracked line-item edits alongside the share of orders that needed an edit. The first metric shows where extraction breaks down. The second measures how often a person has to step in.

**Result.** The prompt optimization work reduced LLM cost by 85%.

[Read more about measuring order accuracy](/writing/orders/)

## Mercado Libre

**Search and NLP · 2.7% measured revenue lift in the evaluated scope**

**Problem.** Multiple marketplace pages can compete for the same search intent. Query wording alone gives an incomplete picture of whether those pages serve the same shoppers.

**My role.** I tested a baseline using overlap in the products returned by each search. It gave us concrete cases to review before I moved on to NLP and clustering to group related queries. I evaluated the rollout by comparing affected and unaffected categories and looking at the impact across the pages involved.

**Result.** The analysis measured a 2.7% revenue lift in the evaluated scope.

[Read more about the first search experiment](/writing/search/)
