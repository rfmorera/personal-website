---
title: What counts as a correct order?
topic: LLM engineering
date: "2026-12-12"
category: technical-notes
description: "Why line accuracy and reviewer workload can tell different stories about the same extraction system."
tldr: "Track both corrected lines and orders that require a reviewer. The same line-level accuracy can create very different workloads."
---
An order arrives by email. The attachment says 12 boxes. The last message says “make that 10.” An extractor can read every character perfectly and still ship the wrong quantity.

That example is fictional, but the measurement problem comes up constantly when building systems that turn conversations into structured data.

## Count the interruptions

Suppose a batch has 100 orders with ten lines each. Ten lines need correction. That’s 99% line accuracy.

If all ten errors are in one order, a reviewer opens one order. Spread them across ten orders and the same accuracy produces ten interruptions.

I like to keep both numbers in view. Line edits help locate the failure. Orders touched tell me how often a person has to step in.

## Keep the thread

For the next evaluation, keep the attachment and the follow-up together. Add a second case where the follow-up changes the delivery date but leaves the quantity alone. The pair tests whether the system can tell which field the customer changed.

That small contrast is often more useful than another hundred clean invoices.
