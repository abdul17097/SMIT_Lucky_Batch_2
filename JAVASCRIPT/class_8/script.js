// indexOf()

let students_1 = ["waqar", "shoail", "wajid", "kamal"];
let students_2 = ["Zahid", "Mujtaba", "Khan", "pathan"];

// console.log(students.indexOf("wajid"));

// reverse() : reverse array item and give new array

// console.log(students);

// let newStu = students.reverse();

// console.log(newStu);

// includes(): if item exist: true , if not: false

// console.log(students.includes("kamal"));

// cancat() : merged multiple array and return mixture  new array

// console.log(students_2.concat(students_1));
// console.log(students_1.concat(students_2, students_1));

// split() : convert string into an array

let intro = "My,name,|is Abdul";
// let newArray = intro.split(",");
let newArray = intro.split(",|");
// console.log(newArray);

// join(): convert an array into string
let newString = students_1.join("");
console.log(newString);

// splice: (add, replace, delete/remove)
// it makes changes in existing array
// array_name.splice(starting_index, delete_count, item)

let alphabet = ["w", "r", "h", "c", "d", "l"];

// add item
// alphabet.splice(3, 0, "q", "test");

// replace item
alphabet.splice(4, 1, "q", "v");

// remove item
// alphabet.splice(2, 1);

console.log(alphabet);
