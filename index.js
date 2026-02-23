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
    }

    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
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
                    <button class="btn btn-danger btn-sm mt-3 delete-btn" data-id="${task.id}">
                        Delete
                    </button>
                </div>
            `;

            taskList.appendChild(col);
        });

        this.attachDeleteEvents();
    }

    attachDeleteEvents() {
        document.querySelectorAll(".delete-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const id = parseInt(event.target.getAttribute("data-id"));
                this.deleteTask(id);
                this.render();
            });
        });
    }
}

const taskManager = new TaskManager();

document.getElementById("taskForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("taskName").value.trim();
    const description = document.getElementById("description").value.trim();
    const assignedTo = document.getElementById("assignedTo").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (!name || !description || !assignedTo || !dueDate || !status) {
        alert("Please fill all fields");
        return;
    }

    taskManager.addTask(name, description, assignedTo, dueDate, status);
    taskManager.render();

    document.getElementById("taskForm").reset();
});