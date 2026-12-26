// localStorage.setItem("theme", "light");
// localStorage.setItem(
//   "userDetails",
//   JSON.stringify({
//     name: "Test",
//     age: 23,
//     address: "Peshawar",
//   }),
// );

// const theme = localStorage.getItem("theme");
// const userDetails = JSON.parse(localStorage.getItem("userDetails"));
// console.log(userDetails.name);

// localStorage.removeItem("theme");
// localStorage.clear();

const btncreate = document.getElementById("createSession");
const btnremove = document.getElementById("removeSession");
btncreate.addEventListener("click", () => {
  sessionStorage.setItem("theme", "dark");
});
btnremove.addEventListener("click", () => {
  sessionStorage.removeItem("theme", "dark");
});
