
let payments = [
    {
        payment_id: 1,
        payment_type: "Room Rent",
        amount: 5000,
        payment_method: "Cash",
        payment_date: "2026-01-05",
        member: 1
    },
    {
        payment_id: 2,
        payment_type: "Food",
        amount: 2500,
        payment_method: "Bank",
        payment_date: "2026-01-10",
        member: 2
    },
    {
        payment_id: 3,
        payment_type: "Room Rent",
        amount: 5000,
        payment_method: "Mobile Money",
        payment_date: "2026-02-05",
        member: 3
    },
    {
        payment_id: 4,
        payment_type: "Other",
        amount: 1500,
        payment_method: "Cash",
        payment_date: "2026-02-12",
        member: 4
    },
    {
        payment_id: 5,
        payment_type: "Food",
        amount: 3000,
        payment_method: "Cash",
        payment_date: "2026-03-01",
        member: 5
    }
];

let nextPaymentId = 6;

const paymentForm = document.getElementById("paymentForm");
const paymentTableBody = document.getElementById("paymentTableBody");
const searchPayment = document.getElementById("searchPayment");

function displayPayments(data) {
    paymentTableBody.innerHTML = "";

    data.forEach(payment => {
        const row = document.createElement("tr");

        const values = [
            payment.payment_id,
            payment.payment_type,
            Number(payment.amount).toLocaleString(),
            payment.payment_method || "-",
            payment.payment_date,
            payment.member ? `Member ${payment.member}` : "-"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editPayment(payment.payment_id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deletePayment(payment.payment_id);

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        paymentTableBody.appendChild(row);
    });

    updateSummary();
}

function updateSummary() {
    document.getElementById("totalPayments").textContent =
        payments.length;

    const totalAmount = payments.reduce(
        (total, payment) => total + Number(payment.amount || 0), 0
    );

    document.getElementById("totalPaymentAmount").textContent =
        totalAmount.toLocaleString();
}

paymentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("paymentId").value;

    const paymentData = {
        payment_type: document.getElementById("paymentType").value,
        amount: Number(document.getElementById("amount").value),
        payment_method: document.getElementById("paymentMethod").value,
        payment_date: document.getElementById("paymentDate").value,
        member: Number(document.getElementById("memberId").value) || null
    };

    if (id) {
        const index = payments.findIndex(
            payment => payment.payment_id === Number(id)
        );

        if (index !== -1) {
            payments[index] = {
                ...payments[index],
                ...paymentData
            };
        }
    } else {
        payments.push({
            payment_id: nextPaymentId++,
            ...paymentData
        });
    }

    paymentForm.reset();
    document.getElementById("paymentId").value = "";
    document.getElementById("formTitle").textContent = "Add New Payment";
    document.getElementById("savePaymentBtn").textContent = "Add Payment";

    displayPayments(payments);
});

function editPayment(id) {
    const payment = payments.find(
        item => item.payment_id === id
    );

    if (!payment) return;

    document.getElementById("paymentId").value = payment.payment_id;
    document.getElementById("paymentType").value = payment.payment_type;
    document.getElementById("amount").value = payment.amount;
    document.getElementById("paymentMethod").value = payment.payment_method;
    document.getElementById("paymentDate").value = payment.payment_date;
    document.getElementById("memberId").value = payment.member || "";

    document.getElementById("formTitle").textContent = "Edit Payment";
    document.getElementById("savePaymentBtn").textContent = "Update Payment";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deletePayment(id) {
    if (confirm("Are you sure you want to delete this payment?")) {
        payments = payments.filter(
            payment => payment.payment_id !== id
        );

        displayPayments(payments);
    }
}

searchPayment.addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filtered = payments.filter(payment =>
        payment.payment_type.toLowerCase().includes(search) ||
        payment.payment_method.toLowerCase().includes(search) ||
        String(payment.member).includes(search) ||
        String(payment.payment_id).includes(search)
    );

    displayPayments(filtered);
});

document.getElementById("cancelPaymentBtn").addEventListener("click", function() {
    document.getElementById("paymentId").value = "";
    document.getElementById("formTitle").textContent = "Add New Payment";
    document.getElementById("savePaymentBtn").textContent = "Add Payment";
});

document.getElementById("logoutBtn").addEventListener("click", function(event) {
    event.preventDefault();
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
});

displayPayments(payments);
