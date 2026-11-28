// ===================================
// 1. DARK / LIGHT MODE
// ===================================

// Select theme button
let themeButton = document.querySelector("#theme-toggle");

// Check saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️";
    themeButton.setAttribute("aria-label", "Switch to light mode");
}
// Button click event
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☀️";
        themeButton.setAttribute("aria-label", "Switch to light mode");
        localStorage.setItem("theme", "dark");

    } else {
          themeButton.textContent = "🌙";
        themeButton.setAttribute("aria-label", "Switch to dark mode");
        localStorage.setItem("theme", "light");
    }

});


// ===================================
// 2. TYPING TEXT ANIMATION
// ===================================

// Developer roles
let roles = [
    "Frontend Developer",
    "Java Developer",
    "Web Developer",
    "Java Full Stack Trainee"
];

// Select typing element
let typingText = document.querySelector("#typing-text");

// Variables
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Typing animation
setInterval(function () {
     let currentRole = roles[roleIndex];

    if (!isDeleting) {

        // Type characters
        charIndex++;

        typingText.textContent =
            currentRole.substring(0, charIndex);


             // Start deleting
        if (charIndex === currentRole.length) {
            isDeleting = true;
        }

    } else {

        // Delete characters
        charIndex--;

        typingText.textContent =
            currentRole.substring(0, charIndex);
               // Move to next role
        if (charIndex === 0) {

            isDeleting = false;
            roleIndex++;

            // Restart the roles
            if (roleIndex === roles.length) {
                roleIndex = 0;
            }
        }
    }

}, 150);