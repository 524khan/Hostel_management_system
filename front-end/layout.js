
const currentPage = window.location.pathname.split("/").pop();

const navigation = [
    { name: "Dashboard", file: "dashboard.html" },
    { name: "Members", file: "members.html" },
    { name: "Rooms", file: "rooms.html" },
    { name: "Employees", file: "employees.html" },
    { name: "Guests", file: "guests.html" },
    { name: "Payments", file: "payments.html" },
    { name: "Room Allocation", file: "allocations.html" },
    { name: "Income", file: "income.html" },
    { name: "Expenses", file: "expenses.html" },
    { name: "Complaints", file: "complaints.html" },
    { name: "Food", file: "food.html" },
    { name: "Menu", file: "menu.html" }
];

const sidebarLinks = navigation.map(page => `
    <a href="${page.file}"
       class="${currentPage === page.file ? "active" : ""}">
       ${page.name}
    </a>
`).join("");

document.getElementById("app").innerHTML = `
    <div class="dashboard-container">

        <aside class="sidebar">
            <h2>Hostel Management</h2>

            <nav>
                ${sidebarLinks}
            </nav>

            <button onclick="logout()">Logout</button>
        </aside>

        <main class="main-content" id="page-content">
        </main>

    </div>
`;

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}
const pageTemplate = document.getElementById("page-template");

if (pageTemplate) {
    document.getElementById("page-content").appendChild(
        pageTemplate.content.cloneNode(true)
    );
}