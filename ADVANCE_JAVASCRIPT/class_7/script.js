// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then((response) => {
//     return response.json();
//   })
//   .then((data) => console.log(data));

// const getPost = () => {
//   fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((response) => {
//       return response.json();
//     })
//     .then((data) => console.log(data));
// };

// getPost();

// function getPost() {
//   fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((response) => {
//       return response.json();
//     })
//     .then((data) => console.log(data));
// }

// getPost();

// async & await

// const getPost = async () => {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicod.com/posts");
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// };

// getPost();

async function getPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

getPost();
