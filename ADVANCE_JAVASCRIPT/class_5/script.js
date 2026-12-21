// Pure Functions

function calculateTotal(price, quantity) {
  return price * quantity;
}

// console.log(calculateTotal(200, 4));
// console.log(calculateTotal(200, 4));
// console.log(calculateTotal(200, 4));

// let balance = 1000;
// function withdraw(amount) {
//   balance = balance - amount;
//   return balance;
// }

// console.log(withdraw(200));
// console.log(withdraw(200));

// function calculateBalance(balance, amount) {
//   return balance - amount;
// }

// console.log(calculateBalance(250, 50));
// console.log(calculateBalance(250, 50));
// console.log(calculateBalance(250, 50));
// console.log(calculateBalance(250, 50));

// function calculateInvoice(items) {
//   let result = items.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0,
//   );
//   return result;
// }

// const items = [
//   { price: 100, quantity: 2 },
//   { price: 250, quantity: 1 },
//   { price: 50, quantity: 3 },
// ];

// console.log(calculateInvoice(items));
// Local & Lexical Scope

function showMessage() {
  const message = "Hello JavaScript";
  console.log(message);
}

// showMessage();
// console.log(message);

const appName = "ShopApp";

function showApp() {
  const version = "1.0";

  function display() {
    console.log(appName);
    console.log(version);
  }

  display();
}

showApp();
