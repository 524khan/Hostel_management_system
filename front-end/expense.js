
let expenses = [
    {
        id: 1,
        type: "Food",
        description: "Monthly food supplies",
        date: "2026-01-05",
        amount: 4500
    },
    {
        id: 2,
        type: "Electricity",
        description: "Monthly electricity bill",
        date: "2026-01-12",
        amount: 2000
    },
    {
        id: 3,
        type: "Maintenance",
        description: "Room maintenance",
        date: "2026-02-01",
        amount: 1500
    }
];

const expenseForm = document.getElementById("expenseForm");
const expenseTableBody = document.getElementById("expenseTableBody");
const searchExpense = document.getElementById("searchExpense");

function displayExpenses(data = expenses) {
    expenseTableBody.innerHTML = "";

    data.forEach(expense => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.id}</td>
            <td>${expense.type}</td>
            <td>${expense.description || "-"}</td>
            <td>${expense.date}</td>
            <td>${Number(expense.amount).toFixed(2)}</td>
            <td>
                <button class="edit-btn" onclick="editExpense(${expense.id})">
                    Edit
                </button>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </td>
        `;

        expenseTableBody.appendChild(row);
    });

    document.getElementById("totalExpenseRecords").textContent = expenses.length;

    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount), 0
    );

    document.getElementById("totalExpenseAmount").textContent = total.toFixed(2);
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("expenseId").value;

    const newExpense = {
        id: id ? Number(id) : getNextExpenseId(),
        type: document.getElementById("expenseType").value,
        amount: Number(document.getElementById("amount").value),
        date: document.getElementById("expenseDate").value,
        description: document.getElementById("description").value.trim()
    };

    if (newExpense.amount <= 0) {
        alert("Amount must be greater than zero.");
        return;
    }

    if (id) {
        const index = expenses.findIndex(item => item.id === Number(id));
        expenses[index] = newExpense;
        alert("Expense updated successfully!");
    } else {
        expenses.push(newExpense);
        alert("Expense added successfully!");
    }

    resetExpenseForm();
    displayExpenses();
});

function getNextExpenseId() {
    return expenses.length
        ? Math.max(...expenses.map(item => item.id)) + 1
        : 1;
}

function editExpense(id) {
    const expense = expenses.find(item => item.id === id);

    if (!expense) return;

    document.getElementById("expenseId").value = expense.id;
    document.getElementById("expenseType").value = expense.type;
    document.getElementById("amount").value = expense.amount;
    document.getElementById("expenseDate").value = expense.date;
    document.getElementById("description").value = expense.description;

    document.getElementById("formTitle").textContent = "Edit Expense";
    document.getElementById("saveExpenseBtn").textContent = "Update Expense";
    document.getElementById("cancelEditBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteExpense(id) {
    if (confirm("Are you sure you want to delete this expense record?")) {
        expenses = expenses.filter(item => item.id !== id);
        displayExpenses();
        alert("Expense deleted successfully!");
    }
}

function resetExpenseForm() {
    expenseForm.reset();

    document.getElementById("expenseId").value = "";
    document.getElementById("formTitle").textContent = "Add New Expense";
    document.getElementById("saveExpenseBtn").textContent = "Add Expense";
    document.getElementById("cancelEditBtn").style.display = "none";
}

searchExpense.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filtered = expenses.filter(expense =>
        expense.type.toLowerCase().includes(searchText) ||
        expense.description.toLowerCase().includes(searchText) ||
        expense.date.includes(searchText) ||
        String(expense.id).includes(searchText)
    );

    displayExpenses(filtered);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

displayExpenses();
