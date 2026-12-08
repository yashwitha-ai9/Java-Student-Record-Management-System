
const API_URL = "/api/students";

let students = [];
let editingId = null;

const form = document.getElementById("studentForm");

const nameInput = document.getElementById("studentName");
const departmentInput = document.getElementById("department");
const yearInput = document.getElementById("year");
const marksInput = document.getElementById("marks");

const submitButton = form.querySelector('button[type="submit"]');

// Create a Cancel Editing button
const cancelButton = document.createElement("button");
cancelButton.type = "button";
cancelButton.textContent = "Cancel Editing";
cancelButton.id = "cancelEditButton";
cancelButton.style.display = "none";

submitButton.insertAdjacentElement("afterend", cancelButton);

// Scroll to the student form
function showForm() {
    document.getElementById("add-student").scrollIntoView({
        behavior: "smooth"
    });
}

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalStudents").textContent =
        students.length;

    const average = students.length
        ? students.reduce((sum, student) => sum + Number(student.marks), 0)
            / students.length
        : 0;

    document.getElementById("averageMarks").textContent =
        average.toFixed(1);

    const departments = new Set(
        students.map(student => student.department.toLowerCase())
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;
}

// Display student records
function displayStudents(list = students) {
    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    list.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.department,
            student.year,
            student.marks
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        table.appendChild(row);
    });

    updateDashboard();
}

// Load students from the backend
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load student records.");
        }

        students = await response.json();

        displayStudents();

    } catch (error) {
        console.error("Error loading students:", error);
        alert("Could not load students. Please check the server.");
    }
}

// Add or update student
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const department = departmentInput.value.trim();
    const year = Number(yearInput.value);
    const marks = Number(marksInput.value);

    if (
        !name ||
        !department ||
        !Number.isInteger(year) ||
        year < 1 ||
        year > 4 ||
        !Number.isFinite(marks) ||
        marks < 0 ||
        marks > 100
    ) {
        alert("Please enter valid student details.");
        return;
    }

    const studentData = {
        name,
        department,
        year,
        marks
    };

    try {
        let response;

        if (editingId !== null) {
            // Update existing student
            response = await fetch(`${API_URL}/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });

        } else {
            // Add new student
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });
        }

        if (!response.ok) {
            throw new Error("Unable to save student details.");
        }

        const wasEditing = editingId !== null;

        resetForm();
        await loadStudents();

        alert(
            wasEditing
                ? "Student updated successfully!"
                : "Student added successfully!"
        );

    } catch (error) {
        console.error("Error saving student:", error);
        alert("Something went wrong while saving student details.");
    }
});

// Fill the form with existing student details
function editStudent(id) {
    const student = students.find(
        s => String(s.id) === String(id)
    );

    if (!student) {
        alert("Student not found.");
        return;
    }

    editingId = student.id;

    nameInput.value = student.name;
    departmentInput.value = student.department;
    yearInput.value = student.year;
    marksInput.value = student.marks;

    submitButton.textContent = "Update Student";
    cancelButton.style.display = "inline-block";

    const heading = document.querySelector("#add-student h2");

    if (heading) {
        heading.textContent = "Edit Student";
    }

    showForm();
}

// Reset form and exit editing mode
function resetForm() {
    form.reset();

    editingId = null;

    submitButton.textContent = "Save Student";
    cancelButton.style.display = "none";

    const heading = document.querySelector("#add-student h2");

    if (heading) {
        heading.textContent = "Add Student";
    }
}

// Cancel editing
cancelButton.addEventListener("click", function() {
    resetForm();
});

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student.");
        }

        if (String(editingId) === String(id)) {
            resetForm();
        }

        await loadStudents();

        alert("Student deleted successfully!");

    } catch (error) {
        console.error("Error deleting student:", error);
        alert("Something went wrong while deleting the student.");
    }
}

// Search students
document.getElementById("searchInput").addEventListener("input", function() {
    const query = this.value.toLowerCase().trim();

    const filtered = students.filter(student =>
        String(student.id).includes(query) ||
        student.name.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query)
    );

    displayStudents(filtered);
});

// Load records when the page opens
loadStudents();
