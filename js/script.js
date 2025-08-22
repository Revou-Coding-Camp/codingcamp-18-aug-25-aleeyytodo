// Ambil elemen
const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const statusFilter = document.getElementById("status-filter");

// Event: tambah todo
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  // Validasi input
  if (!task) {
    alert("Tugas tidak boleh kosong!");
    return;
  }
  if (!date) {
    alert("Tanggal harus dipilih!");
    return;
  }

  // Buat elemen <li>
  const li = document.createElement("li");
  li.classList.add("todo-item", "pending");

  li.innerHTML = `
    <span class="task">${task}</span>
    <span class="date">${date}</span>
    <div class="actions">
      <button class="done-btn">✓</button>
      <button class="delete-btn">✕</button>
    </div>
  `;

  // Tambahkan ke list
  todoList.appendChild(li);

  // Reset form
  todoInput.value = "";
  dateInput.value = "";

  // Event tombol Done
  const doneBtn = li.querySelector(".done-btn");
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("done");
    li.classList.toggle("pending");
  });

  // Event tombol Delete
  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });
});

// Event: filter status
statusFilter.addEventListener("change", function() {
  const value = this.value;
  const items = document.querySelectorAll(".todo-item");

  items.forEach(item => {
    if (value === "all") {
      item.style.display = "flex";
    } else if (value === "pending") {
      item.style.display = item.classList.contains("pending") ? "flex" : "none";
    } else if (value === "done") {
      item.style.display = item.classList.contains("done") ? "flex" : "none";
    }
  });
});
