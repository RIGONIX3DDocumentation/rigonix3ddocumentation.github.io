---
title: "Reports and Benchmarking"
description: "Snapshots before and after, and reports to share."
sidebar:
  order: 8
---

![Reports tab — snapshot history table with score comparison and export buttons](../../../assets/docs/smart-project-optimizer/12.png)

## Saving Snapshots

A benchmark snapshot saves the current scan state — overall score, issue count, fixed count, and estimated gains — with a label and optional notes.

Best practice: save a snapshot labelled Before optimization before making any changes, and a second snapshot labelled After optimization once fixes are applied. The history table shows both side by side with colour-coded score deltas.

## Export Formats

| Format | Output Location | Best Use |
| --- | --- | --- |
| .md  Markdown | Assets/_SPO_Reports/ | Team documentation, Notion/Confluence pages, README updates. |
| .csv  Spreadsheet | Assets/_SPO_Reports/ | Issue tracking in spreadsheets or project management tools. |
| .html  Web report | Assets/_SPO_Reports/ | Client handoffs, QA reviews, browser-readable standalone reports. |
