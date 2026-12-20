
let expenses = [
    {
        id: 1,
        type: "Food",
        description: "Monthly food supplies",
        date: "2026-12-15",
        amount: 5000
    },
    {
        id: 2,
        type: "Electricity",
        description: "Electricity bill",
        date: "2026-12-16",
        amount: 2500
    },
    {
        id: 3,
        type: "Maintenance",
        description: "Room repairs",
        date: "2026-12-18",
        amount: 1500
    }
];

let nextExpenseId = 4;

const expenseForm = document.getElementById("expenseForm");
const expenseTableBody = document.getElementById("expenseTableBody");

function renderExpenses(data = expenses) {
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
                <button class="edit-btn" onclick="editExpense(${expense.id})">Edit</button>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
            </td>
        `;

        expenseTableBody.appendChild(row);
    });

    updateExpenseSummary();
}

function updateExpenseSummary() {
    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount), 0
    );

    document.getElementById("totalExpenses").textContent = expenses.length;
    document.getElementById("totalExpenseAmount").textContent = total.toFixed(2);
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("expenseId").value;

    const expenseData = {
        type: document.getElementById("expenseType").value,
        amount: Number(document.getElementById("expenseAmount").value),
        date: document.getElementById("expenseDate").value,
        description: document.getElementById("expenseDescription").value.trim()
    };

    if (!expenseData.type || !expenseData.date ||
        !Number.isFinite(expenseData.amount) || expenseData.amount <= 0) {
        alert("Please enter valid expense information.");
        return;
    }

    if (id) {
        const index = expenses.findIndex(e => e.id === Number(id));

        if (index !== -1) {
            expenses[index] = {
                id: Number(id),
                ...expenseData
            };
        }
    } else {
        expenses.push({
            id: nextExpenseId++,
            ...expenseData
        });
    }

    resetExpenseForm();
    renderExpenses();

    alert(id ? "Expense updated successfully!" : "Expense added successfully!");
});

function editExpense(id) {
    const expense = expenses.find(e => e.id === id);
    if (!expense) return;

    document.getElementById("expenseId").value = expense.id;
    document.getElementById("expenseType").value = expense.type;
    document.getElementById("expenseAmount").value = expense.amount;
    document.getElementById("expenseDate").value = expense.date;
    document.getElementById("expenseDescription").value = expense.description;

    document.getElementById("expenseFormTitle").textContent = "Edit Expense";
    document.getElementById("saveExpenseBtn").textContent = "Update Expense";
    document.getElementById("cancelExpenseBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteExpense(id) {
    if (!confirm("Are you sure you want to delete this expense?")) {
        return;
    }

    expenses = expenses.filter(e => e.id !== id);

    resetExpenseForm();
    renderExpenses();
}

function resetExpenseForm() {
    expenseForm.reset();

    document.getElementById("expenseId").value = "";
    document.getElementById("expenseFormTitle").textContent = "Add New Expense";
    document.getElementById("saveExpenseBtn").textContent = "Add Expense";
    document.getElementById("cancelExpenseBtn").style.display = "none";
}

document.getElementById("searchExpense").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filtered = expenses.filter(expense =>
        expense.type.toLowerCase().includes(searchText) ||
        expense.description.toLowerCase().includes(searchText) ||
        String(expense.id).includes(searchText)
    );

    renderExpenses(filtered);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

renderExpenses();
