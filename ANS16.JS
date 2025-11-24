// a)
const isEven = (n) => n % 2 === 0;
console.log(isEven(4)); // true
console.log(isEven(7)); // false

// b)
const marks = 33;
const result = marks >= 35 ? "Pass" : "Fail";
console.log(result);

// c)
const greet = (name) => `Hello, ${name ? name : "Guest"}`;
console.log(greet("Uzma"));
console.log(greet());
