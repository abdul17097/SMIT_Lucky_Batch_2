// this keyword
// 'this' refer to an object

// let userDetails = {
//   fname: "waqas",
//   lname: "khan",
//   age: 24,
//   fullname: "waqas khan",
//   displyname: function () {
//     console.log("waqas khan");
//   },
// };
// let userDetails = {
//   fname: "waqas",
//   lname: "khan",
//   age: 24,

//   displyname: function () {
//     return this.fname;
//   },
//   getfullname: function () {
//     console.log(this.fname + " " + this.lname + this.age + this.displyname());
//   },
// };

// // userDetails.age // 24
// userDetails.getfullname();
// userDetails.displyname();

// Date() : object
let today = new Date();
console.log(today);
// console.log(today.getHours());
// console.log(today.getMinutes());
// console.log(today.getSeconds());
// console.log(today.getMilliseconds());
// console.log(today.getDay());
// console.log(today.getFullYear());
// console.log(today.getDate());
// let months = today.getMonth() + 1;
// let day = today.getDate();
// let year = today.getFullYear();
// let hours = today.getHours();
// let mins = today.getMinutes();

// console.log("Full Date: " + months + "/" + day + "/" + year);
// console.log(`Full Date: ${months}/${day}/${year}`);

// console.log(`Time: ${hours}:${mins}`);
// console.log(today.toLocaleString());

let clock = document.getElementById("clock");
function clockFn() {
  let timeDate = new Date();
  let second = timeDate.getSeconds();
  let hours = timeDate.getHours();
  let mins = timeDate.getMinutes();
  clock.innerText = `${hours}:${mins}:${second}`;
  console.log(`${hours}:${mins}:${second}`);
}
setInterval(clockFn, 1000);
