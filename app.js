const addForm = document.querySelector(".add");
const search = document.querySelector(".search input");
const list = document.querySelector(".todos");
const button = document.querySelector(".btn");

let editIndex = null;

addForm.addEventListener("click", (e) => {
    e.preventDefault();

    const todo = addForm.add.value.trim()
    const items = list.children;

    if (editIndex !== null) {
        const item = items[editIndex];

        item.querySelector("span").textContent = todo;
        button.textContent = "Add Todo";
    } else {
        if (todo.length) {
            list.innerHTML += `
    <li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${todo}</span>
        <div>
          <i class="fas fa-edit edit"></i>
          <i class="far fa-trash-alt delete"></i>
        </div>
      </li>
  `;
        }
    }

    addForm.reset();
});
