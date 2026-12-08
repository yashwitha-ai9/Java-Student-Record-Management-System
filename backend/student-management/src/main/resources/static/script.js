
const API_URL = "/api/students";

let students = [];

const form = document.getElementById("studentForm");

function showForm() {
    document.getElementById("add-student").scrollIntoView({
        behavior: "smooth"
    });
}

function updateDashboard() {
    document.getElementById("totalStudents").textContent =
        students.length;

    const average = students.length
        ? students.reduce((sum, s) => sum + s.marks, 0) / students.length
        : 0;

    document.getElementById("averageMarks").textContent =
        average.toFixed(1);

    const departments = new Set(
        students.map(s => s.department.toLowerCase())
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;
}

function displayStudents(list = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    list.forEach(student => {
        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.department,
            student.year,
            student.marks
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () =>
            editStudent(student.id)
        );

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () =>
            deleteStudent(student.id)
        );

        actions.append(editButton, deleteButton);
        row.appendChild(actions);
        table.appendChild(row);
    });

    updateDashboard();
}

async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load students");
        }

        students = await response.json();
        displayStudents();
    } catch (error) {
        console.error(error);
        alert("Unable to load students. Check that Spring Boot is running.");
    }
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value.trim();
    const year = Number(document.getElementById("year").value);
    const marks = Number(document.getElementById("marks").value);

    if (!name || !department || year < 1 || year > 4 ||
        marks < 0 || marks > 100) {
        alert("Please enter valid student details.");
        return;
    }

    const student = { name, department, year, marks };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            throw new Error("Unable to add student");
        }

        form.reset();
        await loadStudents();
        alert("Student added successfully!");
    } catch (error) {
        console.error(error);
        alert("Failed to add student.");
    }
});

async function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;

    const name = prompt("Enter new name:", student.name);
    if (name === null) return;

    const department = prompt("Enter new department:", student.department);
    if (department === null) return;

    const yearInput = prompt("Enter new year (1-4):", student.year);
    if (yearInput === null) return;

    const marksInput = prompt("Enter new marks (0-100):", student.marks);
    if (marksInput === null) return;

    const year = Number(yearInput);
    const marks = Number(marksInput);

    if (!name.trim() || !department.trim() ||
        !Number.isInteger(year) || year < 1 || year > 4 ||
        !Number.isFinite(marks) || marks < 0 || marks > 100) {
        alert("Invalid details. Student was not updated.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name.trim(),
                department: department.trim(),
                year,
                marks
            })
        });

        if (!response.ok) {
            throw new Error("Unable to update student");
        }

        await loadStudents();
        alert("Student updated successfully!");
    } catch (error) {
        console.error(error);
        alert("Failed to update student.");
    }
}

async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        await loadStudents();
        alert("Student deleted successfully!");
    } catch (error) {
        console.error(error);
        alert("Failed to delete student.");
    }
}

document.getElementById("searchInput").addEventListener("input", function() {
    const query = this.value.toLowerCase();

    const filtered = students.filter(student =>
        String(student.id).includes(query) ||
        student.name.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query)
    );

    displayStudents(filtered);
});

loadStudents();
