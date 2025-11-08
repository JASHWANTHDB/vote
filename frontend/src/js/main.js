// Global variables
let selectedVotes = {};
const positions = [
    'President',
    'Vice President',
    'Secretary',
    'Joint Secretary',
    'Treasurer',
    'Cultural Coordinator',
    'Media'
];

// Load candidates for each position
async function loadCandidates() {
    const token = localStorage.getItem('token');
    if (!token) {
        showMessage('Please login first', true);
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/api/vote/candidates', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();
        
        if (response.ok) {
            const positionsDiv = document.getElementById('positions');
            positionsDiv.innerHTML = '';

            positions.forEach(position => {
                const positionCandidates = data.candidates.filter(c => c.position === position);
                const positionSection = createPositionSection(position, positionCandidates);
                positionsDiv.appendChild(positionSection);
            });
        } else {
            showMessage(data.message || 'Failed to load candidates', true);
        }
    } catch (error) {
        showMessage('Error loading candidates', true);
    }
}

function createPositionSection(position, candidates) {
    const section = document.createElement('div');
    section.className = 'col-md-6 col-lg-4';
    
    section.innerHTML = `
        <div class="card h-100">
            <div class="card-header">
                <h3 class="card-title h5 mb-0">${position}</h3>
            </div>
            <div class="card-body">
                <div class="list-group">
                    ${candidates.map(candidate => `
                        <button type="button" 
                                class="list-group-item list-group-item-action candidate-card"
                                onclick="selectCandidate('${position}', '${candidate._id}', this)">
                            ${candidate.name}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    return section;
}

function selectCandidate(position, candidateId, element) {
    // Remove previous selection for this position
    const cards = element.parentElement.getElementsByClassName('candidate-card');
    Array.from(cards).forEach(card => card.classList.remove('selected'));
    
    // Add selection to clicked card
    element.classList.add('selected');
    selectedVotes[position] = candidateId;
}

async function submitVotes() {
    const token = localStorage.getItem('token');
    if (!token) {
        showMessage('Please login first', true);
        return;
    }

    if (Object.keys(selectedVotes).length === 0) {
        showMessage('Please select at least one candidate', true);
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/api/vote/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ votes: selectedVotes })
        });

        const data = await response.json();
        
        if (response.ok) {
            showMessage('Votes submitted successfully!');
            selectedVotes = {};
            document.getElementById('submitVoteBtn').disabled = true;
        } else {
            showMessage(data.message || 'Failed to submit votes', true);
        }
    } catch (error) {
        showMessage('Error submitting votes', true);
    }
}