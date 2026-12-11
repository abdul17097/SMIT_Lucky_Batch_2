// const input = document.getElementById("username");
// const addBtn = document.getElementById("add-btn");
// const countBtn = document.getElementById("count-btn");
// const result = document.getElementById("result");

// let store;

// input.addEventListener("input", () => {
//   store = input.value;
// });

// addBtn.addEventListener("click", () => {
//   result.textContent = store;
// });

// countBtn.addEventListener("click", () => {
//   let result_array = store.split(" ");
//   result.textContent = result_array.length;
// });

// const selected = document.getElementById("selected");
// const course = document.getElementById("course");
// course.addEventListener("change", () => {
//   if (course.value == "") {
//     alert("Please Select Correct option");
//   } else {
//     selected.textContent = `Selected Course : ${course.value}`;
//   }
// });

// Submit Event
const form = document.getElementById("login");
const name = document.getElementById("name");
const email = document.getElementById("email");
const userResult = document.getElementById("user-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  userResult.textContent = `
    Name: ${name.value} ,
    Email: ${email.value}
  `;
});
