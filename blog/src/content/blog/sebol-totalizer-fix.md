---
title: "Fixing a totalizer bug in SEBOL shift logic"
date: 2026-06-20
tag: engineering
summary: "A recording gap in a Centum VP totalizer traced back to a shift-boundary condition in SEBOL."
---

## The symptom

A totalizer on one of our Centum VP DCS loops was dropping a small amount of
volume at every shift changeover. Nothing dramatic — a few tenths of a
percent — but consistent enough that operations noticed it on the daily
reconciliation report.

## Where it was hiding

The SEBOL script handling the shift logic reset the running accumulator
*before* the last scan of the outgoing shift had been logged. That one-scan
race window was enough to lose a sliver of the total on every handover.

## The fix

Reordering the reset to run strictly after the final log write closed the
gap. Small change, but it's a good reminder that in shift-based logic, the
boundary condition is almost always where the bug lives — not the steady
state.

## Takeaway

When totals drift by a small, *consistent* amount, look at boundaries first:
shift changes, day rollovers, batch starts. Steady-state logic is usually
fine; it's the edges that get skipped in review.
