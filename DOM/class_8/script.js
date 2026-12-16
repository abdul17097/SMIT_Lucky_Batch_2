// const heading = document.getElementById("title");
// const card = document.getElementById("card");
// console.log(heading.parentElement);
// console.log(card.children[2]);
// console.log(card.firstElementChild);
// console.log(card.lastElementChild);

// console.log(heading.nextElementSibling);
// console.log(card.children[1].previousElementSibling);

// closest
const button = document.querySelector(".buy-btn");
const price = document.getElementById("price");

// const card = button.closest(".product-card");
// console.log(card);

// const card = price.closest(".product-card");
// console.log(card);

const card = price.closest(".container");
console.log(card);
