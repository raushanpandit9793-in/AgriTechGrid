
/* =====================================================
   AGRITECHGRID - MAIN JAVASCRIPT
   Navigation | Mobile Menu | Scroll | Contact Form
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. SELECT HTML ELEMENTS
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const navigationLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll("main section[id]");


    // ==========================================
    // 2. MOBILE NAVIGATION MENU
    // ==========================================

    function openMenu() {

        navLinks.classList.add("show");

        menuToggle.setAttribute("aria-expanded", "true");

    }


    function closeMenu() {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    }


    // Toggle menu when button is clicked

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.contains("show");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after clicking a navigation link

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                closeMenu();

            });

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);

            const clickedToggle = menuToggle.contains(event.target);

            if (
                !clickedInsideMenu &&
                !clickedToggle &&
                navLinks.classList.contains("show")
            ) {

                closeMenu();

            }

        });


        // Close menu using Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        });

    }


    // ==========================================
    // 3. ACTIVE NAVIGATION UNDERLINE
    // ==========================================

    function setActiveLink(sectionId) {

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + sectionId) {

                link.classList.add("active");

            }

        });

    }


    // Set active navigation when clicked

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                setActiveLink(targetId.substring(1));

            }

        });

    });


    // ==========================================
    // 4. UPDATE NAVIGATION WHILE SCROLLING
    // ==========================================

    function updateActiveNavigation() {

        let currentSection = "home";

        const scrollPosition = window.scrollY + 150;

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop;

            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {

                currentSection = section.id;

            }

        });


        // If the user reaches the bottom of the page,
        // activate the Contact navigation link.

        const pageBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (pageBottom) {

            currentSection = "contact";

        }


        setActiveLink(currentSection);

    }


    // Update navigation on scrolling

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );


    // Update when page loads

    updateActiveNavigation();


    // ==========================================
    // 5. HANDLE PAGE RESIZE
    // ==========================================

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            closeMenu();

        }

        updateActiveNavigation();

    });


    // ==========================================
    // 6. CONTACT FORM
    // ==========================================

    const contactForm = document.querySelector(".contact-form");


    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }


            alert(
                "Your form has been completed successfully. " +
                "However, message delivery is not configured yet."
            );


            contactForm.reset();

        });

    }


    // ==========================================
    // 7. INITIALIZE WEBSITE
    // ==========================================

    console.log("AgriTechGrid website initialized successfully.");

});
