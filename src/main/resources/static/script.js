
const API_URL = "/api/employees";

let employees = [];
let selectedEmployeeId = null;

// HTML ELEMENTS

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const searchInput = document.getElementById("search");

const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");


// LOAD EMPLOYEES

async function loadEmployees() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        employees = await response.json();

        displayEmployees(employees);
        updateStatistics();

    } catch (error) {

        console.error("Loading error:", error);

        alert("Unable to load employees. Check backend server.");

    }
}


// DISPLAY EMPLOYEES

function displayEmployees(data) {

    employeeTable.innerHTML = "";

    data.forEach(employee => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
            <td>${employee.salary}</td>
            <td>${employee.joiningDate}</td>

            <td>
                <button
                    type="button"
                    class="edit-btn"
                    data-edit-id="${employee.id}">
                    Edit
                </button>

                <button
                    type="button"
                    class="delete-btn"
                    data-delete-id="${employee.id}">
                    Delete
                </button>
            </td>
        `;

        employeeTable.appendChild(row);

    });

}


// EDIT AND DELETE BUTTON EVENTS

employeeTable.addEventListener("click", function(event) {

    const editButton = event.target.closest(".edit-btn");

    if (editButton) {

        const id = editButton.dataset.editId;

        openEditModal(id);

        return;
    }

    const deleteButton = event.target.closest(".delete-btn");

    if (deleteButton) {

        const id = deleteButton.dataset.deleteId;

        deleteEmployee(id);

    }

});


// UPDATE STATISTICS

function updateStatistics() {

    document.getElementById("totalEmployees").textContent =
        employees.length;

    const totalSalary = employees.reduce(
        (total, employee) => total + Number(employee.salary || 0),
        0
    );

    document.getElementById("totalSalary").textContent =
        "₹" + totalSalary.toLocaleString("en-IN");

    const departments = new Set(
        employees.map(employee => employee.department)
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;

}


// ADD EMPLOYEE

employeeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const employee = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        department: document.getElementById("department").value.trim(),

        salary: Number(document.getElementById("salary").value),

        joiningDate: document.getElementById("joiningDate").value

    };

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)

        });

        if (!response.ok) {
            throw new Error("Failed to add employee");
        }

        alert("Employee added successfully!");

        employeeForm.reset();

        await loadEmployees();

    } catch (error) {

        console.error(error);

        alert("Error adding employee.");

    }

});


// OPEN EDIT MODAL

function openEditModal(id) {

    const employee = employees.find(
        emp => String(emp.id) === String(id)
    );

    if (!employee) {

        alert("Employee not found!");

        return;

    }

    selectedEmployeeId = employee.id;

    document.getElementById("editName").value =
        employee.name || "";

    document.getElementById("editEmail").value =
        employee.email || "";

    document.getElementById("editDepartment").value =
        employee.department || "";

    document.getElementById("editSalary").value =
        employee.salary ?? "";

    document.getElementById("editJoiningDate").value =
        employee.joiningDate || "";

    // OPEN MODAL

    editModal.classList.add("active");

    console.log("Edit modal opened for employee:", employee.id);

}


// CLOSE EDIT MODAL

function closeEditModal() {

    editModal.classList.remove("active");

    editForm.reset();

    selectedEmployeeId = null;

}


// CLOSE BUTTON

document.getElementById("closeModal").addEventListener(
    "click",
    closeEditModal
);


// CANCEL BUTTON

document.getElementById("cancelEdit").addEventListener(
    "click",
    closeEditModal
);


// CLICK OUTSIDE TO CLOSE

editModal.addEventListener("click", function(event) {

    if (event.target === editModal) {

        closeEditModal();

    }

});


// UPDATE EMPLOYEE

editForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (selectedEmployeeId === null) {

        alert("Please select an employee.");

        return;

    }

    const updatedEmployee = {

        name: document.getElementById("editName").value.trim(),

        email: document.getElementById("editEmail").value.trim(),

        department: document.getElementById("editDepartment").value.trim(),

        salary: Number(document.getElementById("editSalary").value),

        joiningDate: document.getElementById("editJoiningDate").value

    };

    try {

        const response = await fetch(
            `${API_URL}/${selectedEmployeeId}`,
            {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(updatedEmployee)

            }
        );

        if (!response.ok) {

            throw new Error("Failed to update employee");

        }

        alert("Employee updated successfully!");

        closeEditModal();

        await loadEmployees();

    } catch (error) {

        console.error(error);

        alert("Error updating employee.");

    }

});


// DELETE EMPLOYEE

async function deleteEmployee(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {

            throw new Error("Failed to delete employee");

        }

        alert("Employee deleted successfully!");

        await loadEmployees();

    } catch (error) {

        console.error(error);

        alert("Error deleting employee.");

    }

}


// SEARCH EMPLOYEES

searchInput.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredEmployees = employees.filter(employee => {

        return (

            employee.name.toLowerCase().includes(searchValue) ||

            employee.email.toLowerCase().includes(searchValue) ||

            employee.department.toLowerCase().includes(searchValue)

        );

    });

    displayEmployees(filteredEmployees);

});


// INITIALIZE APPLICATION

loadEmployees();
