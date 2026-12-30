cat << 'ENDFILE' > fix_validation.md
# Fix Validation

## Bug 1 – bug1_fixed.py
- Command Run: `python3 bug1_fixed.py`
- Input: `[85, 90, 78, 92, 88]`
- Expected Output: `Average score: 86.60`
- Actual Output: `Average score: 86.60` ✅
- Status: Passed (real execution verified)
- Notes: Originally `bug1.py` was missing a colon (`:`) on `def calculate_average(numbers)`. Added the colon in `bug1_fixed.py`.

## Bug 2 – bug2_fixed.js
- Command Run: `node bug2_fixed.js`
- Input: `["apple", "banana", "cherry", "date", "elderberry"]`, `n = 3` and `n = 5`
- Expected Output: `Last 3: [ 'cherry', 'date', 'elderberry' ]` and `Last 5: [ 'apple', 'banana', 'cherry', 'date', 'elderberry' ]`
- Actual Output: `Last 3: [ 'cherry', 'date', 'elderberry' ]` and `Last 5: [ 'apple', 'banana', 'cherry', 'date', 'elderberry' ]` ✅
- Status: Passed (real execution verified)
- Notes: Fixed the off-by-one loop start from `items.length - n + 1` to `Math.max(0, items.length - n)`.

## Bug 3 – bug3_fixed.py
- Command Run: `python3 bug3_fixed.py`
- Input: `["21", "25", "unknown", "30", "19"]`
- Expected Output: `Mean age: 23.8`
- Actual Output: `Mean age: 23.8` ✅
- Status: Passed (real execution verified)
- Notes: Wrapped `int(entry)` in `try / except ValueError:` to skip invalid entries and added a `count == 0` guard to avoid `ZeroDivisionError`.

## Bug 4 – bug4_fixed.c
- Command Run: `gcc bug4_fixed.c -o bug4_fixed && ./bug4_fixed`
- Input: `test_val = 150`, range `[0, 100]`
- Expected Output: `150 is outside [0, 100]`
- Actual Output: `150 is outside [0, 100]` ✅
- Status: Passed (real execution verified)
- Notes: Replaced logical OR (`||`) with logical AND (`&&`) in `is_in_range`.

## Bug 5 – bug5_fixed.js
- Command Run: `node bug5_fixed.js`
- Input: `[10, 2, 30, 5, 100]`
- Expected Output: `Median: 10`
- Actual Output: `Median: 10` ✅
- Status: Passed (real execution verified)
- Notes: Used `[...numbers].sort((a, b) => a - b)` for numeric ascending sort without mutating the original array.
ENDFILE
