
/* =====================================
   ADRXDEV - MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // 1. LOADING SCREEN
    // =================================

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hide");
        }, 1000);
    });


    // =================================
    // 2. MOBILE MENU
    // =================================

    const menuBtn = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuBtn?.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuBtn.classList.toggle("active", isOpen);
        menuBtn.setAttribute("aria-expanded", isOpen);

    });

    // Tutup menu selepas tekan link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks?.classList.remove("open");
            menuBtn?.classList.remove("active");
            menuBtn?.setAttribute("aria-expanded", "false");

        });

    });


    // =================================
    // 3. SCROLL PROGRESS
    // =================================

    const progressBar = document.getElementById("scroll-progress");

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;

        if (progressBar) {
            progressBar.style.width = progress + "%";
        }

    }

    window.addEventListener("scroll", updateScrollProgress);

    updateScrollProgress();


    // =================================
    // 4. BACK TO TOP
    // =================================

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        backToTop.style.display = "none";

        window.addEventListener("scroll", () => {

            backToTop.style.display =
                window.scrollY > 400 ? "block" : "none";

        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =================================
    // 5. SCROLL REVEAL
    // =================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-card, .skill-card, .service-card, .project-card, .journey-item, .testimonial-card, .contact-container"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("show");
        });

    }


    // =================================
    // 6. CONTACT FORM
    // =================================

    const contactForm = document.getElementById("contact-form");

    contactForm?.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            alert("Sila lengkapkan semua ruangan!");

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Sila masukkan email yang sah!");

            return;

        }

        const whatsappNumber = "60XXXXXXXXX";

        const whatsappMessage =
            `Hello ADRXDEV!\n\n` +
            `Nama: ${name}\n` +
            `Email: ${email}\n` +
            `Subjek: ${subject}\n\n` +
            `Mesej:\n${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

        contactForm.reset();

    });


    // =================================
    // 7. CURRENT YEAR
    // =================================

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =================================
    // 8. NAVBAR SCROLL EFFECT
    // =================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });


    // =================================
    // 9. DISABLE RIGHT CLICK (OPTIONAL)
    // =================================

    // Jika mahu aktifkan, buang komen di bawah.
    // document.addEventListener("contextmenu", event => {
    //     event.preventDefault();
    // });


    console.log("ADRXDEV SYSTEM INITIALIZED");

});
