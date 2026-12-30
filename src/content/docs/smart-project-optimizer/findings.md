---
title: "Working with Findings"
description: "Read, fix and skip findings."
sidebar:
  order: 5
---

## Finding Row Layout

Every finding row shows:

- **Severity badge**: Critical, High, Medium, Low, or Info — colour coded.
- Category badge.
- Title of the finding.
- **Confidence label**: Confirmed Risk, Likely Risk, Suggestion, or Educational Tip.
- Status badge when Fixed (green) or Skipped (yellow with strikethrough).
- **Fix button**: only shown when an automatic fix is available.
- **Skip button**: dismisses the finding from the score without deleting it.

## Expanding a Finding

Click the arrow to the left of any row to expand the full detail panel:

- Texture preview (80x80 thumbnail) for texture findings.
- Full description of the problem.
- Recommendation explaining how to fix it.
- Asset path with Ping and Select buttons.
- Estimated memory saving and build size saving where applicable.

## Skipping a Finding

Clicking Skip crosses out the finding title with a strikethrough and marks it with the yellow badge. Skipped findings are:

- Excluded from the Health Score calculation.
- Excluded from Estimated Gains totals.
- Still visible in the list so you can review your decisions.

To restore a skipped finding, click Undo on the skipped row. It returns to open status and is included in the score again.

## Toolbar Filters

- **Search field**: filter by finding title or asset path.
- **All / Crit / High / Med**: filter by severity level.
- **Show Resolved**: toggle to show or hide already-fixed items.
- **Fix All (N)**: applies all available auto-fixes in the category in one batch.
