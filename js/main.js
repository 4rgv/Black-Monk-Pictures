/* ==========================================
   BLACK MONK PICTURES
   Premium JavaScript
========================================== */

// ================================
// SCROLL REVEAL
// ================================

const revealElements = document.querySelectorAll(
    ".fade-up, .fade-left, .fade-right, .zoom"
);

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < trigger) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// ================================
// NAVBAR SCROLL EFFECT
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5,5,5,0.92)";
        header.style.backdropFilter = "blur(25px)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.45)";

    } else {

        header.style.background = "rgba(0,0,0,.45)";
        header.style.boxShadow = "none";

    }

});


// ================================
// ACTIVE NAVIGATION LINK
// ================================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    if (link.href === window.location.href) {

        link.style.color = "#D4AF37";

    }

});


// ================================
// SMOOTH HOVER EFFECT FOR CARDS
// ================================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(212,175,55,.12),
        #141414 60%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#141414";

    });

});


// ================================
// PAGE LOADED
// ================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});