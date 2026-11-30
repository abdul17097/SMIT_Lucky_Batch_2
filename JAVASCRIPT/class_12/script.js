// while loop

/*
initilization

while(condition){
    body
    update 
}

*/

// let count = 0;
// while (count < 5) {
//   console.log(count);
//   count++;
// }

// do {
//   console.log("Wecome to Peshawar");

//   count++;
// } while (count < 10);

// let password = "asdf";
// let enteredPassword = prompt("Enter your password");
// let attempts = 1;

// while (password !== enteredPassword && attempts < 5) {
//   enteredPassword = prompt(
//     `your password is incorrect and now you have ${attempts} out of 4 attempts`,
//   );
//   attempts++;
// }

// if (password === enteredPassword) {
//   alert("You have Login Successfully");
// } else {
//   alert("You suspended");
// }

// Function
/*
// Function Definition|Declearation
function function_name(parameters){
    function body

}

// Function call
function_name(argument)

*/

function welcome() {
  console.log("Welcome to SMIT");
}

// welcome();
// welcome();
// welcome();
// welcome();
// welcome();

function addition(a = 4, b) {
  console.log(a + b);
  //   return a + b;
}

// let result = addition(3, 5) + 5;

// console.log(result);

// console.log(addition(2, 3)); // 5

addition(undefined, 13);
