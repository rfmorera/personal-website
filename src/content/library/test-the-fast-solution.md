---
title: Test the fast solution with a slow one
topic: Competitive programming
date: "2026-12-13"
category: technical-notes
description: "Use a simple solution as a reference when testing an optimized algorithm."
---

Write the simplest correct solver first. On small inputs, run the slow solver and the faster implementation against the same cases. When their answers differ, shrink the input until you can see what assumption failed.
