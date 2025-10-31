// Get form elements
const form = document.getElementById('personaForm');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const roleInput = document.getElementById('role');
const goalsInput = document.getElementById('goals');
const frustrationsInput = document.getElementById('frustrations');
const imageUrlInput = document.getElementById('imageUrl');

// Get preview elements
const personaName = document.getElementById('personaName');
const personaAge = document.getElementById('personaAge');
const personaRole = document.getElementById('personaRole');
const personaGoals = document.getElementById('personaGoals');
const personaFrustrations = document.getElementById('personaFrustrations');
const personaImage = document.getElementById('personaImage');
const pumpkinMaskMan = document.querySelector('.pumpkin-mask-man');

// Update preview function
function updatePreview() {
    // Update name
    const name = nameInput.value.trim() || 'Persona Name';
    personaName.textContent = name;

    // Update age
    const age = ageInput.value.trim();
    personaAge.textContent = age ? `${age} years old` : 'Age';

    // Update role
    const role = roleInput.value.trim() || 'Role';
    personaRole.textContent = role;

    // Update goals
    const goals = goalsInput.value.trim();
    personaGoals.textContent = goals || 'Goals will appear here...';
    personaGoals.className = goals ? '' : 'placeholder';

    // Update frustrations
    const frustrations = frustrationsInput.value.trim();
    personaFrustrations.textContent = frustrations || 'Frustrations will appear here...';
    personaFrustrations.className = frustrations ? '' : 'placeholder';

    // Update image
    const imageUrl = imageUrlInput.value.trim();
    if (imageUrl) {
        // Test if image URL is valid
        const img = new Image();
        img.onload = function() {
            pumpkinMaskMan.style.display = 'none';
            personaImage.src = imageUrl;
            personaImage.style.display = 'block';
        };
        img.onerror = function() {
            pumpkinMaskMan.style.display = 'block';
            personaImage.style.display = 'none';
        };
        img.src = imageUrl;
    } else {
        pumpkinMaskMan.style.display = 'block';
        personaImage.style.display = 'none';
    }
}

// Add event listeners for real-time updates
nameInput.addEventListener('input', updatePreview);
ageInput.addEventListener('input', updatePreview);
roleInput.addEventListener('input', updatePreview);
goalsInput.addEventListener('input', updatePreview);
frustrationsInput.addEventListener('input', updatePreview);
imageUrlInput.addEventListener('input', updatePreview);

// Prevent form submission (we're just previewing)
form.addEventListener('submit', function(e) {
    e.preventDefault();
    updatePreview();
});

// Initial preview update
updatePreview();

// Ensure pumpkin mask man is visible initially
pumpkinMaskMan.style.display = 'block';
