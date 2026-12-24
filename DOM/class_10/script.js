// const fruits = document.getElementById("fruits");

// fruits.addEventListener("click", (e) => {
//   console.log(e.target);
//   //   e.target.remove();
//   e.target.style.textDecoration = "line-through";
// });

const productCard = document.getElementById("product-card");

productCard.addEventListener("click", (e) => {
  const title = e.target.getAttribute("title");
  const addToCart = e.target.getAttribute("id");

  if (title === "Details") {
    console.log("Detals");
  } else if (title === "Favorite") {
    console.log("added to Favorite");
  } else if (addToCart === "add-to-cart") {
    console.log("Add to card");
  }
});
