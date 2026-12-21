
let foods = [
    {
        id: 1,
        name: "Egg and Bread",
        type: "Breakfast",
        date: "2026-12-20",
        price: 80
    },
    {
        id: 2,
        name: "Rice and Chicken",
        type: "Lunch",
        date: "2026-12-20",
        price: 180
    },
    {
        id: 3,
        name: "Soup",
        type: "Dinner",
        date: "2026-12-20",
        price: 120
    },
    {
        id: 4,
        name: "Tea and Biscuits",
        type: "Snack",
        date: "2026-12-20",
        price: 50
    }
];

let nextFoodId = 5;

const foodForm = document.getElementById("foodForm");
const foodTableBody = document.getElementById("foodTableBody");

function renderFoods(data = foods) {
    foodTableBody.innerHTML = "";

    data.forEach(food => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${food.id}</td>
            <td>${food.name}</td>
            <td>${food.type}</td>
            <td>${food.date}</td>
            <td>${Number(food.price).toFixed(2)}</td>
            <td>
                <button class="edit-btn" onclick="editFood(${food.id})">Edit</button>
                <button class="delete-btn" onclick="deleteFood(${food.id})">Delete</button>
            </td>
        `;

        foodTableBody.appendChild(row);
    });

    updateFoodSummary();
}

function updateFoodSummary() {
    document.getElementById("totalFood").textContent = foods.length;

    document.getElementById("breakfastCount").textContent =
        foods.filter(food => food.type === "Breakfast").length;

    document.getElementById("lunchCount").textContent =
        foods.filter(food => food.type === "Lunch").length;
}

foodForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("foodId").value;

    const foodData = {
        name: document.getElementById("foodName").value.trim(),
        type: document.getElementById("foodType").value,
        date: document.getElementById("foodDate").value,
        price: Number(document.getElementById("foodPrice").value)
    };

    if (!foodData.name || !foodData.type || !foodData.date ||
        foodData.price < 0 || !Number.isFinite(foodData.price)) {
        alert("Please enter valid food information.");
        return;
    }

    if (id) {
        const index = foods.findIndex(food => food.id === Number(id));

        if (index !== -1) {
            foods[index] = {
                id: Number(id),
                ...foodData
            };
        }
    } else {
        foods.push({
            id: nextFoodId++,
            ...foodData
        });
    }

    resetFoodForm();
    renderFoods();

    alert(id ? "Food updated successfully!" : "Food added successfully!");
});

function editFood(id) {
    const food = foods.find(item => item.id === id);

    if (!food) return;

    document.getElementById("foodId").value = food.id;
    document.getElementById("foodName").value = food.name;
    document.getElementById("foodType").value = food.type;
    document.getElementById("foodDate").value = food.date;
    document.getElementById("foodPrice").value = food.price;

    document.getElementById("foodFormTitle").textContent = "Edit Food";
    document.getElementById("saveFoodBtn").textContent = "Update Food";
    document.getElementById("cancelFoodBtn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteFood(id) {
    if (!confirm("Are you sure you want to delete this food?")) {
        return;
    }

    foods = foods.filter(food => food.id !== id);

    resetFoodForm();
    renderFoods();
}

function resetFoodForm() {
    foodForm.reset();

    document.getElementById("foodId").value = "";
    document.getElementById("foodFormTitle").textContent = "Add New Food";
    document.getElementById("saveFoodBtn").textContent = "Add Food";
    document.getElementById("cancelFoodBtn").style.display = "none";
}

document.getElementById("searchFood").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(searchText) ||
        food.type.toLowerCase().includes(searchText) ||
        String(food.id).includes(searchText)
    );

    renderFoods(filteredFoods);
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "index.html";
}

renderFoods();
