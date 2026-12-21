// Array Methods
// filter()

const products = [
  { id: 2, name: "Mouse", price: 1500, category: "Accessories", inStock: true },

  {
    id: 5,
    name: "Headphones",
    price: 5000,
    category: "Accessories",
    inStock: true,
  },
  {
    id: 6,
    name: "Laptop",
    price: 1000000,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 4,
    name: "Monitor",
    price: 45000,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 3500,
    category: "Accessories",
    inStock: true,
  },

  {
    id: 1,
    name: "Laptop",
    price: 120000,
    category: "Electronics",
    inStock: true,
  },
];

// const filterProducts = products.filter((product) => {
//   return product.inStock === false;
// });

// console.log(filterProducts);

// const filterProductsByCategory = products.filter((product) => {
//   return product.category === "Electronics";
// });

// console.log(filterProductsByCategory);
// const filterProductsByPrice = products.filter((product) => {
//   return product.price > 5000;
// });

// console.log(filterProductsByPrice);

// find()
// const findByLaptop = products.find((product) => {
//   return product.name == "Laptop" && product.price === 120000;
// });

// console.log(findByLaptop);

// some()
// const result = products.some((product) => {
//   return product.price < 400;
// });

// console.log(result);

// every()
// const result = products.every((product) => {
//   return product.inStock === true;
// });

// console.log(result);

// reduce()
// const result = products.reduce((total, product) => {
//   return total + product.price;
// }, 0);

// console.log(result);

// sort
// console.log(products);

// products.sort((a, b) => b.price - a.price);

// console.log(products);
