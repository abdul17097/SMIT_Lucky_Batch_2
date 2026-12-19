// // Array Destructuring
// // Default Value

// const [name = "Guest", role = "user"] = ["Hamid", "Admin"];

// console.log(name);
// console.log(role);

// Object Destructuring

// const { name, email, role, xyz } = {
//   name: "Waqas",
//   email: "waqas@gmail.com",
//   role: "Developer",
//   xyz: "sadf",
// };

// const {
//   name: nama,
//   email: kamal,
//   role: qirdar,
//   asdf = "hello",
// } = {
//   name: "Ahmad",
//   email: "ahmad@gmail.com",
//   role: "Developer",
// };

// console.log(name, email, role, xyz);
// console.log(nama, kamal, qirdar, asdf);

// const {
//   name,
//   address: {
//     city,
//     country,
//     location: { street, village },
//   },
// } = {
//   name: "Sara",
//   address: {
//     city: "Peshawar",
//     country: "Pakistan",
//     location: {
//       street: 2342,
//       village: "wanda jugi",
//     },
//   },
// };

// console.log(name);
// console.log(city);
// console.log(country);
// console.log(street);
// console.log(village);

// const { name, email, role } = {
//   name: "Ahmed",
//   email: "ahmed@example.com",
//   role: "Developer",
// };
// const {
//   name: name2,
//   email: email2,
//   role: role2,
// } = {
//   name: "Ahmed",
//   email: "ahmed@example.com",
//   role: "Developer",
// };
// const {
//   name: name3,
//   email: email4,
//   role: role5,
// } = {
//   name: "Ahmed",
//   email: "ahmed@example.com",
//   role: "Developer",
// };

// const users = [
//   {
//     name: "Ahmed",
//     email: "ahmed@example.com",
//     role: "Developer",
//   },
//   {
//     name: "Ahmed",
//     email: "ahmed@example.com",
//     role: "Developer",
//   },
//   {
//     name: "Ahmed",
//     email: "ahmed@example.com",
//     role: "Developer",
//   },
// ];

// for (let user of users) {
//   console.log(user.name);
// }

// Spread Operator
// const class1 = ["stu1", "stu2", "stu3"];
// const class3 = ["stu8", "stu9", "stu0"];

// // const class2 = [...class1, "stu4", "stu5"];
// const class2 = [...class1, "stu4", "stu5", ...class3];

// // console.log(class2.length);

// const class4 = [...class1];
// // console.log(class1);
// // console.log(class4);

// class4[2] = "stu10";

// console.log(class1);
// console.log(class4);

// const obj1 = {
//   name: "Waqas",
//   email: "waqas@gmail.com",
//   role: "Developer",
//   xyz: "sadf",
// };
// const obj2 = {
//   name: "Waqas",
//   email: "waqas@gmail.com",
//   role: "Developer",
//   xyz: "sadf",
//   hello: "asdf",
// };

// const obj3 = { ...obj1, ...obj2 };

// console.log(obj3);

// const obj2 = { ...obj1 };
// obj2.name = "hell";
// console.log(obj1);
// console.log(obj2);

// Rest Parameter

// function addition(a, b, c, d, e) {
//   console.log(a + b + c + d + e);
// }
// addition(2, 4, 5, 7, 8);

// function addition(...xyz) {
//   let total = 0;
//   for (let i of xyz) {
//     total += i;
//   }
//   console.log(total);
// }
// addition(2, 4, 5, 7, 8, 4, 6, 8, 3, 6, 8, 5, 3, 5, 7, 8, 65, 34, 65);

// const [name, ...rest] = ["Hamid", "Admin", "xyz", "test", "wer"];

// console.log(name);
// console.log(rest);
