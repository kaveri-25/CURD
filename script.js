async function fetchStudents() {

    const response = await fetch('/students');
    const students = await response.json();

    const table = document.getElementById('studentTable');
    table.innerHTML = '';

    students.forEach((student, index) => {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.marks}</td>
                <td>${student.attendance}</td>
                <td>${student.result}</td>

                <td>
                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

async function addStudent() {

    const name = document.getElementById('name').value;
    const marks = parseInt(document.getElementById('marks').value);
    const attendance = parseInt(document.getElementById('attendance').value);

    await fetch('/students', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            name,
            marks,
            attendance
        })
    });

    fetchStudents();
}

async function deleteStudent(index) {

    await fetch(`/students/${index}`, {
        method: 'DELETE'
    });

    fetchStudents();
}

fetchStudents();