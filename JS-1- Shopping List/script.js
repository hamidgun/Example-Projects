const shoppingList = document.querySelector(".shopping-list");
const shoppingForm = document.querySelector(".shopping-form");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const clearBtn = document.querySelector(".clear");

document.addEventListener("DOMContentLoaded", function () {
  loadItems();
  updateState();

  shoppingForm.addEventListener("submit", handleFormSubmit);

  for (let button of filterButtons) {
    button.addEventListener("click", handleFilterButtons);
  }

  clearBtn.addEventListener("click", clearAll);
});

function updateState() {
  const isEmpty = shoppingList.querySelectorAll("li").length === 0;
  const alert = document.querySelector(".alert");
  const filterBtns = document.querySelector(".filter-buttons");

  alert.classList.toggle("d-none", !isEmpty);
  filterBtns.classList.toggle("d-none", isEmpty);

  if (isEmpty) {
    clearBtn.classList.add("d-none");
  }
}

function clearAll() {
  shoppingList.innerHTML = "";
  localStorage.clear("shoppingItems");
  updateState();
}

function saveLocal() {
  const listItems = shoppingList.querySelectorAll("li");
  const list = [];

  for (li of listItems) {
    const id = li.getAttribute("item-id");
    const name = li.querySelector(".item-name").textContent;
    const completed = li.hasAttribute("item-completed");

    list.push({ id, name, completed });
  }

  localStorage.setItem("shoppingItems", JSON.stringify(list));
}

function loadItems() {
  const items = JSON.parse(localStorage.getItem("shoppingItems")) || [];

  shoppingList.innerHTML = "";

  for (item of items) {
    const li = createListItem(item);
    shoppingList.appendChild(li);
  }
}

function handleFormSubmit(e) {
  e.preventDefault();

  const input = document.getElementById("item-name");

  if (input.value.trim().length === 0) {
    alert("Please enter an item.");
    return;
  }

  addItem(input); // "addItem has been defined as a function below"
}

function addItem(input) {
  const id = generateId(); // "generateID has been defined as a function below."
  const newItem = createListItem(
    // "createListItem has been defined as a function"
    {
      id,
      name: input.value,
      completed: false,
    }
  );

  // console.log(id);

  shoppingList.appendChild(newItem);
  // shoppingList.prepend(newItem);

  input.value = "";

  updateFilterItems();

  saveLocal();

  updateState();
}

function generateId() {
  return Date.now().toString();
}

function toggleCompleted(e) {
  const li = e.target.parentElement;
  li.toggleAttribute("item-completed", e.target.checked);

  saveLocal();

  updateFilterItems();

  updateState();
}

function createListItem(item) {
  // input

  const input = document.createElement("input");
  input.type = "checkbox";
  input.classList.add("form-check-input");
  input.checked = item.completed;
  input.addEventListener("change", toggleCompleted);

  // div

  const div = document.createElement("div");
  div.classList.add("item-name");
  div.textContent = item.name;
  div.addEventListener("click", openEditMode);
  div.addEventListener("blur", closeEditMode);
  div.addEventListener("keydown", cancelEdit);

  // delete icon

  const deleteIcon = document.createElement("i");
  deleteIcon.className = "fs-3 bi bi-x text-danger delete-icon";
  deleteIcon.addEventListener("click", removeItem);

  // li

  const li = document.createElement("li");
  li.setAttribute("item-id", item.id);
  li.className = "border rounded p-2 mb-1 align-items-center";
  li.toggleAttribute("item-completed", item.completed);

  li.appendChild(input);
  li.appendChild(div);
  li.appendChild(deleteIcon);

  return li;
}

function removeItem(e) {
  const li = e.target.parentElement;
  li.remove();

  saveLocal();

  updateState();
}

function openEditMode(e) {
  const li = e.target.parentElement;
  const div = e.target;

  if (li.hasAttribute("item-completed") === false) {
    div.contentEditable = true;
  }
}

function closeEditMode(e) {
  e.target.contentEditable = false;

  saveLocal();
}

function cancelEdit(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    closeEditMode(e);
  }
}

function handleFilterButtons(e) {
  const filterBtn = e.target;

  for (button of filterButtons) {
    button.classList.add("btn-light");
    button.classList.remove("btn-primary");
  }

  filterBtn.classList.add("btn-primary");
  filterBtn.classList.remove("btn-light");

  filterItems(filterBtn.getAttribute("item-filter"));
}

function filterItems(filterType) {
  const li_items = document.querySelectorAll("li");
  let visibleCount = 0;

  for (li of li_items) {
    li.classList.remove("d-block");
    li.classList.remove("d-none");

    const item_completed = li.hasAttribute("item-completed");

    if (filterType === "completed") {
      // show completed
      li.classList.toggle(item_completed ? "d-flex" : "d-none");
      if (item_completed) visibleCount++;
    } else if (filterType === "incompleted") {
      // show incompleted
      li.classList.toggle(item_completed ? "d-none" : "d-flex");
      if (!item_completed) visibleCount++;
    } else {
      //show all
      li.classList.toggle("d-flex");
      visibleCount++;
    }
  }

  clearBtn.classList.toggle("d-none", visibleCount === 0);
}

function updateFilterItems() {
  const activeFilter = document.querySelector(".btn-primary[item-filter]");

  filterItems(activeFilter.getAttribute("item-filter"));
}

/* <li class="border rounded p-2 mb-1 align-items-center">
        <input type="checkbox" class="form-check-input">
        <div class="item-name">Item</div>
        <i class="fs-3 bi bi-x text-danger delete-icon"></i>
    </li> */
