const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoBody = document.getElementById("todo-body");
const filterTodo = document.getElementById("filter-todo");
const clearCompleted = document.getElementById("clear-completed");

// hapus teks "No task found"
function removeEmpty() {
  const empty = document.querySelector(".empty");
  if (empty) empty.remove();
}

// tambah todo
form.addEventListener("submit", function (e) {
  e.preventDefault();
  removeEmpty();

  const tr = document.createElement("tr");
  tr.dataset.date = dateInput.value; // simpan tanggal

  tr.innerHTML = `
    <td>${todoInput.value}</td>
    <td>${dateInput.value}</td>
    <td>
      <input type="checkbox" class="status">
    </td>
    <td>
      <button class="action-btn">Delete</button>
    </td>
  `;

  // status completed
  tr.querySelector(".status").addEventListener("change", function () {
    tr.classList.toggle("completed");
  });

  // delete satu task
  tr.querySelector(".action-btn").addEventListener("click", function () {
    tr.remove();
    checkEmpty();
  });

  todoBody.appendChild(tr);
  form.reset();
});

// cek kalau kosong
function checkEmpty() {
  if (todoBody.children.length === 0) {
    todoBody.innerHTML = `
      <tr>
        <td colspan="4" class="empty">No task found</td>
      </tr>
    `;
  }
}

// FILTER
filterTodo.addEventListener("change", function () {
  const value = filterTodo.value;
  const today = new Date().toISOString().split("T")[0];

  document.querySelectorAll("#todo-body tr").forEach(row => {
    const taskDate = row.dataset.date;

    row.style.display = "table-row";

    if (value === "today" && taskDate !== today) {
      row.style.display = "none";
    }

    if (value === "future" && taskDate <= today) {
      row.style.display = "none";
    }
  });
});

clearCompleted.addEventListener("click", () => {
  const completedTasks = document.querySelectorAll("#todo-body tr.completed");

  if (completedTasks.length === 0) {
    alert("No completed tasks ");
    return;
  }

  completedTasks.forEach(task => task.remove());
  checkEmpty();
});