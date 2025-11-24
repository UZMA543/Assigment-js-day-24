// ---------------------------
// 1. Template Literals + Expressions
// ---------------------------

// a)
console.log(`5 + 7 = ${5 + 7}`);

// b)
const multiLine = `
This is line 1
This is line 2
This is line 3
`;
console.log(multiLine);

// c)
const firstName = "John";
const lastName = "Doe";
console.log(`Full Name: ${firstName} ${lastName}`);


// ---------------------------
// 2. Arrow Functions & this
// ---------------------------

// a)
const square = n => n * n;
console.log(square(5)); // 25

// b)
const obj = {
  value: 50,
  test: () => console.log(this.value)
};
obj.test(); // undefined

// c)
const obj2 = {
  value: 50,
  test() {
    console.log(this.value);
  }
};
obj2.test(); // 50


// ---------------------------
// 3. Rest, Spread & Copying Objects
// ---------------------------

// a) shallow copy
const product = { name: "Pen", price: 10 };
const copyProduct = { ...product };
console.log(copyProduct);

// b) merge objects
const a = { x: 1 };
const b = { y: 2 };
const mergedObj = { ...a, ...b };
console.log(mergedObj);

// c) maxValue using rest
const maxValue = (...nums) => Math.max(...nums);
console.log(maxValue(10, 2, 30)); // 30


// ---------------------------
// 4. Destructuring & Optional Chaining
// ---------------------------

// a) array destructuring
const arr = [10, 20, 30];
const [a1, b1] = arr;
console.log(a1, b1); // 10 20

// b) object destructuring
const laptop = { brand: "Dell", ram: "8GB" };
const { brand } = laptop;
console.log(brand); // Dell

// c) optional chaining
const info = {};
console.log(info.user?.details?.email); // undefined


// ---------------------------
// 5. Scoping (let/var/const)
// ---------------------------

// a)
for (var i = 0; i < 3; i++) {}
console.log(i); // 3

// b)
for (let j = 0; j < 3; j++) {}
// console.log(j); // Error: j not defined

// c) const
const pi = 3.14; // value cannot be reassigned


// ---------------------------
// 6. Ternary Operator
// ---------------------------

// a)
let kmph = 70;
let speed = kmph > 60 ? "Fast" : "Normal";
console.log(speed); // Fast

// b)
let age = 20;
const category = age >= 18 ? "Adult" : "Minor";
console.log(category); // Adult

// c)
const num = -5;
const checkNum = num > 0 ? "Positive" : num === 0 ? "Zero" : "Negative";
console.log(checkNum); // Negative


// ---------------------------
// 7. Spread, Rest & Arrays
// ---------------------------

// a)
const numsArr = [1,2,3];
const newNums = [...numsArr, 4, 5];
console.log(newNums); // [1,2,3,4,5]

// b)
const aArr = ["x", "y"];
const bArr = ["z"];
const combined = [...aArr, ...bArr];
console.log(combined); // ["x","y","z"]

// c)
const printNames = (...names) => names;
console.log(printNames("A","B","C")); // ["A","B","C"]


// ---------------------------
// 8. Object Destructuring & Shorthand
// ---------------------------

// a)
const user = { id: 101, status: "active" };
const { id, status } = user;
console.log(id, status); // 101 "active"

// b)
const id2 = 101;
const role = "admin";
const user2 = { id2, role };
console.log(user2);

// c)
const name2 = "Alice";
const age2 = 25;
const person = {
  name2,
  age2,
  greet() {
    console.log(`Hello ${name2}`);
  }
};
person.greet();


// ---------------------------
// 9. Template Literals (More Practice)
// ---------------------------
console.log(`Today's date is: ${new Date().toDateString()}`);

const NAME = "Alice";
const SCORE = 90;
console.log(`Hello ${NAME}, your score is ${SCORE}/100`);


// ---------------------------
// 10. Arrow Function Shorthands
// ---------------------------
const add = (a, b) => a + b;
console.log(add(5, 10)); // 15

const isAdult = age => age >= 18;
console.log(isAdult(16)); // false

const double = n => n * 2;
console.log(double(7)); // 14


// ---------------------------
// 11. Spread Operator (Arrays & Objects)
// ---------------------------
const arrClone = [...numsArr];
const newStart = [100, ...numsArr];
console.log(newStart);

const objA = { name: "A", age: 20 };
const updatedObj = { ...objA, age: 25 };
console.log(updatedObj);


// ---------------------------
// 12. Optional Chaining (More Practice)
// ---------------------------
const user3 = {
  name: "Alex",
  address: { city: "Bangalore" }
};
console.log(user3.address?.city); // Bangalore
console.log(user3.job?.title); // undefined

const data = {};
console.log(data.profile?.info?.email); // undefined











