
 const API_URL = "http://127.0.0.1:5000/api/auth";

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Register
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("regName").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();
            message.textContent = data.message || "Registration completed";

            if (response.ok) {
                registerForm.reset();
            }

        } catch (error) {
            console.error("API Error:", error);
            message.textContent = "Backend connection failed";
        }
    });
}

// Login
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            message.textContent = data.message || "Login completed";

            if (response.ok) {
    localStorage.setItem("token", data.token);
    loginForm.reset();

    window.location.href = "tasks.html";
}

        } catch (error) {
            console.error("API Error:", error);
            message.textContent = "Backend connection failed";
        }
    });
}
