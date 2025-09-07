const log = console.log;

const button = document.querySelector("#jsButton");
button.addEventListener("click", () => {
  log("Событие обработано через JS");
});

const div = document.querySelector("#myDiv");
div.addEventListener("click", () => {
  div.style.backgroundColor = "blue";
  div.style.color = "white";
});
div.addEventListener("mouseover", () => {
  log("Элемент нажат");
});

const input = document.querySelector("#textInput");
input.addEventListener("input", (event) => {
  log(event.target.value);
});

const link = document.querySelector("#myLink");
link.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Переход по ссылке отменен");
});

const list = document.querySelector("#list");
list.addEventListener("click", (e) => {
  log(e.target.textContent);
});

const kInput = document.querySelector("#keyboardInput");
kInput.addEventListener("keydown", (event) => {
  log(event.key);
});
