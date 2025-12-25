const API_URL = '/api/students';

document.addEventListener('DOMContentLoaded', () => {
    const studentTable = document.getElementById('studentTable');
    const studentForm = document.getElementById('studentForm');

    // Load students if on index page
    if (studentTable) {
        loadStudents();
    }

    // Handle form submission if on add/edit page
    if (studentForm) {
        const urlParams = new URLSearchParams(window.location.search);
        const studentId = urlParams.get('id');

        if (studentId) {
            document.getElementById('formTitle').innerText = 'Edit Student';
            loadStudentDetails(studentId);
        }

        studentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveStudent(studentId);
        });
    }
});

function loadStudents() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector('#studentTable tbody');
            tbody.innerHTML = '';
            data.forEach(student => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${student.id}</td>
                    <td>${student.firstName}</td>
                    <td>${student.lastName}</td>
                    <td>${student.email}</td>
                    <td>${student.department}</td>
                    <td>
                        <a href="add-student.html?id=${student.id}" class="btn btn-edit">Edit</a>
                        <button onclick="deleteStudent(${student.id})" class="btn btn-danger">Delete</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        });
}

function loadStudentDetails(id) {
    fetch(`${API_URL}/${id}`)
        .then(response => response.json())
        .then(student => {
            document.getElementById('studentId').value = student.id;
            document.getElementById('firstName').value = student.firstName;
            document.getElementById('lastName').value = student.lastName;
            document.getElementById('email').value = student.email;
            document.getElementById('department').value = student.department;
        });
}

function saveStudent(id) {
    const student = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        department: document.getElementById('department').value
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
    })
    .then(response => {
        if (response.ok) {
            window.location.href = 'index.html';
        } else {
            alert('Error saving student');
        }
    });
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (response.ok) {
                loadStudents();
            } else {
                alert('Error deleting student');
            }
        });
    }
}
