//check if JavaScript is working
console.log("JavaScript is working on this page!");

const button = document.querySelector("#changeButton");

function changePage() {
  document.body.style.backgroundColor = "lavender";
}

button.addEventListener("click", changePage);