#!/usr/bin/python3
"""Parse user ages and compute the mean age."""


def parse_and_average_ages(raw_ages):
    total = 0
    count = 0
    for entry in raw_ages:
        try:
            age = int(entry)
        except ValueError:
            continue
        if age >= 0:
            total += age
            count += 1
    if count == 0:
        return 0
    return total / count


if __name__ == "__main__":
    data = ["21", "25", "unknown", "30", "19"]
    mean_age = parse_and_average_ages(data)
    print(f"Mean age: {mean_age:.1f}")
