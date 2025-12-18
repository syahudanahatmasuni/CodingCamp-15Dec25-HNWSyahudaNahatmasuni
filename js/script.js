/// Call welcomeMessage function to prompt user and display welcome message
welcomeMessage();

function welcomeMessage() {
    /// Prompt user for their name
    const userInput = prompt('Please enter your name:');

    /// Get the welcome-speech DOM element
    const welcomDOM = document.getElementById('welcome-speech');

    /// Check if userInput is null or empty
    if (userInput === null || userInput.trim() === '') {
        /// Render default welcome message
        welcomDOM.innerHTML = 'Welcome, Guest!';
    } else {
        /// Render personalized welcome message
        welcomDOM.innerHTML = 'Welcome, ' + userInput + '!';
    }
}

/// Placeholder for form validation function
const form = document.getElementById('messageForm');
const currentTime = document.getElementById('currentTime');
const outNama = document.getElementById('outNama');
const outEmail = document.getElementById('outEmail');
const outMessage = document.getElementById('outMessage');

function updateTime() {
    const now = new Date();
    currentTime.textContent = now.toString();
}
updateTime();
setInterval(updateTime, 1000);

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value.trim();

    // Validasi
    if (!name) {
        alert('Nama harus diisi');
        return;
    }
    if (!email) {
        alert('Email harus diisi');
        return;
    }
    if (!message) {
        alert('Message harus dipilih');
        return;
    }

    // Tampilkan di sisi kanan
    outNama.textContent = name;
    outEmail.textContent = email;
    outMessage.textContent = message;
});