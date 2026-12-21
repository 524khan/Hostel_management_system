
let rooms = [
    { room_id: 1, room_number: 101, floor_number: 1, status: "Available", monthly_rent: 2500 },
    { room_id: 2, room_number: 102, floor_number: 1, status: "Occupied", monthly_rent: 2500 },
    { room_id: 3, room_number: 201, floor_number: 2, status: "Available", monthly_rent: 3000 },
    { room_id: 4, room_number: 202, floor_number: 2, status: "Maintenance", monthly_rent: 3000 },
    { room_id: 5, room_number: 301, floor_number: 3, status: "Occupied", monthly_rent: 3500 }
];

let nextRoomId = 6;

const roomForm = document.getElementById("roomForm");

function displayRooms(data = rooms) {
    const tbody = document.getElementById("roomsTableBody");
    tbody.innerHTML = "";

    data.forEach(room => {
        tbody.innerHTML += `
            <tr>
                <td>${room.room_id}</td>
                <td>${room.room_number}</td>
                <td>${room.floor_number}</td>
                <td>${room.status}</td>
                <td>${Number(room.monthly_rent || 0).toFixed(2)}</td>
                <td>
                    <button class="room-edit-btn"
                        onclick="editRoom(${room.room_id})">Edit</button>
                    <button class="room-delete-btn"
                        onclick="deleteRoom(${room.room_id})">Delete</button>
                </td>
            </tr>
        `;
    });

    updateRoomSummary();
}

function updateRoomSummary() {
    document.getElementById("totalRooms").textContent = rooms.length;

    document.getElementById("availableRooms").textContent =
        rooms.filter(r => r.status === "Available").length;

    document.getElementById("occupiedRooms").textContent =
        rooms.filter(r => r.status === "Occupied").length;
}

roomForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("roomId").value;

    const roomData = {
        room_number: Number(document.getElementById("roomNumber").value),
        floor_number: Number(document.getElementById("floorNumber").value),
        status: document.getElementById("roomStatus").value,
        monthly_rent: Number(document.getElementById("monthlyRent").value) || 0
    };

    if (id) {
        const index = rooms.findIndex(r => r.room_id === Number(id));

        if (index !== -1) {
            rooms[index] = { room_id: Number(id), ...roomData };
        }
    } else {
        rooms.push({ room_id: nextRoomId++, ...roomData });
    }

    resetRoomForm();
    displayRooms();
});

function editRoom(id) {
    const room = rooms.find(r => r.room_id === id);
    if (!room) return;

    document.getElementById("roomId").value = room.room_id;
    document.getElementById("roomNumber").value = room.room_number;
    document.getElementById("floorNumber").value = room.floor_number;
    document.getElementById("roomStatus").value = room.status;
    document.getElementById("monthlyRent").value = room.monthly_rent;

    document.getElementById("formTitle").textContent = "Edit Room";
    document.getElementById("saveRoomBtn").textContent = "Update Room";
    document.getElementById("cancelEditBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteRoom(id) {
    if (!confirm("Are you sure you want to delete this room?")) return;

    rooms = rooms.filter(r => r.room_id !== id);
    displayRooms();
}

function resetRoomForm() {
    roomForm.reset();
    document.getElementById("roomId").value = "";
    document.getElementById("formTitle").textContent = "Add New Room";
    document.getElementById("saveRoomBtn").textContent = "Add Room";
    document.getElementById("cancelEditBtn").hidden = true;
}

document.getElementById("roomSearch").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filtered = rooms.filter(r =>
        String(r.room_id).includes(search) ||
        String(r.room_number).includes(search) ||
        String(r.floor_number).includes(search) ||
        r.status.toLowerCase().includes(search)
    );

    displayRooms(filtered);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

displayRooms();
