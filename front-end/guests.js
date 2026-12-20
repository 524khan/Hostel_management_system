
let guests = [
    {
        guest_id: 1,
        first_name: "Ahmad",
        last_name: "Khan",
        phone: "0700111111",
        room: 1,
        enter_date: "2026-01-10",
        exit_date: "2026-01-15"
    },
    {
        guest_id: 2,
        first_name: "Mohammad",
        last_name: "Rahimi",
        phone: "0700222222",
        room: 2,
        enter_date: "2026-02-01",
        exit_date: "2026-02-05"
    },
    {
        guest_id: 3,
        first_name: "Ali",
        last_name: "Ahmadi",
        phone: "0700333333",
        room: 3,
        enter_date: "2026-03-05",
        exit_date: "2026-03-10"
    },
    {
        guest_id: 4,
        first_name: "Sami",
        last_name: "Hassani",
        phone: "0700444444",
        room: 4,
        enter_date: "2026-04-12",
        exit_date: "2026-04-16"
    }
];

let nextGuestId = 5;

const guestForm = document.getElementById("guestForm");
const guestTableBody = document.getElementById("guestTableBody");
const searchGuest = document.getElementById("searchGuest");

function displayGuests(data) {
    guestTableBody.innerHTML = "";

    data.forEach(guest => {
        const row = document.createElement("tr");

        const values = [
            guest.guest_id,
            `${guest.first_name} ${guest.last_name}`,
            guest.phone || "-",
            guest.room ? `Room ${guest.room}` : "-",
            guest.enter_date,
            guest.exit_date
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
        editButton.onclick = () => editGuest(guest.guest_id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteGuest(guest.guest_id);

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        guestTableBody.appendChild(row);
    });

    document.getElementById("totalGuests").textContent = guests.length;
}

guestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("guestId").value;

    const guestData = {
        first_name: document.getElementById("firstName").value.trim(),
        last_name: document.getElementById("lastName").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        room: Number(document.getElementById("roomId").value) || null,
        enter_date: document.getElementById("enterDate").value,
        exit_date: document.getElementById("exitDate").value
    };

    if (guestData.exit_date < guestData.enter_date) {
        alert("Exit date cannot be earlier than enter date.");
        return;
    }

    if (id) {
        const index = guests.findIndex(
            guest => guest.guest_id === Number(id)
        );

        if (index !== -1) {
            guests[index] = {
                ...guests[index],
                ...guestData
            };
        }
    } else {
        guests.push({
            guest_id: nextGuestId++,
            ...guestData
        });
    }

    guestForm.reset();
    document.getElementById("guestId").value = "";
    document.getElementById("formTitle").textContent = "Add New Guest";
    document.getElementById("saveGuestBtn").textContent = "Add Guest";

    displayGuests(guests);
});

function editGuest(id) {
    const guest = guests.find(item => item.guest_id === id);

    if (!guest) return;

    document.getElementById("guestId").value = guest.guest_id;
    document.getElementById("firstName").value = guest.first_name;
    document.getElementById("lastName").value = guest.last_name;
    document.getElementById("phone").value = guest.phone;
    document.getElementById("roomId").value = guest.room || "";
    document.getElementById("enterDate").value = guest.enter_date;
    document.getElementById("exitDate").value = guest.exit_date;

    document.getElementById("formTitle").textContent = "Edit Guest";
    document.getElementById("saveGuestBtn").textContent = "Update Guest";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteGuest(id) {
    if (confirm("Are you sure you want to delete this guest?")) {
        guests = guests.filter(guest => guest.guest_id !== id);
        displayGuests(guests);
    }
}

searchGuest.addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filtered = guests.filter(guest =>
        `${guest.first_name} ${guest.last_name}`.toLowerCase().includes(search) ||
        guest.phone.toLowerCase().includes(search) ||
        String(guest.room).includes(search)
    );

    displayGuests(filtered);
});

document.getElementById("cancelGuestBtn").addEventListener("click", function() {
    document.getElementById("guestId").value = "";
    document.getElementById("formTitle").textContent = "Add New Guest";
    document.getElementById("saveGuestBtn").textContent = "Add Guest";
});

document.getElementById("logoutBtn").addEventListener("click", function(event) {
    event.preventDefault();
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
});

displayGuests(guests);
