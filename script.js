// YEAR UPDATE
document.getElementById("year").textContent = new Date().getFullYear();

// THEME TOGGLE
const toggle = document.getElementById("theme-toggle");

// Set initial icon based on body class (default is 'dark')
toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";


toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  // Update icon based on current theme
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// FORM SUBMIT (Demo only)
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent successfully! (This is a demo)");
  // Clear form fields after alert
  e.target.reset();
});
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
// ===== Theme Toggle =====
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check saved theme
if (localStorage.getItem('theme') === 'light') {
    body.classList.remove('dark');
    themeToggle.textContent = '🌙';
} else {
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    
    if (body.classList.contains('dark')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});
