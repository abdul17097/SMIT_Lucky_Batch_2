// createElement

const heading = document.createElement("h1");
heading.textContent = "Welcome To DOM";

heading.setAttribute("id", "heading");
heading.classList.add("title");

document.body.appendChild(heading);
console.log(heading);

const container = document.querySelector(".container");

const paragraph = document.createElement("p");

paragraph.textContent = "how are You?";

// container.appendChild(paragraph);
// container.append(paragraph, "hello w");

const card = document.getElementById("card");
const image = document.createElement("img");
image.setAttribute("src", "http://localhost:3000");
image.setAttribute("alt", "Headphone");

card.prepend(image);

function btnDeleteCard() {
  card.remove();
}
