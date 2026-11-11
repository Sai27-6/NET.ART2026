let button = document.querySelector("#seasonButton");
let heading = document.querySelector("#heading");

button.addEventListener("click", function () {
  document.body.classList.toggle("spring");

  if (document.body.classList.contains("spring")) {
    heading.textContent = "Beginning to Bloom";
    button.textContent = "Return to Winter";
  } else {
    heading.textContent = "Waiting for Warmth";
    button.textContent = "Welcome Spring";
  }
});