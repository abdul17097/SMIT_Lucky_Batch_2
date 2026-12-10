const paragraph = document.getElementById("para");

const button = document.getElementById("btn-welcome");

// button.addEventListener("click", () => {
//   //   paragraph.textContent = "Welcome to SMIT";
//   paragraph.classList.toggle("para");
// });

// function handleClick() {
//   paragraph.classList.toggle("para");
// }

// button.addEventListener("click", handleClick);

const userInput = document.getElementById("username");
const result = document.getElementById("result");

const showOut = document.getElementById("showOut");

let inputData;

userInput.addEventListener("input", () => {
  //   console.log(userInput.value);
  //   result.textContent = userInput.value;
  inputData = userInput.value;
});

showOut.addEventListener("click", () => {
  result.textContent = inputData;
});
