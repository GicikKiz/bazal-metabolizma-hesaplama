function calculateBMR() {
    const gender = document.getElementById('gender').value;
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    let bmr;

    if (gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    document.getElementById('bmrResult').innerText = `Bazal Metabolizma Hızınız: ${bmr.toFixed(2)} kcal/gün`;
    openModal();
}

function openModal() {
    document.getElementById('bmrModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('bmrModal').style.display = 'none';
}

// Close modal if user clicks outside of modal content
window.onclick = function(event) {
    if (event.target === document.getElementById('bmrModal')) {
        closeModal();
    }
}
