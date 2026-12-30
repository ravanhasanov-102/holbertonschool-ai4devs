# Structured Bug Reports

## Bug Report – bug1.py
- **File Name**: `bug1.py` (fixed: `bug1_fixed.py`)
- **Summary**: Syntax error prevented the script from running when calculating the average of a list of numbers.
- **Root Cause**: The function definition header `def calculate_average(numbers)` was missing the required trailing colon (`:`).
- **Resolution (AI suggestion + manual edits)**:
  - *AI Suggestion*: Add a colon at the end of the function definition line (`def calculate_average(numbers):`).
  - *Manual Edits*: None required.
- **Before / After**:
  - Before: `def calculate_average(numbers)`
  - After: `def calculate_average(numbers):`
- **Lesson Learned**: Always double-check Python block headers (`def`, `if`, `for`, `while`) for trailing colons before running a script.

## Bug Report – bug2.js
- **File Name**: `bug2.js` (fixed: `bug2_fixed.js`)
- **Summary**: Off-by-one error caused `getLastNItems(items, n)` to omit the first element of the expected slice.
- **Root Cause**: The loop started at `items.length - n + 1` instead of `items.length - n`, shifting the start index one position too far to the right.
- **Resolution (AI suggestion + manual edits)**:
  - *AI Suggestion*: Change the starting index from `items.length - n + 1` to `items.length - n`.
  - *Manual Edits*: Added `Math.max(0, items.length - n)` to safely handle cases where `n` is greater than `items.length`.
- **Before / After**:
  - Before: `for (let i = items.length - n + 1; i < items.length; i++)`
  - After: `for (let i = Math.max(0, items.length - n); i < items.length; i++)`
- **Lesson Learned**: Always test loop boundary conditions and edge cases (such as `n == items.length` and `n > items.length`).

## Bug Report – bug3.py
- **File Name**: `bug3.py` (fixed: `bug3_fixed.py`)
- **Summary**: Unhandled runtime exception crashed the program while parsing string age entries containing non-numeric values.
- **Root Cause**: Calling `int("unknown")` directly raised a `ValueError`. Additionally, dividing by `count` when all entries are invalid would raise a `ZeroDivisionError`.
- **Resolution (AI suggestion + manual edits)**:
  - *AI Suggestion*: Wrap `int(entry)` in a `try / except ValueError:` block to skip invalid entries, and guard against `count == 0` before dividing.
  - *Manual Edits*: None required; both safeguards were applied cleanly.
- **Before / After**:
  - Before: `age = int(entry)` and `return total / count`
  - After: `try: age = int(entry)` / `except ValueError: continue` and `if count == 0: return 0`
- **Lesson Learned**: Never assume external or raw string inputs are clean; validate conversions with exception handling and guard division operations against zero.

## Bug Report – bug4.c
- **File Name**: `bug4.c` (fixed: `bug4_fixed.c`)
- **Summary**: Logical error caused `is_in_range()` to return true for values outside `[min, max]`.
- **Root Cause**: The condition used logical OR (`||`) instead of logical AND (`&&`), so almost every integer satisfied either `value >= min` or `value <= max`.
- **Resolution (AI suggestion + manual edits)**:
  - *AI Suggestion*: Replace `||` with `&&` in the range check condition.
  - *Manual Edits*: None required.
- **Before / After**:
  - Before: `if (value >= min || value <= max)`
  - After: `if (value >= min && value <= max)`
- **Lesson Learned**: Carefully verify boolean operators when expressing inclusive range checks, and test with out-of-range values on both ends.

## Bug Report – bug5.js
- **File Name**: `bug5.js` (fixed: `bug5_fixed.js`)
- **Summary**: `findMedian()` returned the wrong median for an array of numbers (`2` instead of `10`).
- **Root Cause**: Calling `Array.prototype.sort()` without a comparator function sorts elements lexicographically as strings rather than numerically.
- **Resolution (AI suggestion + manual edits)**:
  - *AI Suggestion*: Pass a numeric comparator `(a, b) => a - b` to `.sort()` and copy the array first with `[...numbers]` to avoid mutating the original input.
  - *Manual Edits*: None required.
- **Before / After**:
  - Before: `const sorted = numbers.sort();`
  - After: `const sorted = [...numbers].sort((a, b) => a - b);`
- **Lesson Learned**: Know the default behavior of built-in library methods—especially JavaScript's `.sort()`—and avoid mutating function arguments unintentionally.
