# Bug Descriptions

## Bug 1 – bug1.py
**Intended Behavior**: Calculate and print the arithmetic average of a list of numeric scores.
**Issue Type**: Syntax error.
**Notes**: Missing colon (`:`) at the end of the `def calculate_average(numbers)` function definition line, causing a `SyntaxError` before execution.

## Bug 2 – bug2.js
**Intended Behavior**: Return the last `n` elements of an array in their original order.
**Issue Type**: Off-by-one error.
**Notes**: The loop starts at `items.length - n + 1` instead of `items.length - n`, dropping the first element of the expected slice (fails even when `n == items.length`).

## Bug 3 – bug3.py
**Intended Behavior**: Convert a list of string age entries to integers, ignore invalid entries, and return the mean of valid non-negative ages.
**Issue Type**: Runtime exception.
**Notes**: Calling `int("unknown")` raises an unhandled `ValueError`. Additionally, if no valid ages exist, `total / count` raises a `ZeroDivisionError`.

## Bug 4 – bug4.c
**Intended Behavior**: Determine whether an integer falls inside the inclusive range `[min, max]`.
**Issue Type**: Logical error.
**Notes**: Uses logical OR (`||`) instead of logical AND (`&&`), so any number that is either `>= min` or `<= max` evaluates to true (e.g., `150` is falsely reported as inside `[0, 100]`).

## Bug 5 – bug5.js
**Intended Behavior**: Sort an array of numbers in ascending numerical order and return the median value.
**Issue Type**: Misuse of data types or libraries.
**Notes**: `Array.prototype.sort()` sorts elements lexicographically as strings by default without a comparator function, ordering `[10, 2, 30, 5, 100]` as `[10, 100, 2, 30, 5]` and returning the wrong median (`2` instead of `10`).
