
/* =========================================================
   SAAD REHMAN — PROFESSIONAL PORTFOLIO JAVASCRIPT
   Complete interactive functionality
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. SELECT HTML ELEMENTS
    ===================================================== */

    const body = document.body;

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    const themeToggle = document.getElementById("themeToggle");
    const typingText = document.getElementById("typingText");

    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    const yearElement = document.getElementById("currentYear");

    const reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* =====================================================
       2. AUTOMATIC FOOTER YEAR
    ===================================================== */

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================================
       3. MOBILE NAVIGATION MENU
    ===================================================== */

    function closeMenu() {

        if (!menuToggle || !navMenu) return;

        navMenu.classList.remove("open", "active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }


    function openMenu() {

        if (!menuToggle || !navMenu) return;

        navMenu.classList.add("open");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        }
    }


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navMenu.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after clicking a navigation link.

        navLinks.forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside.

        document.addEventListener("click", event => {

            if (
                navMenu.classList.contains("open") &&
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });


        // Close menu using Escape key.

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Close menu when returning to desktop width.

        window.addEventListener("resize", () => {

            if (window.innerWidth > 820) {
                closeMenu();
            }

        });

    }


    /* =====================================================
       4. LIGHT / DARK THEME
    ===================================================== */

    function applyTheme(theme) {

        const isLight = theme === "light";

        body.classList.toggle("light-theme", isLight);

        if (!themeToggle) return;

        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );

        themeToggle.setAttribute(
            "aria-label",
            isLight
                ? "Switch to dark theme"
                : "Switch to light theme"
        );

        const icon = themeToggle.querySelector("i");

        if (icon) {

            icon.classList.toggle("fa-sun", isLight);

            icon.classList.toggle("fa-moon", !isLight);

        }
    }


    // Load previously selected theme.

    let savedTheme = null;

    try {

        savedTheme = localStorage.getItem(
            "saad-portfolio-theme"
        );

    } catch (error) {

        console.warn("Theme storage is unavailable.");

    }


    applyTheme(
        savedTheme === "light" ? "light" : "dark"
    );


    // Switch theme when clicked.

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const nextTheme =
                body.classList.contains("light-theme")
                    ? "dark"
                    : "light";

            applyTheme(nextTheme);

            try {

                localStorage.setItem(
                    "saad-portfolio-theme",
                    nextTheme
                );

            } catch (error) {

                console.warn("Could not save theme preference.");

            }

        });

    }


    /* =====================================================
       5. HERO TYPING ANIMATION
    ===================================================== */

    if (typingText) {

        const phrases = [

            "Aspiring Python Developer",
            "Frontend Web Developer",
            "Computer Science Student",
            "Problem Solver"

        ];

        if (reduceMotion) {

            typingText.textContent = phrases[0];

        } else {

            let phraseIndex = 0;
            let characterIndex = phrases[0].length;

            let deleting = false;

            let typingTimer;

            let pauseUntil = Date.now() + 1200;


            function typeAnimation() {

                if (document.hidden) return;

                const currentPhrase =
                    phrases[phraseIndex];


                if (Date.now() < pauseUntil) {

                    typingTimer = setTimeout(
                        typeAnimation,
                        150
                    );

                    return;
                }


                if (deleting) {

                    characterIndex--;

                } else {

                    characterIndex++;

                }


                typingText.textContent =
                    currentPhrase.slice(0, characterIndex);


                let delay = deleting ? 40 : 75;


                // Pause after completing a phrase.

                if (
                    !deleting &&
                    characterIndex === currentPhrase.length
                ) {

                    deleting = true;

                    pauseUntil = Date.now() + 1400;

                }


                // Move to the next phrase.

                else if (
                    deleting &&
                    characterIndex === 0
                ) {

                    deleting = false;

                    phraseIndex =
                        (phraseIndex + 1) % phrases.length;

                    pauseUntil = Date.now() + 200;

                }


                typingTimer = setTimeout(
                    typeAnimation,
                    delay
                );

            }


            typingTimer = setTimeout(
                typeAnimation,
                200
            );


            // Pause animation when browser tab is hidden.

            document.addEventListener(
                "visibilitychange",
                () => {

                    clearTimeout(typingTimer);

                    if (!document.hidden) {

                        typingTimer = setTimeout(
                            typeAnimation,
                            300
                        );

                    }

                }
            );

        }

    }


    /* =====================================================
       6. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = document.querySelectorAll(

        ".section-heading, " +
        ".about-text, " +
        ".stat-card, " +
        ".skill-card, " +
        ".project-card, " +
        ".timeline-item, " +
        ".contact-item, " +
        ".contact-form"

    );


    if (reduceMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {

            element.classList.remove("reveal");

            element.classList.add("visible");

        });

    } else {

        // Add reveal animation to each selected element.

        revealElements.forEach((element, index) => {

            element.classList.add("reveal");

            // Slight delay creates a staggered appearance.

            const delay = (index % 3) * 100;

            element.style.transitionDelay =
                `${delay}ms`;

        });


        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const element = entry.target;

                        element.classList.add("visible");

                        observer.unobserve(element);

                        // Remove reveal classes after animation.
                        // This allows the original card hover
                        // transforms to work normally afterward.

                        const delay =
                            parseFloat(element.style.transitionDelay) || 0;

                        setTimeout(() => {

                            element.classList.remove(
                                "reveal",
                                "visible"
                            );

                            element.style.transitionDelay = "";

                        }, 950 + delay);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    /* =====================================================
       7. SCROLL PROGRESS BAR
    ===================================================== */

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollableHeight > 0

            ? (scrollTop / scrollableHeight) * 100

            : 0;


        scrollProgress.style.width =
            `${Math.min(100, Math.max(0, percentage))}%`;

    }


    /* =====================================================
       8. BACK TO TOP BUTTON
    ===================================================== */

    function updateBackToTop() {

        if (!backToTop) return;

        const shouldShow = window.scrollY > 450;

        backToTop.classList.toggle(
            "show",
            shouldShow
        );

        backToTop.classList.toggle(
            "visible",
            shouldShow
        );

    }


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: reduceMotion
                    ? "auto"
                    : "smooth"

            });

        });

    }


    /* =====================================================
       9. ACTIVE NAVIGATION LINK ON SCROLL
    ===================================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );


    function updateActiveNavigation() {

        let currentSection = "home";

        const activationLine =
            window.innerHeight * 0.32;


        sections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            if (
                rect.top <= activationLine &&
                rect.bottom > activationLine
            ) {

                currentSection = section.id;

            }

        });


        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                `#${currentSection}`;


            link.classList.toggle(
                "active",
                isActive
            );


            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    /* =====================================================
       10. OPTIMIZED SCROLL EVENT
    ===================================================== */

    let scrollTicking = false;


    function updateOnScroll() {

        updateScrollProgress();

        updateBackToTop();

        updateActiveNavigation();

        scrollTicking = false;

    }


    function requestScrollUpdate() {

        if (!scrollTicking) {

            requestAnimationFrame(updateOnScroll);

            scrollTicking = true;

        }

    }


    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );


    window.addEventListener(
        "resize",
        requestScrollUpdate
    );


    // Run once when page loads.

    updateOnScroll();


    /* =====================================================
       11. CONTACT FORM
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();


            // Check browser form validation.

            if (!contactForm.reportValidity()) {
                return;
            }


            const name =
                document.getElementById("name")?.value.trim() || "";

            const email =
                document.getElementById("email")?.value.trim() || "";

            const subject =
                document.getElementById("subject")?.value.trim() || "";

            const message =
                document.getElementById("message")?.value.trim() || "";


            if (!name || !email || !subject || !message) {

                if (formMessage) {

                    formMessage.textContent =
                        "Please complete all fields.";

                }

                return;

            }


            // Email destination.

            const recipient =
                "msaadrehmanprogrss@gmail.com";


            const emailSubject =
                encodeURIComponent(subject);


            const emailBody =
                encodeURIComponent(

                    `Name: ${name}\n` +
                    `Email: ${email}\n\n` +
                    `Message:\n${message}`

                );


            const mailtoLink =
                `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;


            if (formMessage) {

                formMessage.textContent =
                    "Opening your email application. Please send the prepared message to complete delivery.";

            }


            // GitHub Pages cannot send emails directly.
            // This opens the visitor's email application.

            window.location.href = mailtoLink;

        });

    }


    /* =====================================================
       12. PREVENT EMPTY PLACEHOLDER LINKS
    ===================================================== */

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

        });

    });


    /* =====================================================
       13. INITIALIZE PORTFOLIO
    ===================================================== */

    closeMenu();

    updateOnScroll();

    console.log(
        "Saad Rehman Portfolio loaded successfully!"
    );

});
