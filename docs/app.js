// app.js - frontend logic (very simple)
const API = "http://localhost:4000/api/employees";

const form = document.getElementById("employee-form");
const idInput = document.getElementById("emp-id");
const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const salaryInput = document.getElementById("salary");
const tableBody = document.querySelector("#emp-table tbody");
const messageDiv = document.getElementById("message");
const cancelBtn = document.getElementById("cancel-btn");

function showMessage(msg, color = "green") {
  messageDiv.textContent = msg;
  messageDiv.style.color = color;
  setTimeout(() => (messageDiv.textContent = ""), 2500);
}

// fetch and show employees
async function loadEmployees() {
  const res = await fetch(API);
  const data = await res.json();
  tableBody.innerHTML = "";
  data.forEach(emp => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.role}</td>
      <td>₹${emp.salary}</td>
      <td class="actions">
        <button class="btn-edit" data-id="${emp.id}">Edit</button>
        <button class="btn-delete" data-id="${emp.id}">Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// handle form submit for create/update
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = idInput.value;
  const payload = {
    name: nameInput.value.trim(),
    role: roleInput.value.trim(),
    salary: Number(salaryInput.value) || 0
  };
  if (!payload.name || !payload.role) {
    showMessage("Please enter name and role", "red");
    return;
  }
  if (id) {
    // update
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      showMessage("Updated successfully");
      form.reset();
      idInput.value = "";
      loadEmployees();
    } else {
      showMessage("Update failed", "red");
    }
  } else {
    // create
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      showMessage("Saved successfully");
      form.reset();
      loadEmployees();
    } else {
      showMessage("Save failed", "red");
    }
  }
});

// click handlers for edit/delete (event delegation)
tableBody.addEventListener("click", async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (e.target.classList.contains("btn-delete")) {
    if (!confirm("Delete this employee?")) return;
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.ok) {
      showMessage("Deleted");
      loadEmployees();
    } else showMessage("Delete failed", "red");
  } else if (e.target.classList.contains("btn-edit")) {
    // load employee data into form
    const res = await fetch(API);
    const data = await res.json();
    const emp = data.find(x => x.id === Number(id));
    if (emp) {
      idInput.value = emp.id;
      nameInput.value = emp.name;
      roleInput.value = emp.role;
      salaryInput.value = emp.salary;
      // scroll to top for mobile
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
});

cancelBtn.addEventListener("click", () => {
  form.reset();
  idInput.value = "";
});

// initial load
loadEmployees();
