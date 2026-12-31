type STUDENT = {
  readonly name: string;
  age?: number;
  class: string;
};

const student1: STUDENT = {
  name: "Test1",

  class: "9th",
};
const student2: STUDENT = {
  name: "Test2",
  age: 20,
  class: "9th",
};
const student3: STUDENT = {
  name: "Test3",
  age: 19,
  class: "9th",
};

// student1.name = "hello";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Admin extends User {
  role: string;
  permissions: string[];
}

// const admin: Admin = {
//     id: 34,
//     name: "asdf",
//     email: "alsdk@",
//     role: "admin",
//     permissions: ["delete","edit","create", "read"]
// }

// const user: User = {
//     id: 24,
//     name: "asdf",
//     email: "asdf@"
// }

// type User = string;
// // interface User string;

// const user1: User = "Test";

// type User = {
//   id: number;
//   name: string;
//   email: string;
// };

// type Admin = {
//   id: number;
//   role: string;
//   permissions: string[];
// };

// type SuperAdmin = Admin & User;
// type SuperAdmin = {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   permissions: string[];
// };

// const superadmin: SuperAdmin = {
//   id: 34,
//   name: "asdf",
//   email: "alsdk@",
//   role: "admin",
//   permissions: ["delete", "edit", "create", "read"],
// };

// const user: User = {
//   id: 24,
//   name: "asdf",
//   email: "asdf@",
// };
