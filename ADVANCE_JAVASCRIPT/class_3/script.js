// Array Methods
// forEach()

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 120000,
    category: "Electronics",
    inStock: true,
  },
  { id: 2, name: "Mouse", price: 1500, category: "Accessories", inStock: true },
  {
    id: 3,
    name: "Keyboard",
    price: 3500,
    category: "Accessories",
    inStock: false,
  },
  {
    id: 4,
    name: "Monitor",
    price: 45000,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 5,
    name: "Headphones",
    price: 5000,
    category: "Accessories",
    inStock: true,
  },
];

// products.forEach((product, index) => {
//   console.log(product.name);
//   console.log(index);
// });



const marks = [50, 23, 99, 18];

// const updatedMarks = marks.map((num, index) => {
//   if (num < 90) {
//     return num + 10;
//   } else {
//     return num;
//   }
// });

const updatedMarks = marks.map((num) => num + 10);

console.log(marks);
console.log(updatedMarks);
