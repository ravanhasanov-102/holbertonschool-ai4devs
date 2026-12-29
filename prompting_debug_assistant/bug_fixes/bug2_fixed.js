/**
 * Return the last n elements from an array.
 */
function getLastNItems(items, n) {
    if (!Array.isArray(items) || n <= 0) {
        return [];
    }
    const result = [];
    for (let i = Math.max(0, items.length - n); i < items.length; i++) {
        result.push(items[i]);
    }
    return result;
}

const fruits = ["apple", "banana", "cherry", "date", "elderberry"];
console.log("Last 3:", getLastNItems(fruits, 3));
console.log("Last 5:", getLastNItems(fruits, 5));
