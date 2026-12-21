
let incomes = [
    {
        id: 1,
        type: "Room Rent",
        description: "Monthly room rent",
        date: "2026-01-10",
        amount: 5000
    },
    {
        id: 2,
        type: "Food",
        description: "Food service payment",
        date: "2026-01-15",
        amount: 2500
    },
    {
        id: 3,
        type: "Other",
        description: "Additional hostel income",
        date: "2026-02-01",
        amount: 1500
    }
];

const incomeForm = document.getElementById("incomeForm");
const incomeTableBody = document.getElementById("incomeTableBody");
const searchIncome = document.getElementById("searchIncome");

function displayIncomes(data = incomes) {
    incomeTableBody.innerHTML = "";

    data.forEach(income => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${income.id}</td>
            <td>${income.type}</td>
            <td>${income.description || "-"}</td>
            <td>${income.date}</td>
            <td>${Number(income.amount).toFixed(2)}</td>
            <td>
                <button class="edit-btn" onclick="editIncome(${income.id})">
                    Edit
                </button>
                <button class="delete-btn" onclick="deleteIncome(${income.id})">
                    Delete
                </button>
            </td>
        `;

        incomeTableBody.appendChild(row);
    });

    document.getElementById("totalIncomeRecords").textContent = incomes.length;

    const total = incomes.reduce(
        (sum, income) => sum + Number(income.amount), 0
    );

    document.getElementById("totalIncomeAmount").textContent = total.toFixed(2);
}

incomeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("incomeId").value;

    const newIncome = {
        id: id ? Number(id) : getNextIncomeId(),
        type: document.getElementById("incomeType").value,
        amount: Number(document.getElementById("amount").value),
        date: document.getElementById("incomeDate").value,
        description: document.getElementById("description").value.trim()
    };

    if (newIncome.amount <= 0) {
        alert("Amount must be greater than zero.");
        return;
    }

    if (id) {
        const index = incomes.findIndex(item => item.id === Number(id));
        incomes[index] = newIncome;
        alert("Income updated successfully!");
    } else {
        incomes.push(newIncome);
        alert("Income added successfully!");
    }

    resetIncomeForm();
    displayIncomes();
});

function getNextIncomeId() {
    return incomes.length
        ? Math.max(...incomes.map(item => item.id)) + 1
        : 1;
}

function editIncome(id) {
    const income = incomes.find(item => item.id === id);

    if (!income) return;

    document.getElementById("incomeId").value = income.id;
    document.getElementById("incomeType").value = income.type;
    document.getElementById("amount").value = income.amount;
    document.getElementById("incomeDate").value = income.date;
    document.getElementById("description").value = income.description;

    document.getElementById("formTitle").textContent = "Edit Income";
    document.getElementById("saveIncomeBtn").textContent = "Update Income";
    document.getElementById("cancelEditBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteIncome(id) {
    if (confirm("Are you sure you want to delete this income record?")) {
        incomes = incomes.filter(item => item.id !== id);
        displayIncomes();
        alert("Income deleted successfully!");
    }
}

function resetIncomeForm() {
    incomeForm.reset();

    document.getElementById("incomeId").value = "";
    document.getElementById("formTitle").textContent = "Add New Income";
    document.getElementById("saveIncomeBtn").textContent = "Add Income";
    document.getElementById("cancelEditBtn").style.display = "none";
}

searchIncome.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filtered = incomes.filter(income =>
        income.type.toLowerCase().includes(searchText) ||
        income.description.toLowerCase().includes(searchText) ||
        income.date.includes(searchText) ||
        String(income.id).includes(searchText)
    );

    displayIncomes(filtered);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

displayIncomes();
