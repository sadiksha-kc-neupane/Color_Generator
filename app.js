let btn = document.querySelector("#myButton");

btn.addEventListener("click", function () {
  let randomColor = getRandomColor();
  let div = document.querySelector("div");

  let h3 = document.querySelector("h3");
  h3.innerText = randomColor;
  div.innerText = randomColor;
  div.style.backgroundColor = randomColor;

  console.log("Button was clicked");
});

function getRandomColor() {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);
  let color = `rgb(${red}, ${green}, ${blue})`;
  return color;
}
