// Target Element By ID

//   const title = document.getElementById("heading");
//   title.style.color = "red";
//   title.style.fontSize = "40px";

//   title.style.display = "none";
//   console.log(title.textContent);

// Target Element By ClassName

// const paragraph = document.getElementsByClassName("para");
// console.log(paragraph[0].textContent);
// console.log(paragraph[1].textContent);

// for (let item of paragraph) {
//   console.log(item.textContent);
//   item.style.color = "red";
//   item.style.fontSize = "45px";
// }

// Target Element By TagName

// const divisionTag = document.getElementsByTagName("div");

// console.log(divisionTag[1].textContent);

// Select Elment using querySelector()

// const paragraph = document.querySelector(".para");

// console.log(paragraph.textContent);

// Select Elment using querySelectorAll()

const paragraph = document.querySelectorAll(".para");

console.log(paragraph.length);
console.log(paragraph[0].textContent);
