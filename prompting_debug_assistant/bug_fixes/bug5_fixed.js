/**
 * Sort an array of numbers in ascending order and return the median.
 */
function findMedian(numbers) {
    if (!numbers.length) {
        return null;
    }
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);

    if (sorted.length % 2 === 0) {
        return (sorted[mid - 1] + sorted[mid]) / 2;
    }
    return sorted[mid];
}

const values = [10, 2, 30, 5, 100];
console.log("Median:", findMedian(values));
