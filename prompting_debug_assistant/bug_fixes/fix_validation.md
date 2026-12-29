# Fix Validation

## Bug 1 – bug1_fixed.py
**Input**: `[85, 90, 78, 92, 88]`
**Expected Output**: `Average score: 86.60`
**Actual Output**: `Average score: 86.60` ✅
**Notes**: Added the missing colon (`:`) at the end of `def calculate_average(numbers):`. No manual tweaks needed beyond AI suggestion.

## Bug 2 – bug2_fixed.js
**Input**: `["apple", "banana", "cherry", "date", "elderberry"]`, `n = 3` and `n = 5`
**Expected Output**: `["cherry", "date", "elderberry"]` and `["apple", "banana", "cherry", "date", "elderberry"]`
**Actual Output**: `["cherry", "date", "elderberry"]` and `["apple", "banana", "cherry", "date", "elderberry"]` ✅
**Notes**: Changed the loop start from `items.length - n + 1` to `Math.max(0, items.length - n)` as an extra safety tweak in case `n > items.length`.

## Bug 3 – bug3_fixed.py
**Input**: `["21", "25", "unknown", "30", "19"]`
**Expected Output**: `Mean age: 23.8`
**Actual Output**: `Mean age: 23.8` ✅
**Notes**: Wrapped `int(entry)` in a `try / except ValueError:` block to skip invalid entries and added a `count == 0` guard to prevent `ZeroDivisionError`.

## Bug 4 – bug4_fixed.c
**Input**: `test_val = 150`, range `[0, 100]`
**Expected Output**: `150 is outside [0, 100]`
**Actual Output**: `150 is outside [0, 100]` ✅
**Notes**: Replaced logical OR (`||`) with logical AND (`&&`) in the range check condition.

## Bug 5 – bug5_fixed.js
**Input**: `[10, 2, 30, 5, 100]`
**Expected Output**: `Median: 10`
**Actual Output**: `Median: 10` ✅
**Notes**: Copied the array using `[...numbers]` before calling `.sort((a, b) => a - b)` to perform numeric sorting without mutating the original array.
