// Authentication Functions

function showMessage(text, isError = false) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = `alert ${isError ? 'alert-danger' : 'alert-success'}`;
    messageDiv.style.display = 'block';
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('votingSection').style.display = 'none';
}

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('votingSection').style.display = 'none';
}

function showVotingSection() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('votingSection').style.display = 'block';
    loadCandidates();
}

async function login(event) {
    event.preventDefault();
    
    const collegeId = document.getElementById('loginCollegeId').value;
    const dob = document.getElementById('loginDob').value;

    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ collegeId, dob })
        });

        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            showMessage('Login successful!');
            document.getElementById('nav-public').style.display = 'none';
            document.getElementById('nav-auth').style.display = 'block';
            showVotingSection();
        } else {
            showMessage(data.message || 'Login failed', true);
        }
    } catch (error) {
        showMessage('Error connecting to server', true);
    }
    return false;
}

async function register(event) {
    event.preventDefault();
    
    const collegeId = document.getElementById('collegeId').value;
    const phoneNumber = document.getElementById('phone').value;
    const dob = document.getElementById('dob').value;

    try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ collegeId, phoneNumber, dob })
        });

        const data = await response.json();
        
        if (response.ok) {
            showMessage('Registration successful! Please login.');
            showLoginForm();
        } else {
            showMessage(data.message || 'Registration failed', true);
        }
    } catch (error) {
        showMessage('Error connecting to server', true);
    }
    return false;
}

function logout() {
    localStorage.removeItem('token');
    document.getElementById('nav-public').style.display = 'block';
    document.getElementById('nav-auth').style.display = 'none';
    showLoginForm();
}

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (token) {
        document.getElementById('nav-public').style.display = 'none';
        document.getElementById('nav-auth').style.display = 'block';
        showVotingSection();
    } else {
        document.getElementById('nav-public').style.display = 'block';
        document.getElementById('nav-auth').style.display = 'none';
        showLoginForm();
    }
});