const button = document.querySelector("#addbtn");
const list = document.querySelector("#itemlist");

const items = [
  { name: "Pencil", category: "writing-material" },
  { name: "Eraser", category: "color-material" },
  { name: "Pen", category: "writing-material" }
].filter(item => item.category === "writing-material");

button.addEventListener("click", () => {
  const item = items.shift(); 

  if (item) {
    const li = document.createElement("li");
    li.textContent = item.name;
    list.appendChild(li);
  } else {
    alert("Filtered items have been added!");
  }
});