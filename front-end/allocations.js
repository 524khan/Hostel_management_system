
let allocations = [
    {
        id: 1,
        memberId: 1,
        member: "Ahmad Ahmadi",
        roomId: 1,
        room: "Room 101",
        checkIn: "2026-01-10",
        checkOut: "2026-06-10",
        status: "Active"
    },
    {
        id: 2,
        memberId: 2,
        member: "Ali Hassani",
        roomId: 2,
        room: "Room 102",
        checkIn: "2026-02-01",
        checkOut: "2026-07-01",
        status: "Active"
    },
    {
        id: 3,
        memberId: 3,
        member: "Sahar Khan",
        roomId: 3,
        room: "Room 103",
        checkIn: "2025-08-01",
        checkOut: "2025-12-01",
        status: "Completed"
    }
];

const allocationForm = document.getElementById("allocationForm");
const allocationTableBody = document.getElementById("allocationTableBody");
const searchAllocation = document.getElementById("searchAllocation");

function displayAllocations(data = allocations) {
    allocationTableBody.innerHTML = "";

    data.forEach(allocation => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${allocation.id}</td>
            <td>${allocation.member}</td>
            <td>${allocation.room}</td>
            <td>${allocation.checkIn}</td>
            <td>${allocation.checkOut}</td>
            <td>
                <span class="allocation-status ${allocation.status.toLowerCase()}">
                    ${allocation.status}
                </span>
            </td>
            <td>
                <button class="edit-btn" onclick="editAllocation(${allocation.id})">
                    Edit
                </button>
                <button class="delete-btn" onclick="deleteAllocation(${allocation.id})">
                    Delete
                </button>
            </td>
        `;

        allocationTableBody.appendChild(row);
    });

    document.getElementById("totalAllocations").textContent = allocations.length;
}

allocationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("allocationId").value;
    const memberSelect = document.getElementById("member");
    const roomSelect = document.getElementById("room");

    const memberId = Number(memberSelect.value);
    const roomId = Number(roomSelect.value);

    const checkIn = document.getElementById("checkInDate").value;
    const checkOut = document.getElementById("checkOutDate").value;
    const status = document.getElementById("status").value;

    if (checkOut < checkIn) {
        alert("Check-out date cannot be before check-in date.");
        return;
    }

    const newAllocation = {
        id: id ? Number(id) : getNextAllocationId(),
        memberId,
        member: memberSelect.options[memberSelect.selectedIndex].text,
        roomId,
        room: roomSelect.options[roomSelect.selectedIndex].text,
        checkIn,
        checkOut,
        status
    };

    if (id) {
        const index = allocations.findIndex(item => item.id === Number(id));
        allocations[index] = newAllocation;
        alert("Allocation updated successfully!");
    } else {
        allocations.push(newAllocation);
        alert("Allocation added successfully!");
    }

    resetAllocationForm();
    displayAllocations();
});

function getNextAllocationId() {
    return allocations.length
        ? Math.max(...allocations.map(item => item.id)) + 1
        : 1;
}

function editAllocation(id) {
    const allocation = allocations.find(item => item.id === id);

    if (!allocation) return;

    document.getElementById("allocationId").value = allocation.id;
    document.getElementById("member").value = allocation.memberId;
    document.getElementById("room").value = allocation.roomId;
    document.getElementById("checkInDate").value = allocation.checkIn;
    document.getElementById("checkOutDate").value = allocation.checkOut;
    document.getElementById("status").value = allocation.status;

    document.getElementById("formTitle").textContent = "Edit Allocation";
    document.getElementById("saveAllocationBtn").textContent = "Update Allocation";
    document.getElementById("cancelEditBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteAllocation(id) {
    if (confirm("Are you sure you want to delete this allocation?")) {
        allocations = allocations.filter(item => item.id !== id);
        displayAllocations();
        alert("Allocation deleted successfully!");
    }
}

function resetAllocationForm() {
    allocationForm.reset();

    document.getElementById("allocationId").value = "";
    document.getElementById("formTitle").textContent = "Add New Allocation";
    document.getElementById("saveAllocationBtn").textContent = "Add Allocation";
    document.getElementById("cancelEditBtn").style.display = "none";
}

searchAllocation.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filtered = allocations.filter(allocation =>
        allocation.member.toLowerCase().includes(searchText) ||
        allocation.room.toLowerCase().includes(searchText) ||
        allocation.status.toLowerCase().includes(searchText) ||
        String(allocation.id).includes(searchText)
    );

    displayAllocations(filtered);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

displayAllocations();
