#!/bin/sh
# Prints blind-check disagreements with the full question.
node scripts/blind.mjs grade -l > docs-dev/blind/last.log; cat docs-dev/blind/last.log
grep -oE 'question-bank/[^ ]+' docs-dev/blind/last.log | while IFS='#' read f n; do echo "## $f"; node scripts/show.mjs "$f" "$n" "$n" --key; done
