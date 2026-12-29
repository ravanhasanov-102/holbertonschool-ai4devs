# AI Debug Log

## Bug 1 – bug1.py
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Python raised a `SyntaxError: expected ':'` on the line `def calculate_average(numbers)`. Every function definition header in Python must end with a colon (`:`) to begin the indented function body.
**Suggested Fix**: Add a colon at the end of the function definition line: `def calculate_average(numbers):`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. The script runs and prints `Average score: 86.60`.

## Bug 2 – bug2.js
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: The loop starts at `items.length - n + 1`, which is an off-by-one error. Adding `+ 1` shifts the starting index one position too far to the right, skipping the first element of the desired last `n` items (e.g., returning 2 items instead of 3).
**Suggested Fix**: Change the loop initialization from `let i = items.length - n + 1` to `let i = items.length - n`.
**Alternative Fixes Tested**: Using `items.slice(-n)` also works and is more concise, as long as `n > 0` is checked first (already handled by the `if` guard).
**Result**: Fix works as expected. `getLastNItems(fruits, 3)` returns `["cherry", "date", "elderberry"]` and `getLastNItems(fruits, 5)` returns the full array.

## Bug 3 – bug3.py
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Calling `int("unknown")` raises an unhandled `ValueError` at runtime because `"unknown"` cannot be parsed as an integer. In addition, if all entries in `raw_ages` are invalid, `count` stays `0`, causing a `ZeroDivisionError` in `total / count`.
**Suggested Fix**: Wrap `int(entry)` in a `try / except ValueError:` block to skip invalid entries, and check `if count == 0: return 0` before dividing.
**Alternative Fixes Tested**: Pre-checking with `entry.isdigit()` was considered, but it misses valid negative strings (which should be filtered by `age >= 0`) and doesn't handle whitespace cleanly like `int()`.
**Result**: Fix works as expected. The script skips `"unknown"` and prints `Mean age: 23.8`.

## Bug 4 – bug4.c
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: The condition uses the logical OR operator (`||`) instead of logical AND (`&&`). Because almost every integer is either `>= 0` or `<= 100`, the expression evaluates to true for out-of-range values like `150`.
**Suggested Fix**: Change `if (value >= min || value <= max)` to `if (value >= min && value <= max)`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. For `test_val = 150`, it now correctly prints `150 is outside [0, 100]`.

## Bug 5 – bug5.js
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: `Array.prototype.sort()` without a comparator function converts elements to strings and sorts them lexicographically (UTF-16 code unit order). As a result, `[10, 2, 30, 5, 100]` is sorted as `[10, 100, 2, 30, 5]`, producing the wrong median (`2`).
**Suggested Fix**: Pass a numeric comparator function and avoid mutating the original array: `const sorted = [...numbers].sort((a, b) => a - b);`.
**Alternative Fixes Tested**: Calling `numbers.sort((a, b) => a - b)` directly also returns the right median (`10`), but mutates the caller's input array. Using the spread copy `[...numbers]` is safer.
**Result**: Fix works as expected. It correctly sorts the values to `[2, 5, 10, 30, 100]` and prints `Median: 10`.
