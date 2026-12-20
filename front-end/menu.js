
let menus = [
    { id: 1, type: "Regular", meal: "Breakfast", date: "2026-12-20" },
    { id: 2, type: "Regular", meal: "Lunch", date: "2026-12-20" },
    { id: 3, type: "Special", meal: "Dinner", date: "2026-12-20" }
];

let availableFoods = [
    { id: 1, name: "Egg and Bread" },
    { id: 2, name: "Rice and Chicken" },
    { id: 3, name: "Soup" },
    { id: 4, name: "Tea and Biscuits" }
];

let menuItems = [
    { id: 1, menuId: 1, foodId: 1 },
    { id: 2, menuId: 2, foodId: 2 },
    { id: 3, menuId: 3, foodId: 3 }
];

let nextMenuId = 4;
let nextMenuItemId = 4;

const menuForm = document.getElementById("menuForm");
const menuItemForm = document.getElementById("menuItemForm");

function renderMenus(data = menus) {
    const tableBody = document.getElementById("menuTableBody");
    tableBody.innerHTML = "";

    data.forEach(menu => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${menu.id}</td>
            <td>${menu.type}</td>
            <td>${menu.meal}</td>
            <td>${menu.date || "-"}</td>
            <td>
                <button class="edit-btn" onclick="editMenu(${menu.id})">Edit</button>
                <button class="delete-btn" onclick="deleteMenu(${menu.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    updateMenuSummary();
    updateMenuDropdown();
    renderMenuItems();
}

function updateMenuSummary() {
    document.getElementById("totalMenus").textContent = menus.length;

    document.getElementById("breakfastMenus").textContent =
        menus.filter(menu => menu.meal === "Breakfast").length;

    document.getElementById("lunchMenus").textContent =
        menus.filter(menu => menu.meal === "Lunch").length;
}

function updateMenuDropdown() {
    const select = document.getElementById("selectMenu");
    const currentValue = select.value;

    select.innerHTML = '<option value="">Select Menu</option>';

    menus.forEach(menu => {
        const option = document.createElement("option");
        option.value = menu.id;
        option.textContent = `${menu.meal} - ${menu.type} (ID: ${menu.id})`;
        select.appendChild(option);
    });

    if (menus.some(menu => String(menu.id) === currentValue)) {
        select.value = currentValue;
    }
}

function updateFoodDropdown() {
    const select = document.getElementById("selectFood");
    const currentValue = select.value;

    select.innerHTML = '<option value="">Select Food</option>';

    availableFoods.forEach(food => {
        const option = document.createElement("option");
        option.value = food.id;
        option.textContent = `${food.name} (ID: ${food.id})`;
        select.appendChild(option);
    });

    if (availableFoods.some(food => String(food.id) === currentValue)) {
        select.value = currentValue;
    }
}

menuForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("menuId").value;

    const menuData = {
        type: document.getElementById("menuType").value,
        meal: document.getElementById("mealType").value,
        date: document.getElementById("menuDate").value
    };

    if (!menuData.type || !menuData.meal) {
        alert("Please select menu type and meal type.");
        return;
    }

    if (id) {
        const index = menus.findIndex(menu => menu.id === Number(id));

        if (index !== -1) {
            menus[index] = { id: Number(id), ...menuData };
        }
    } else {
        menus.push({ id: nextMenuId++, ...menuData });
    }

    resetMenuForm();
    renderMenus();

    alert(id ? "Menu updated successfully!" : "Menu created successfully!");
});

function editMenu(id) {
    const menu = menus.find(item => item.id === id);
    if (!menu) return;

    document.getElementById("menuId").value = menu.id;
    document.getElementById("menuType").value = menu.type;
    document.getElementById("mealType").value = menu.meal;
    document.getElementById("menuDate").value = menu.date;

    document.getElementById("menuFormTitle").textContent = "Edit Menu";
    document.getElementById("saveMenuBtn").textContent = "Update Menu";
    document.getElementById("cancelMenuBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteMenu(id) {
    if (!confirm("Delete this menu and all its food assignments?")) return;

    menus = menus.filter(menu => menu.id !== id);
    menuItems = menuItems.filter(item => item.menuId !== id);

    resetMenuForm();
    resetMenuItemForm();
    renderMenus();
}

function resetMenuForm() {
    menuForm.reset();

    document.getElementById("menuId").value = "";
    document.getElementById("menuFormTitle").textContent = "Create New Menu";
    document.getElementById("saveMenuBtn").textContent = "Add Menu";
    document.getElementById("cancelMenuBtn").style.display = "none";
}

menuItemForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("menuItemId").value;
    const menuId = Number(document.getElementById("selectMenu").value);
    const foodId = Number(document.getElementById("selectFood").value);

    if (!menuId || !foodId) {
        alert("Please select both menu and food.");
        return;
    }

    const duplicate = menuItems.some(item =>
        item.menuId === menuId &&
        item.foodId === foodId &&
        item.id !== Number(id)
    );

    if (duplicate) {
        alert("This food is already assigned to the selected menu.");
        return;
    }

    if (id) {
        const index = menuItems.findIndex(item => item.id === Number(id));

        if (index !== -1) {
            menuItems[index] = { id: Number(id), menuId, foodId };
        }
    } else {
        menuItems.push({
            id: nextMenuItemId++,
            menuId,
            foodId
        });
    }

    resetMenuItemForm();
    renderMenuItems();

    alert(id ? "Food assignment updated!" : "Food assigned successfully!");
});

function renderMenuItems() {
    const tableBody = document.getElementById("menuItemTableBody");
    tableBody.innerHTML = "";

    menuItems.forEach(item => {
        const menu = menus.find(m => m.id === item.menuId);
        const food = availableFoods.find(f => f.id === item.foodId);

        if (!menu || !food) return;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.id}</td>
            <td>${menu.meal} - ${menu.type}</td>
            <td>${food.name}</td>
            <td>
                <button class="edit-btn" onclick="editMenuItem(${item.id})">Edit</button>
                <button class="delete-btn" onclick="deleteMenuItem(${item.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function editMenuItem(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;

    document.getElementById("menuItemId").value = item.id;
    document.getElementById("selectMenu").value = item.menuId;
    document.getElementById("selectFood").value = item.foodId;

    document.getElementById("itemFormTitle").textContent = "Edit Food Assignment";
    document.getElementById("saveMenuItemBtn").textContent = "Update Assignment";
    document.getElementById("cancelMenuItemBtn").style.display = "inline-block";

    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function deleteMenuItem(id) {
    if (!confirm("Are you sure you want to remove this food assignment?")) return;

    menuItems = menuItems.filter(item => item.id !== id);

    resetMenuItemForm();
    renderMenuItems();
}

function resetMenuItemForm() {
    menuItemForm.reset();

    document.getElementById("menuItemId").value = "";
    document.getElementById("itemFormTitle").textContent = "Assign Food to Menu";
    document.getElementById("saveMenuItemBtn").textContent = "Assign Food";
    document.getElementById("cancelMenuItemBtn").style.display = "none";
}

document.getElementById("searchMenu").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredMenus = menus.filter(menu =>
        menu.type.toLowerCase().includes(searchText) ||
        menu.meal.toLowerCase().includes(searchText) ||
        String(menu.id).includes(searchText)
    );

    renderMenus(filteredMenus);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

updateFoodDropdown();
renderMenus();
