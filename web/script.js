
let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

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
        editButton.addEventListener("click", () => editStudent(student.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteStudent(student.id));

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        table.appendChild(row);
    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = Number(document.getElementById("studentId").value);
    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value.trim();
    const year = Number(document.getElementById("year").value);
    const marks = Number(document.getElementById("marks").value);

    if (!Number.isSafeInteger(id) || id <= 0) {
        alert("Enter a valid positive student ID.");
        return;
    }

    if (students.some(student => student.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    if (!name || !department || year < 1 || year > 4 ||
        marks < 0 || marks > 100) {
        alert("Please enter valid student details.");
        return;
    }

    students.push({ id, name, department, year, marks });

    saveData();
    displayStudents();
    form.reset();

    alert("Student added successfully!");
});

function editStudent(id) {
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

    student.name = name.trim();
    student.department = department.trim();
    student.year = year;
    student.marks = marks;

    saveData();
    displayStudents();

    alert("Student updated successfully!");
}

function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    students = students.filter(student => student.id !== id);

    saveData();
    displayStudents();

    alert("Student deleted successfully!");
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

displayStudents();
