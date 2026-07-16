let editingId = null;

const API = "http://localhost:8080/students";

loadStudents();

function loadStudents() {

    fetch(API)
    .then(res => res.json())
    .then(data => {

        document.getElementById("studentCount").innerText = data.length;

        const table = document.querySelector("#studentTable tbody");

        table.innerHTML = "";
        
        if (data.length === 0) {
            table.innerHTML = `<tr><td colspan="5" class="empty-state"><i class="fa-solid fa-folder-open"></i> No students found</td></tr>`;
            return;
        }

        data.forEach(student => {

            table.innerHTML += `
            <tr>

                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.department}</td>
                <td>${student.year}</td>

                <td>

                    <button onclick="editStudent(${student.id})">Edit</button>

                    <button onclick="deleteStudent(${student.id})">Delete</button>

                </td>

            </tr>
            `;

        });

    });

}

function addStudent() {

    const student = {

        registerNumber: document.getElementById("reg").value,
        name: document.getElementById("name").value,
        department: document.getElementById("dept").value,
        year: parseInt(document.getElementById("year").value),
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value

    };

    const url = editingId == null ? API : API + "/" + editingId;

    const method = editingId == null ? "POST" : "PUT";

    fetch(url, {

        method: method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    })
    .then(() => {

        editingId = null;

        clearForm();

        loadStudents();

    });

}

function editStudent(id) {

    fetch(API)
    .then(res => res.json())
    .then(data => {

        const s = data.find(student => student.id === id);

        editingId = id;

        document.getElementById("reg").value = s.registerNumber;
        document.getElementById("name").value = s.name;
        document.getElementById("dept").value = s.department;
        document.getElementById("year").value = s.year;
        document.getElementById("email").value = s.email;
        document.getElementById("phone").value = s.phone;

    });

}

function deleteStudent(id) {

    fetch(API + "/" + id, {

        method: "DELETE"

    })
    .then(() => {

        loadStudents();

    });

}

function searchStudent() {

    const value = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#studentTable tbody tr");

    rows.forEach(row => {

        row.style.display = row.innerText.toLowerCase().includes(value) ? "" : "none";

    });

}

function clearForm() {

    document.getElementById("reg").value = "";
    document.getElementById("name").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("year").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";

}