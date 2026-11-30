// loops
// for of: iterate over an array

let marks = [23, 45, 67, 12, 98, 65];

// for (let abc of marks) {
//   console.log(abc + 2);
// }

// let total = 0;

// for (let i of marks) {
//   //   total = total + i;
//   total += i;
// }

// console.log(total);

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    oldPrice: 79.99,
    category: "Electronics",
    brand: "Sony",
    image: "https://example.com/headphones.jpg",
    description: "High-quality wireless headphones with noise cancellation.",
    rating: 4.5,
    reviews: 120,
    stock: 25,
    discount: 25,
    featured: true,
    colors: ["Black", "White", "Blue"],
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 89.99,
    oldPrice: 109.99,
    category: "Electronics",
    brand: "Samsung",
    image: "https://example.com/smartwatch.jpg",
    description: "Smart watch with fitness tracking and heart rate monitoring.",
    rating: 3.7,
    reviews: 85,
    stock: 15,
    discount: 18,
    featured: true,
    colors: ["Black", "Silver"],
    inStock: true,
  },
  {
    id: 3,
    name: "Men's Casual T-Shirt",
    price: 19.99,
    oldPrice: 29.99,
    category: "Clothing",
    brand: "Nike",
    image: "https://example.com/tshirt.jpg",
    description: "Comfortable cotton t-shirt for everyday wear.",
    rating: 2.2,
    reviews: 65,
    stock: 40,
    discount: 33,
    featured: false,
    colors: ["Black", "White", "Red"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 74.99,
    oldPrice: 99.99,
    category: "Footwear",
    brand: "Adidas",
    image: "https://example.com/shoes.jpg",
    description: "Lightweight running shoes with comfortable cushioning.",
    rating: 4.8,
    reviews: 210,
    stock: 0,
    discount: 25,
    featured: true,
    colors: ["Black", "White"],
    sizes: ["40", "41", "42", "43"],
    inStock: false,
  },
  {
    id: 5,
    name: "Leather Backpack",
    price: 49.99,
    oldPrice: 69.99,
    category: "Accessories",
    brand: "Puma",
    image: "https://example.com/backpack.jpg",
    description: "Stylish backpack suitable for school, office, and travel.",
    rating: 4.3,
    reviews: 95,
    stock: 18,
    discount: 29,
    featured: false,
    colors: ["Brown", "Black"],
    inStock: true,
  },
];

let totalPrice = 0;
for (let product of products) {
  //   if (product.rating > 4) {
  //     console.log(product);
  //   }
  totalPrice += product.price;
}

// console.log(totalPrice);

let product_details = {
  id: 1,
  name: "Wireless Headphones",
  price: 59.99,
  oldPrice: 79.99,
  category: "Electronics",
  brand: "Sony",
  image: "https://example.com/headphones.jpg",
  description: "High-quality wireless headphones with noise cancellation.",
  rating: 4.5,
  reviews: 120,
  stock: 25,
  discount: 25,
  featured: true,
  colors: ["Black", "White", "Blue"],
  inStock: true,
};

for (let key in product_details) {
  //   console.log("abc");
  //   console.log(product_details[key]);
  // console.log(key);
  //   console.log(`${key} = ${product_details[key]}`);
  console.log(key + " = " + product_details[key]);
}
