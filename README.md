# csv-column-count-first

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/tasks/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/ienleeom/csv-column-count-first/rank.svg)](https://make.fun/tasks/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/ienleeom/csv-column-count-first/reward.svg)](https://make.fun/tasks/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Counts CSV fields per line with a byte-level scanner: a double quote toggles the in-quotes flag, except that `""` inside quotes is consumed as a pair leaving the flag unchanged; commas separate fields only while the flag is off. Field count is 1 + separating commas, so an empty line counts as 1. The flag resets each line.

## Run

Node 22+:

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Reads the single `.in` file in the input directory and writes the same-named `.out` file with one integer per line.
