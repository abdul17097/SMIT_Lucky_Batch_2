// Synchronous
// console.log("Start");

// const start = Date.now(); // save the current time (in ms)
// while (Date.now() - start < 3000) {
//   // keep looping until 3 seconds pass
// }

// console.log("After waiting");
// console.log("End");

// Asynchronous

// console.log("start");
// setTimeout(() => {
//   console.log("Timer Completed");
// }, 3000);
// console.log("end");

// Promises

// const myPromise = new Promise((resolve, reject) => {
//   const success = true;

//   setTimeout(() => {
//     if (success === true) {
//       resolve("Promise Success");
//     } else {
//       reject("Promise Failed");
//     }
//   }, 3000);
// });

// myPromise
//   .then((message) => console.log(message))
//   .catch((error) => console.log(error))
//   .finally(() => console.log("Operation Completed"));

// function getUser() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve({ id: 1, name: "Ali", role: "Developer" });
//     }, 2000);
//   });
// }

// getUser().then((message) => {
//   console.log(message);
// });

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => {
    return response.json();
  })
  .then((data) => console.log(data));
