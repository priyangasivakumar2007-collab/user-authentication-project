
const API = "http://localhost:5000/api/tasks";

const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first");
    window.location.href = "auth.html";
}

async function loadTasks(status = "") {
    try {
        const url = status
            ? `${API}?status=${status}`
            : API;

        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const tasks = await response.json();

        const list = document.getElementById("taskList");
        list.innerHTML = "";

        tasks.forEach(task => {
            const div = document.createElement("div");
            div.className = "task";

            const title = document.createElement("h3");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "";

            const statusText = document.createElement("p");
            statusText.textContent = "Status: " + task.status;

            const completeBtn = document.createElement("button");
            completeBtn.textContent = "Complete";
            completeBtn.onclick = () => updateTask(task._id);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.onclick = () => deleteTask(task._id);

            div.append(title, description, statusText,
                completeBtn, deleteBtn);

            list.appendChild(div);
        });

    } catch (error) {
        alert("Unable to load tasks");
    }
}

async function addTask() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!title) {
        alert("Enter task title");
        return;
    }

    const response = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description })
    });

    const data = await response.json();

    if (response.ok) {
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        loadTasks();
    } else {
        alert(data.message);
    }
}

async function updateTask(id) {
    const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: "Completed" })
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Update failed");
    }
}

async function deleteTask(id) {
    if (!confirm("Delete this task?")) return;

    const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Delete failed");
    }
}

loadTasks();
