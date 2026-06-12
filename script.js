document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       1. TYPING ANIMATION
    ========================= */

    const text = "Sona Aleyamma Johnson"; // 👈 change name if needed
    const typingElement = document.querySelector(".typing");

    let index = 0;

    function typeEffect() {
        if (!typingElement) return;

        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 120);
        } else {
            // Cursor stop blinking after typing completes
            typingElement.style.borderRight = "none";
        }
    }

    typeEffect();


    /* =========================
       2. PROJECT CARD ANIMATION
       (Scroll Reveal Effect)
    ========================= */

    const cards = document.querySelectorAll(".project-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.2
    });

    cards.forEach((card) => {
        observer.observe(card);
    });


    /* =========================
       3. SMOOTH NAV LINK ACTIVE EFFECT (OPTIONAL)
    ========================= */

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

});