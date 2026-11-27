
// 1. Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// 2. Typing Animation
const typingElement = document.getElementById("typing");

const words = [
    "Frontend Developer",
    "Web Designer",
    "Python Programmer",
    "AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typingElement.textContent = words[0];
        return;
    }

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// 3. Dark and Light Mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    } else {
        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    }
});


// 4. Animated Skill Progress Bars
const skillSection = document.getElementById("skills");
const skillBars = document.querySelectorAll(".progress span");

function showSkills() {

    const sectionPosition =
        skillSection.getBoundingClientRect().top;

    const screenPosition = window.innerHeight;

    if (sectionPosition < screenPosition - 100) {

        skillBars.forEach(function(bar) {
            bar.style.width = bar.getAttribute("data-width");
        });

        window.removeEventListener("scroll", showSkills);
    }
}

window.addEventListener("scroll", showSkills);
showSkills();


// 5. Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formMessage.textContent =
            "Please enter a valid name.";
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.textContent =
            "Please enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        formMessage.textContent =
            "Message must contain at least 10 characters.";
        return;
    }

    formMessage.textContent =
        "Form validated successfully! This is a demo; no email was sent.";

    contactForm.reset();
});


// 6. Footer Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();
