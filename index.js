class Task {
    constructor(id, name, description, assignedTo, dueDate, status) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.assignedTo = assignedTo;
        this.dueDate = dueDate;
        this.status = status;
    }
}

class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentId = 0;
        this.loadFromLocalStorage();
    }

    addTask(name, description, assignedTo, dueDate, status) {
        const task = new Task(
            ++this.currentId,
            name,
            description,
            assignedTo,
            dueDate,
            status
        );
        this.tasks.push(task);
        this.saveToLocalStorage();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToLocalStorage();
    }

    updateTask(id, name, description, assignedTo, dueDate, status) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.name = name;
            task.description = description;
            task.assignedTo = assignedTo;
            task.dueDate = dueDate;
            task.status = status;
            this.saveToLocalStorage();
        }
    }

    saveToLocalStorage() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
        localStorage.setItem("currentId", this.currentId);
    }

    loadFromLocalStorage() {
        const tasks = JSON.parse(localStorage.getItem("tasks"));
        const id = localStorage.getItem("currentId");

        if (tasks) {
            this.tasks = tasks;
        }

        if (id) {
            this.currentId = parseInt(id);
        }
    }

    render() {
        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        this.tasks.forEach(task => {
            const col = document.createElement("div");
            col.className = "col-md-4 mb-3";

            col.innerHTML = `
                <div class="card p-3">
                    <h5>${task.name}</h5>
                    <p>${task.description}</p>
                    <p><strong>Assigned To:</strong> ${task.assignedTo}</p>
                    <p><strong>Due Date:</strong> ${task.dueDate}</p>
                    <span class="badge bg-primary">${task.status}</span>
                    <div class="mt-3">
                        <button class="btn btn-warning btn-sm edit-btn" data-id="${task.id}">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm delete-btn" data-id="${task.id}">
                            Delete
                        </button>
                    </div>
                </div>
            `;

            taskList.appendChild(col);
        });

        this.attachEvents();
    }

    attachEvents() {
        document.querySelectorAll(".delete-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const id = parseInt(event.target.getAttribute("data-id"));
                this.deleteTask(id);
                this.render();
            });
        });

        document.querySelectorAll(".edit-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const id = parseInt(event.target.getAttribute("data-id"));
                const task = this.tasks.find(task => task.id === id);

                document.getElementById("taskId").value = task.id;
                document.getElementById("taskName").value = task.name;
                document.getElementById("description").value = task.description;
                document.getElementById("assignedTo").value = task.assignedTo;
                document.getElementById("dueDate").value = task.dueDate;
                document.getElementById("status").value = task.status;

                document.getElementById("submitBtn").innerText = "Update Task";
            });
        });
    }
}

const taskManager = new TaskManager();
taskManager.render();

document.getElementById("taskForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const id = document.getElementById("taskId").value;
    const name = document.getElementById("taskName").value.trim();
    const description = document.getElementById("description").value.trim();
    const assignedTo = document.getElementById("assignedTo").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (!name || !description || !assignedTo || !dueDate || !status) {
        alert("Please fill all fields.");
        return;
    }

    if (id) {
        taskManager.updateTask(parseInt(id), name, description, assignedTo, dueDate, status);
        document.getElementById("submitBtn").innerText = "Save Task";
    } else {
        taskManager.addTask(name, description, assignedTo, dueDate, status);
    }

    document.getElementById("taskForm").reset();
    document.getElementById("taskId").value = "";
    taskManager.render();
});

// Basic Unit Tests

function runTests() {
    const testManager = new TaskManager();

    // Test Add
    testManager.addTask("Test", "Desc", "User", "2025-01-01", "TODO");
    console.assert(testManager.tasks.length === 1, "Add Task Failed");

    // Test Update
    testManager.updateTask(1, "Updated", "Desc", "User", "2025-01-01", "DONE");
    console.assert(testManager.tasks[0].name === "Updated", "Update Task Failed");

    // Test Delete
    testManager.deleteTask(1);
    console.assert(testManager.tasks.length === 0, "Delete Task Failed");

    console.log("All tests executed");
}

runTests();