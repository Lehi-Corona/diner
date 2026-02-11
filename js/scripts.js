const btn = document.getElementById("hamburgerBtn");
const nav = document.getElementById("primaryNav");

btn.addEventListener("click", function () {
    nav.classList.toggle("open");
    btn.classList.toggle("open");

    // Toggle hamburger ↔ X
    if (btn.classList.contains("open")) {
        btn.innerHTML = "&times;";
    } else {
        btn.innerHTML = "&#9776;";
    }
});

// Get the current year for the copyright
const yearSpan = document.getElementById("year");
const currentYear = new Date().getFullYear();
yearSpan.textContent = currentYear;

