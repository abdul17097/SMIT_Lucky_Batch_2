// Normal FN

// function add(a, b) {
//   return a + b;
// }

// console.log(add(2, 4));

// Function Expression
// const add = function (a, b) {
//   return a + b;
// };

// console.log(add(4, 5));

// Arrow Function

// const add = (a, b) => {
//   return a + b;
// };

// console.log(add(58, 2));

// IIFE(Immediately Invoked Function Expression)
// (function () {
//   console.log("hello world");
// })();

// Timer Function
// setTimeout()
// clearTimeout()
// setInterval()
// clearInterval()

// setTimeout()
// syntax
// setTimeout(callback function, time(milisecond))
// let welcome = setTimeout(function () {
//   alert("Welcome to Our Platform");
// }, 5000);

// setTimeout(() => {
//   console.log("Stopped Welcome message");

//   clearTimeout(welcome);
// }, 3000);

// setInterval
const hello = setInterval(function () {
  console.log("Hello");
}, 1000);

setTimeout(function () {
  clearInterval(hello);
}, 10000);
