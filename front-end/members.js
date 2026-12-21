
const API_URL = "http://127.0.0.1:8000/api/members/";

const token = localStorage.getItem("access_token");

if (!token) {
    window.location.href = "index.html";
}

const tableBody = document.getElementById("membersTableBody");
const totalMembers = document.getElementById("totalMembers");
const memberForm = document.getElementById("memberForm");
const formSection = document.getElementById("memberFormSection");
const statusMessage = document.getElementById("statusMessage");

let members = [];

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

function showMessage(message, type = "success") {
    statusMessage.textContent = message;
    statusMessage.className = type;
}

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            ...options.headers
        }
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        if (response.status === 401) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            window.location.href = "index.html";
        }

        const message = data
            ? Object.values(data).flat().join(" ")
            : "Request failed.";

        throw new Error(message || "Request failed.");
    }

    return data;
}

// Load all members
async function loadMembers() {
    tableBody.innerHTML = `
        <tr><td colspan="8">Loading members...</td></tr>
    `;

    try {
        const data = await apiRequest(API_URL);

        members = Array.isArray(data) ? data : data.results || [];

        displayMembers(members);

    } catch (error) {
        tableBody.innerHTML = `
            <tr><td colspan="8">Unable to load members.</td></tr>
        `;

        showMessage(error.message, "error");
    }
}

// Display members in table
function displayMembers(data) {
    tableBody.innerHTML = "";

    totalMembers.textContent = data.length;

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr><td colspan="8">No members found.</td></tr>
        `;
        return;
    }

    data.forEach(member => {
        const row = document.createElement("tr");

        const values = [
            member.member_id,
            member.first_name,
            member.last_name,
            member.phone || "-",
            member.email || "-",
            member.position || "-",
            member.registration_date || "-"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editMember(member));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteMember(member.member_id));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
    });
}

// Open add member form
document.getElementById("showFormBtn").addEventListener("click", () => {
    memberForm.reset();
    document.getElementById("memberId").value = "";
    document.getElementById("formTitle").textContent = "Add New Member";
    document.getElementById("saveMemberBtn").textContent = "Save Member";
    formSection.hidden = false;
});

// Cancel form
document.getElementById("cancelFormBtn").addEventListener("click", () => {
    formSection.hidden = true;
    memberForm.reset();
});

// Add or update member
memberForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("memberId").value;

    const memberData = {
        first_name: document.getElementById("firstName").value.trim(),
        last_name: document.getElementById("lastName").value.trim(),
        phone: document.getElementById("phone").value.trim() || null,
        email: document.getElementById("email").value.trim() || null,
        position: document.getElementById("position").value.trim() || null,
        registration_date: document.getElementById("registrationDate").value
    };

    try {
        if (id) {
            await apiRequest(`${API_URL}${id}/`, {
                method: "PUT",
                body: JSON.stringify(memberData)
            });

            showMessage("Member updated successfully!");

        } else {
            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(memberData)
            });

            showMessage("Member added successfully!");
        }

        memberForm.reset();
        formSection.hidden = true;
        await loadMembers();

    } catch (error) {
        showMessage(error.message, "error");
    }
});

// Edit member
function editMember(member) {
    document.getElementById("memberId").value = member.member_id;
    document.getElementById("firstName").value = member.first_name;
    document.getElementById("lastName").value = member.last_name;
    document.getElementById("phone").value = member.phone || "";
    document.getElementById("email").value = member.email || "";
    document.getElementById("position").value = member.position || "";
    document.getElementById("registrationDate").value =
        member.registration_date;

    document.getElementById("formTitle").textContent = "Edit Member";
    document.getElementById("saveMemberBtn").textContent = "Update Member";

    formSection.hidden = false;
    formSection.scrollIntoView({ behavior: "smooth" });
}

// Delete member
async function deleteMember(id) {
    const confirmed = confirm("Are you sure you want to delete this member?");

    if (!confirmed) return;

    try {
        await apiRequest(`${API_URL}${id}/`, {
            method: "DELETE"
        });

        showMessage("Member deleted successfully!");
        await loadMembers();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Search members
document.getElementById("searchMember").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filtered = members.filter(member =>
        `${member.first_name} ${member.last_name} ${member.phone || ""} ${member.email || ""}`
            .toLowerCase()
            .includes(searchText)
    );

    displayMembers(filtered);
});

// Initial loading
loadMembers();
