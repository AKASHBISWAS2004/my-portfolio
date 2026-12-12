
/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.querySelector(".typing-text");

const words = [
    "Backend Developer",
    "Data Analyst",
    "Web Enthusiast",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }

    } else {
        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();


/* =========================
   MOBILE NAVIGATION
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuBtn.querySelector("i").classList.add("fa-bars");
        menuBtn.querySelector("i").classList.remove("fa-xmark");
    });

});


/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal, .skill-card").forEach(element => {
    observer.observe(element);
});


/* =========================
   PARTICLE ANIMATION
========================= */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (Math.random() * 10 + 8) + "s";

    particle.style.animationDelay =
        (Math.random() * 10) + "s";

    particleContainer.appendChild(particle);
}


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert(
        "Thank you for contacting me! " +
        "Please connect an email service to receive messages."
    );

    contactForm.reset();

});


/* =========================
   CURRENT YEAR
========================= */

const copyright = document.querySelector(".copyright");

copyright.textContent =
    `© ${new Date().getFullYear()} Akash Kumar Biswas. All Rights Reserved.`;

/* 3D MOUSE TILT EFFECT */

const profile = document.getElementById("profile3D");

if (profile && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    profile.addEventListener("mousemove", (e) => {

        const rect = profile.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        profile.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    profile.addEventListener("mouseleave", () => {

        profile.style.transform =
            "rotateX(0deg) rotateY(0deg)";

    });

}
