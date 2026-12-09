const title = document.getElementById("heading");
// const result = document.getElementById("result");

// console.log(title.textContent);
// console.log(title.innerHTML);
// console.log(title.innerText);

// result.innerHTML = title.innerHTML;
// title.setAttribute("class", "test");
// title.setAttribute("id", "heading1");
// console.log(title.getAttribute("id"));
// console.log(title.getAttribute("class"));

// const image = document.getElementById("image");
// image.setAttribute("src", "hello world");

// title.removeAttribute("id");

const para = document.getElementById("para");
// para.setAttribute("class", "test4");

// para.classList.add("test4", "test5");
// para.classList.remove("test2", "test3");
console.log(para.classList.contains("test1"));

const btn = document.getElementById("btn-toggle");

btn.addEventListener("click", () => {
  para.classList.toggle("test1");
});
