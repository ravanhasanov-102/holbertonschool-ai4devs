# Fix Validation Report

## Bug 1 – `bug1_fixed.py`
**Issue**: Missing colon (`:`) at the end of the `def calculate_average(numbers)` function definition (`SyntaxError`), plus no guard for empty lists (`ZeroDivisionError`).

**Test Case 1**
- **Input**: `[85, 90, 78, 92, 88]`
- **Expected Output**: `Average score: 86.60`
- **Actual Output**: `Average score: 86.60` ✅

**Test Case 2 (Edge Case)**
- **Input**: `[]`
- **Expected Output**: `0.0`
- **Actual Output**: `0.0` ✅

**Manual Tweaks**: Added an `if not numbers: return 0.0` guard to prevent `ZeroDivisionError` on empty inputs.

---

## Bug 2 – `bug2_fixed.js`
**Issue**: Off-by-one loop initialization (`items.length - n + 1` instead of `items.length - n`), which skipped the first element of the slice. Also lacked clamping when `n > items.length`.

**Test Case 1**
- **Input**: `["apple", "banana", "cherry", "date", "elderberry"], n=3`
- **Expected Output**: `["cherry", "date", "elderberry"]`
- **Actual Output**: `["cherry", "date", "elderberry"]` ✅

**Test Case 2**
- **Input**: `["apple", "banana", "cherry", "date", "elderberry"], n=5`
- **Expected Output**: `["apple", "banana", "cherry", "date", "elderberry"]`
- **Actual Output**: `["apple", "banana", "cherry", "date", "elderberry"]` ✅

**Test Case 3 (Edge Case)**
- **Input**: `["apple", "banana"], n=5`
- **Expected Output**: `["apple", "banana"]`
- **Actual Output**: `["apple", "banana"]` ✅

**Manual Tweaks**: Used `Math.max(0, items.length - n)` so requesting more items than the array length does not push `undefined` values.

---

## Bug 3 – `bug3_fixed.py`
**Issue**: `int("unknown")` raised an unhandled `ValueError`. Also risked a `ZeroDivisionError` if all entries were invalid or negative.

**Test Case 1**
- **Input**: `["21", "25", "unknown", "30", "19"]`
- **Expected Output**: `Mean age: 23.8`
- **Actual Output**: `Mean age: 23.8` ✅

**Test Case 2 (Edge Case)**
- **Input**: `["unknown", "-5", "N/A"]`
- **Expected Output**: `0.0`
- **Actual Output**: `0.0` ✅

**Manual Tweaks**: Wrapped `int(entry)` in a `try/except (ValueError, TypeError)` block and added `if count == 0: return 0.0`.

---

## Bug 4 – `bug4_fixed.c`
**Issue**: Logical OR (`||`) was used instead of logical AND (`&&`), causing every integer to satisfy either `value >= min` or `value <= max` when `min <= max`.

**Test Case 1**
- **Input**: `test_val = 150, min = 0, max = 100`
- **Expected Output**: `150 is outside [0, 100]`
- **Actual Output**: `150 is outside [0, 100]` ✅

**Test Case 2 (Boundary)**
- **Input**: `test_val = 0, min = 0, max = 100`
- **Expected Output**: `0 is inside [0, 100]`
- **Actual Output**: `0 is inside [0, 100]` ✅

**Test Case 3 (Boundary)**
- **Input**: `test_val = 100, min = 0, max = 100`
- **Expected Output**: `100 is inside [0, 100]`
- **Actual Output**: `100 is inside [0, 100]` ✅

**Manual Tweaks**: None needed beyond changing `||` to `&&`.

---

## Bug 5 – `bug5_fixed.js`
**Issue**: `Array.prototype.sort()` defaults to lexicographical (string) sorting, placing `100` before `2`. It also mutates the input array in place.

**Test Case 1**
- **Input**: `[10, 2, 30, 5, 100]`
- **Expected Output**: `Median: 10`
- **Actual Output**: `Median: 10` ✅

**Test Case 2 (Even Length)**
- **Input**: `[10, 2, 30, 5]`
- **Expected Output**: `Median: 7.5`
- **Actual Output**: `Median: 7.5` ✅

**Manual Tweaks**: Used `[...numbers].sort((a, b) => a - b)` to perform numeric ascending sort without mutating the caller's array.
