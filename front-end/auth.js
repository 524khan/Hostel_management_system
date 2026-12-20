
document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript is working!");

    const loginForm = document.getElementById("loginForm");
    const message = document.getElementById("message");

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        console.log("Login button clicked!");

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        message.style.color = "blue";
        message.textContent = "Checking login...";

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/token/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("access_token", data.access);
                localStorage.setItem("refresh_token", data.refresh);

                message.style.color = "green";
               message.textContent = "Login successful! Redirecting...";

setTimeout(function () {
    window.location.href = "dashboard.html";
}, 1000);

            } else {

                message.style.color = "red";
                message.textContent = "Invalid username or password.";

            }

        } catch (error) {

            console.error(error);

            message.style.color = "red";
            message.textContent = "Server connection failed.";

        }

    });

});
