document.getElementById("taskForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let taskName = document.getElementById("taskName").value.trim();
    let assignedTo = document.getElementById("assignedTo").value.trim();
    let dueDate = document.getElementById("dueDate").value;
    let status = document.getElementById("status").value;
    let description = document.getElementById("description").value.trim();

    if (taskName === "") {
        alert("Task Name is required.");
        return;
    }

    if (assignedTo === "") {
        alert("Assigned To is required.");
        return;
    }

    if (dueDate === "") {
        alert("Due Date is required.");
        return;
    }

    if (status === "") {
        alert("Please select a status.");
        return;
    }

    if (description === "") {
        alert("Description is required.");
        return;
    }

    alert("Task saved successfully!");
});