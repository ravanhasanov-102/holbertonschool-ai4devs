#!/usr/bin/python3
"""Calculate the average of a list of numbers."""


def calculate_average(numbers):
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)


if __name__ == "__main__":
    scores = [85, 90, 78, 92, 88]
    avg = calculate_average(scores)
    print(f"Average score: {avg:.2f}")
