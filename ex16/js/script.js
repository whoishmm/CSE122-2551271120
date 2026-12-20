const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const countEl = document.getElementById("todo-count");

function updateCount() {
  const remaining = list.querySelectorAll(".todo-item:not(.done)").length;
  countEl.textContent = "Còn " + remaining + " việc chưa hoàn thành";
}

function createItem(text) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const check = document.createElement("button");
  check.type = "button";
  check.className = "todo-check";
  check.setAttribute("aria-pressed", "false");
  check.setAttribute("aria-label", "Đánh dấu hoàn thành");

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const del = document.createElement("button");
  del.type = "button";
  del.className = "btn-delete";
  del.textContent = "Xoá";

  li.append(check, span, del);
  return li;
}

function toggleDone(item) {
  item.classList.toggle("done");
  const check = item.querySelector(".todo-check");
  check.setAttribute("aria-pressed", item.classList.contains("done") ? "true" : "false");
  updateCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") {
    input.focus();
    return;
  }
  list.appendChild(createItem(text));
  input.value = "";
  input.focus();
  updateCount();
});

list.addEventListener("click", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) {
    return;
  }
  if (event.target.classList.contains("btn-delete")) {
    item.remove();
    updateCount();
    return;
  }
  if (
    event.target.classList.contains("todo-check") ||
    event.target.classList.contains("todo-text")
  ) {
    toggleDone(item);
  }
});

updateCount();
