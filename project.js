const arr = [5, 2, 8, 1, 4];

const mappedArr = arr.map(num => num * 3);

const ascending = [...mappedArr].sort((a, b) => a - b);

const descending = [...mappedArr].sort((a, b) => b - a);

console.log("Original array:", arr);
console.log("Mapped array (x3):", mappedArr);
console.log("Ascending order:", ascending);
console.log("Descending order:", descending);