// admin.js

// Function to fetch registered students
async function fetchRegisteredStudents() {
    const response = await fetch('/api/admin/students');
    const students = await response.json();
    displayStudents(students);
}

// Function to display registered students in the admin panel
function displayStudents(students) {
    const studentList = document.getElementById('student-list');
    studentList.innerHTML = '';

    students.forEach(student => {
        const listItem = document.createElement('li');
        listItem.textContent = `${student.name} - ${student.collegeId}`;
        studentList.appendChild(listItem);
    });
}

// Function to manage candidates
async function manageCandidates() {
    const response = await fetch('/api/admin/candidates');
    const candidates = await response.json();
    displayCandidates(candidates);
}

// Function to display candidates in the admin panel
function displayCandidates(candidates) {
    const candidateList = document.getElementById('candidate-list');
    candidateList.innerHTML = '';

    candidates.forEach(candidate => {
        const listItem = document.createElement('li');
        listItem.textContent = `${candidate.name} - ${candidate.post}`;
        candidateList.appendChild(listItem);
    });
}

// Event listeners for admin actions
document.addEventListener('DOMContentLoaded', () => {
    fetchRegisteredStudents();
    manageCandidates();
});