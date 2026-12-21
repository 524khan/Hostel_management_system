
let complaints = [
    {
        id: 1,
        memberId: 1,
        member: "Ahmad Ahmadi",
        description: "Water supply problem in the room.",
        date: "2026-12-15",
        status: "Pending"
    },
    {
        id: 2,
        memberId: 2,
        member: "Ali Hassani",
        description: "Room heater is not working.",
        date: "2026-12-16",
        status: "In Progress"
    },
    {
        id: 3,
        memberId: 3,
        member: "Sahar Khan",
        description: "Internet connection problem.",
        date: "2026-12-17",
        status: "Resolved"
    }
];

let nextComplaintId = 4;

const form = document.getElementById("complaintForm");
const tableBody = document.getElementById("complaintTableBody");

function renderComplaints(data = complaints) {
    tableBody.innerHTML = "";

    data.forEach(complaint => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${complaint.id}</td>
            <td>${complaint.member}</td>
            <td>${complaint.description || "-"}</td>
            <td>${complaint.date}</td>
            <td>
                <span class="complaint-status ${complaint.status.toLowerCase().replaceAll(" ", "-")}">
                    ${complaint.status}
                </span>
            </td>
            <td>
                <button class="edit-btn" onclick="editComplaint(${complaint.id})">Edit</button>
                <button class="delete-btn" onclick="deleteComplaint(${complaint.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    updateComplaintSummary();
}

function updateComplaintSummary() {
    document.getElementById("totalComplaints").textContent = complaints.length;

    document.getElementById("pendingComplaints").textContent =
        complaints.filter(c => c.status === "Pending").length;

    document.getElementById("resolvedComplaints").textContent =
        complaints.filter(c => c.status === "Resolved").length;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("complaintId").value;
    const memberId = Number(document.getElementById("member").value);
    const memberSelect = document.getElementById("member");

    const complaintData = {
        memberId: memberId,
        member: memberSelect.options[memberSelect.selectedIndex].text
            .replace(/\s+\(ID:.*\)$/, ""),
        description: document.getElementById("description").value.trim(),
        date: document.getElementById("complaintDate").value,
        status: document.getElementById("status").value
    };

    if (!complaintData.memberId || !complaintData.date || !complaintData.status) {
        alert("Please fill in all required fields.");
        return;
    }

    if (id) {
        const index = complaints.findIndex(c => c.id === Number(id));

        if (index !== -1) {
            complaints[index] = {
                ...complaints[index],
                ...complaintData
            };
        }
    } else {
        complaints.push({
            id: nextComplaintId++,
            ...complaintData
        });
    }

    resetComplaintForm();
    renderComplaints();

    alert(id ? "Complaint updated successfully!" : "Complaint submitted successfully!");
});

function editComplaint(id) {
    const complaint = complaints.find(c => c.id === id);

    if (!complaint) return;

    document.getElementById("complaintId").value = complaint.id;
    document.getElementById("member").value = complaint.memberId;
    document.getElementById("description").value = complaint.description;
    document.getElementById("complaintDate").value = complaint.date;
    document.getElementById("status").value = complaint.status;

    document.getElementById("formTitle").textContent = "Edit Complaint";
    document.getElementById("saveComplaintBtn").textContent = "Update Complaint";
    document.getElementById("cancelEditBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteComplaint(id) {
    if (!confirm("Are you sure you want to delete this complaint?")) {
        return;
    }

    complaints = complaints.filter(c => c.id !== id);
    renderComplaints();
    resetComplaintForm();
}

function resetComplaintForm() {
    form.reset();

    document.getElementById("complaintId").value = "";
    document.getElementById("formTitle").textContent = "Submit New Complaint";
    document.getElementById("saveComplaintBtn").textContent = "Submit Complaint";
    document.getElementById("cancelEditBtn").style.display = "none";
}

document.getElementById("searchComplaint").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filtered = complaints.filter(c =>
        c.member.toLowerCase().includes(searchText) ||
        c.description.toLowerCase().includes(searchText) ||
        c.status.toLowerCase().includes(searchText) ||
        String(c.id).includes(searchText)
    );

    renderComplaints(filtered);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

renderComplaints();
