const registrationForm = document.getElementById("registrationForm");
// const name = document.getElementById("name");
const message = document.getElementById("message");

// registrationForm.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const username = name.value.trim();
//   if (username === "") {
//     message.textContent = "Please fill name field";
//   } else {
//     message.textContent = "Form Submitted";
//     name.value = "";
//   }
// });

// const terms = document.getElementById("terms");

// CheckBox
// registrationForm.addEventListener("submit", (event) => {
//   event.preventDefault();
//   if (!terms.checked) {
//     message.textContent = "Please accept the Terms";
//   } else {
//     message.textContent = "Terms Accepted";
//   }
// });

// Radio
registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const gender = document.querySelector('input[name="gender"]:checked');
  console.log(gender);

  if (!gender) {
    message.textContent = "Please select gender";
  } else {
    message.textContent = `You Selected ${gender.value}`;
  }
});
