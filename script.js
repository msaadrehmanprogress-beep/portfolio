
/* =========================================================
   SAAD REHMAN - PORTFOLIO JAVASCRIPT
   Complete responsive and interactive functionality
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* =====================================================
       1. SELECT HTML ELEMENTS
    ===================================================== */

    const body = document.body;

    const header = document.getElementById("header");
    const navMenu = document.getElementById("navMenu");
    const menuToggle = document.getElementById("menuToggle");
    const themeToggle = document.getElementById("themeToggle");

    const typingText = document.getElementById("typingText");
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    const currentYear = document.getElementById("currentYear");

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================================
       2. MOBILE NAVIGATION MENU
    ===================================================== */

    function closeMenu() {

        if (!navMenu || !menuToggle) return;

        navMenu.classList.remove("open", "active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }


    function openMenu() {

        if (!navMenu || !menuToggle) return;

        navMenu.classList.add("open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        }
    }


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = menuToggle.getAttribute(
                "aria-expanded"
            ) === "true";

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after clicking a navigation link.

        navLinks.forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside it.

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });


        // Close menu using Escape key.

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Close mobile menu when screen becomes desktop size.

        window.addEventListener("resize", function () {

            if (window.innerWidth > 820) {
                closeMenu();
            }

        });

    }


    /* =====================================================
       3. DARK / LIGHT THEME TOGGLE
    ===================================================== */

    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        const isLight = body.classList.contains("light-theme");

        if (icon) {

            if (isLight) {
                icon.classList.remove("fa-moon");
                icon.classList.add("fa-sun");
            } else {
                icon.classList.remove("fa-sun");
                icon.classList.add("fa-moon");
            }

        }

        themeToggle.setAttribute(
            "aria-pressed",
            isLight ? "true" : "false"
        );

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

    }


    // Restore previously selected theme.

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
        savedTheme = null;
    }


    if (savedTheme === "light") {
        body.classList.add("light-theme");
    } else {
        body.classList.remove("light-theme");
    }

    updateThemeIcon();


    // Change theme when button is clicked.

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            body.classList.toggle("light-theme");

            const isLight = body.classList.contains("light-theme");

            try {
                localStorage.setItem(
                    "portfolio-theme",
                    isLight ? "light" : "dark"
                );
            } catch (error) {
                // Theme still works if browser storage is unavailable.
            }

            updateThemeIcon();

        });

    }


    /* =====================================================
       4. HERO TYPING ANIMATION
    ===================================================== */

    if (typingText) {

        const words = [
            "Aspiring Python Developer",
            "Frontend Developer",
            "Computer Science Student",
            "Web Developer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        const typingSpeed = 85;
        const deletingSpeed = 45;
        const pauseAfterTyping = 1500;
        const pauseAfterDeleting = 350;


        function typeEffect() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                characterIndex++;

                typingText.textContent = currentWord.substring(
                    0,
                    characterIndex
                );

                if (characterIndex === currentWord.length) {

                    deleting = true;

                    setTimeout(
                        typeEffect,
                        prefersReducedMotion ? 3000 : pauseAfterTyping
                    );

                    return;
                }

            } else {

                characterIndex--;

                typingText.textContent = currentWord.substring(
                    0,
                    characterIndex
                );

                if (characterIndex === 0) {

                    deleting = false;

                    wordIndex = (wordIndex + 1) % words.length;

                    setTimeout(
                        typeEffect,
                        pauseAfterDeleting
                    );

                    return;
                }

            }

            setTimeout(
                typeEffect,
                deleting ? deletingSpeed : typingSpeed
            );

        }


        if (prefersReducedMotion) {

            typingText.textContent = words[0];

        } else {

            typingText.textContent = "";

            typeEffect();

        }

    }


    /* =====================================================
       5. SCROLL PROGRESS INDICATOR
    ===================================================== */

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollTop =
            window.scrollY ||
            document.documentElement.scrollTop;

        const documentHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        if (documentHeight <= 0) {
            scrollProgress.style.width = "0%";
            return;
        }

        const progress = (scrollTop / documentHeight) * 100;

        scrollProgress.style.width =
            Math.min(progress, 100) + "%";

    }


    /* =====================================================
       6. BACK TO TOP BUTTON
    ===================================================== */

    function updateBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }


    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });

    }


    /* =====================================================
       7. ACTIVE NAVIGATION ON SCROLL
    ===================================================== */

    function setActiveLink(sectionId) {

        navLinks.forEach(function (link) {

            const target = link.getAttribute("href");

            link.classList.toggle(
                "active",
                target === "#" + sectionId
            );

        });

    }


    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(

            function (entries) {

                const visibleSections = entries
                    .filter(function (entry) {
                        return entry.isIntersecting;
                    })
                    .sort(function (a, b) {
                        return b.intersectionRatio -
                            a.intersectionRatio;
                    });

                if (visibleSections.length > 0) {

                    setActiveLink(visibleSections[0].target.id);

                }

            },

            {
                root: null,
                rootMargin: "-20% 0px -60% 0px",
                threshold: [0, 0.1, 0.25, 0.5]
            }

        );


        sections.forEach(function (section) {

            sectionObserver.observe(section);

        });

    }


    /* =====================================================
       8. COMBINED SCROLL EVENT
    ===================================================== */

    let scrollScheduled = false;

    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(function () {

            updateScrollProgress();
            updateBackToTop();

            scrollScheduled = false;

        });

    }


    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    // Set correct initial scroll state.

    handleScroll();


    /* =====================================================
       9. AUTOMATIC COPYRIGHT YEAR
    ===================================================== */

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================================
       10. CONTACT FORM
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;
            }


            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const subject = document.getElementById("subject").value.trim();

            const message = document.getElementById("message").value.trim();


            // Check for empty fields.

            if (!name || !email || !subject || !message) {

                if (formMessage) {

                    formMessage.textContent =
                        "Please complete all fields.";

                }

                return;
            }


            // Email address already used in your HTML contact section.

            const receiverEmail = "msaadrehmanprogrss@gmail.com";


            const emailSubject = encodeURIComponent(subject);

            const emailBody = encodeURIComponent(

                "Hello Saad,\n\n" +

                "Name: " + name + "\n" +

                "Email: " + email + "\n\n" +

                "Message:\n" + message

            );


            const mailtoLink =
                "mailto:" + receiverEmail +
                "?subject=" + emailSubject +
                "&body=" + emailBody;


            if (formMessage) {

                formMessage.textContent =
                    "Opening your email application...";

            }


            // Open visitor's default email application.

            window.location.href = mailtoLink;

        });

    }


    /* =====================================================
       11. PREVENT ACCIDENTAL EMPTY ANCHOR NAVIGATION
    ===================================================== */

    document.querySelectorAll('a[href="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

        });

    });


    /* =====================================================
       12. INITIALIZE WEBSITE
    ===================================================== */

    closeMenu();

    updateThemeIcon();

    updateScrollProgress();

    updateBackToTop();


    console.log(
        "Saad Rehman's portfolio JavaScript loaded successfully."
    );

});
