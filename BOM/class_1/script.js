// console.log(window);

// console.log(window.document);

// window.alert("Hello");
// alert("Hello ad");

// const result = window.confirm("Are Your Ready?");
// console.log(result);

// const result = window.prompt("Enter Your Age", 18);
// console.log(result);

console.log(window.location);
console.log(window.history);
console.log(window.navigator);
console.log(window.innerWidth);

const btnGoogle = document.getElementById("btnGoogle");
const btnReload = document.getElementById("btnReload");
const btnReplace = document.getElementById("btnReplace");

btnGoogle.addEventListener("click", () => {
  location.href = "https://www.google.com";
});
btnReload.addEventListener("click", () => {
  location.reload();
});

btnReplace.addEventListener("click", () => {
  location.replace("https://www.google.com");
});
