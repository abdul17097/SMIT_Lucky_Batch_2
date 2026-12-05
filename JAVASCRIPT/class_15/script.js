// Math Object

// console.log(Math.sqrt(25));
// console.log(Math.pow(25, 3));
// console.log(Math.PI);
// console.log(Math.round(5.5)); // 6
// console.log(Math.round(5.4)); // 5
// console.log(Math.ceil(4.1)); // 5
// console.log(Math.floor(4.9)); // 4
// console.log(Math.trunc(-4.9));
// console.log(Math.abs(-3.5));

// console.log(Math.min(3, 5, 6, 7, 8, 1, 45));
// console.log(Math.max(3, 5, 6, 7, 8, 1, 45, 3, 23, 12));
// console.log(Math.random());
// console.log(Math.random() * 10 + 1);
// Math.floor(Math.random() * (max - min + 1)) + min;

// function getRandom(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// console.log(getRandom(1, 10));

// String Method

let intro = "I am from Peshawar";

console.log(intro.length);
console.log(intro.includes("am")); // true
console.log(intro.indexOf("from"));
console.log(intro.at(-1));
console.log(" hello ".trim());
console.log(" hello".trimStart());
console.log(" hello ".trimEnd());
console.log(intro.slice(3, 10));

console.log("heLlO".toLowerCase());
console.log("heLlO".toUpperCase());

console.log(intro.replace("Peshawar", "Lucky"));

// console.log("34544596".padStart("+92"));

console.log(intro.repeat(5));
