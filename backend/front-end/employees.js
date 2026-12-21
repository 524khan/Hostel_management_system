
let employees = [
    {
        employee_id: 1,
        first_name: "Ahmad",
        last_name: "Ahmadi",
        phone: "0700123456",
        email: "ahmad@example.com",
        position: "Manager",
        work_contract: "2025-01-01",
        salary: 25000
    },
    {
        employee_id: 2,
        first_name: "Ali",
        last_name: "Hassani",
        phone: "0700234567",
        email: "ali@example.com",
        position: "Chef",
        work_contract: "2025-02-01",
        salary: 18000
    },
    {
        employee_id: 3,
        first_name: "Mohammad",
        last_name: "Rahimi",
        phone: "0700345678",
        email: "mohammad@example.com",
        position: "Security",
        work_contract: "2025-03-01",
        salary: 15000
    },
    {
        employee_id: 4,
        first_name: "Sahar",
        last_name: "Khan",
        phone: "0700456789",
        email: "sahar@example.com",
        position: "Receptionist",
        work_contract: "2025-04-01",
        salary: 16000
    },
    {
        employee_id: 5,
        first_name: "Sadiq",
        last_name: "Hassani",
        phone: "0700567890",
        email: "sadiq@example.com",
        position: "Accountant",
        work_contract: "2025-05-01",
        salary: 20000
    }
];

let nextEmployeeId = 6;

const employeeForm = document.getElementById("employeeForm");

function displayEmployees(data = employees) {
    const tbody = document.getElementById("employeesTableBody");
    tbody.innerHTML = "";

    data.forEach(employee => {
        tbody.innerHTML += `
            <tr>
                <td>${employee.employee_id}</td>
                <td>${employee.first_name} ${employee.last_name}</td>
                <td>${employee.phone || "-"}</td>
                <td>${employee.email || "-"}</td>
                <td>${employee.position || "-"}</td>
                <td>${employee.work_contract}</td>
                <td>${Number(employee.salary || 0).toFixed(2)}</td>
                <td>
                    <button class="employee-edit-btn"
                        onclick="editEmployee(${employee.employee_id})">
                        Edit
                    </button>
                    <button class="employee-delete-btn"
                        onclick="deleteEmployee(${employee.employee_id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    updateEmployeeSummary();
}

function updateEmployeeSummary() {
    document.getElementById("totalEmployees").textContent =
        employees.length;

    const total = employees.reduce(
        (sum, employee) => sum + Number(employee.salary || 0), 0
    );

    document.getElementById("totalSalary").textContent =
        total.toLocaleString();
}

employeeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employeeData = {
        first_name: document.getElementById("firstName").value.trim(),
        last_name: document.getElementById("lastName").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim(),
        position: document.getElementById("position").value.trim(),
        work_contract: document.getElementById("workContract").value,
        salary: Number(document.getElementById("salary").value) || 0
    };

    if (id) {
        const index = employees.findIndex(
            employee => employee.employee_id === Number(id)
        );

        if (index !== -1) {
            employees[index] = {
                employee_id: Number(id),
                ...employeeData
            };
        }
    } else {
        employees.push({
            employee_id: nextEmployeeId++,
            ...employeeData
        });
    }

    resetEmployeeForm();
    displayEmployees();
});

function editEmployee(id) {
    const employee = employees.find(
        employee => employee.employee_id === id
    );

    if (!employee) return;

    document.getElementById("employeeId").value = employee.employee_id;
    document.getElementById("firstName").value = employee.first_name;
    document.getElementById("lastName").value = employee.last_name;
    document.getElementById("phone").value = employee.phone;
    document.getElementById("email").value = employee.email;
    document.getElementById("position").value = employee.position;
    document.getElementById("workContract").value = employee.work_contract;
    document.getElementById("salary").value = employee.salary;

    document.getElementById("employeeFormTitle").textContent =
        "Edit Employee";

    document.getElementById("saveEmployeeBtn").textContent =
        "Update Employee";

    document.getElementById("cancelEmployeeEdit").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    employees = employees.filter(
        employee => employee.employee_id !== id
    );

    displayEmployees();
}

function resetEmployeeForm() {
    employeeForm.reset();

    document.getElementById("employeeId").value = "";
    document.getElementById("employeeFormTitle").textContent =
        "Add New Employee";

    document.getElementById("saveEmployeeBtn").textContent =
        "Add Employee";

    document.getElementById("cancelEmployeeEdit").hidden = true;
}

document.getElementById("employeeSearch").addEventListener(
    "input", function() {
        const search = this.value.toLowerCase();

        const filtered = employees.filter(employee =>
            String(employee.employee_id).includes(search) ||
            employee.first_name.toLowerCase().includes(search) ||
            employee.last_name.toLowerCase().includes(search) ||
            employee.position.toLowerCase().includes(search)
        );

        displayEmployees(filtered);
    }
);

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

displayEmployees();
