// Q2 XMLHttpRequest GET and PATCH. Start JSON Server on port 3002.
const employeeList = document.getElementById("employees");
const message = document.getElementById("message");

function loadEmployees() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "http://localhost:3002/employees");

    xhr.onload = function () {
        if (xhr.status !== 200) {
            message.textContent = "Unable to load employees.";
            return;
        }

        employeeList.innerHTML = "";
        JSON.parse(xhr.responseText).forEach(function (employee) {
            const row = document.createElement("div");
            row.className = "row";
            row.innerHTML = `
                <span>${employee.name}</span>
                <span class="status ${employee.status}">${employee.status}</span>
                <button data-id="${employee.id}" data-status="${employee.status}">Toggle</button>
            `;
            employeeList.appendChild(row);
        });
    };
    xhr.onerror = function () { message.textContent = "Network error."; };
    xhr.send();
}

employeeList.addEventListener("click", function (event) {
    if (!event.target.matches("button")) return;

    const button = event.target;
    const oldStatus = button.dataset.status;
    const newStatus = oldStatus === "active" ? "inactive" : "active";
    const statusLabel = button.previousElementSibling;
    const id = button.dataset.id;

    function setStatus(status) {
        statusLabel.textContent = status;
        statusLabel.className = "status " + status;
        button.dataset.status = status;
    }

    setStatus(newStatus); // Update UI immediately.

    const xhr = new XMLHttpRequest();
    xhr.open("PATCH", "http://localhost:3002/employees/" + id);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = function () {
        if (xhr.status < 200 || xhr.status >= 300) {
            setStatus(oldStatus);
            message.textContent = "Request failed; status reverted.";
        } else {
            message.textContent = "Status updated.";
        }
    };
    xhr.onerror = function () {
        setStatus(oldStatus);
        message.textContent = "Request failed; status reverted.";
    };
    xhr.send(JSON.stringify({ status: newStatus }));
});
loadEmployees();
