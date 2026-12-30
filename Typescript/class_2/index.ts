let a: number = 10;

console.log(a);

// Type Annotation & Inferance

let welcome: string = "Welcome to SMIT";
console.log(welcome);

var num = 10;

num = 20;
// num = "lksadjf"

// Array
let students: (string | number | boolean)[] = [
  "hello",
  "world",
  "how",
  "are",
  "you",
  34,
  true,
];

let studentDetails: {
  name: string;
  age: number;
  isAdmin: boolean;
  gender: string;
  marks?: number[];
} = {
  name: "Test",
  age: 24,
  isAdmin: true,
  gender: "male",
};

studentDetails.marks = [255];

// studentDetails.age = "25"

const products: {
  title: string;
  description: string;
  price: number;
  quantity: number;
  inStock: boolean;
  images?: string;
  categories?: {
    category_1: string;
    category_2: string;
  };
}[] = [
  {
    title: "Test",
    description: "test description",
    price: 250,
    quantity: 20,
    inStock: true,
  },
  {
    title: "Test",
    description: "test description",
    price: 250,
    quantity: 20,
    inStock: true,
    images: "asd",
  },
];

function add(a: number, b: number): number {
  let result = a + b;
  return result;
}

add(12, 34);

export {};
