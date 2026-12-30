document.addEventListener("DOMContentLoaded", () => {
    initHeroCarousel();
    initNavigation();
    initForms();
});

// Hero slider
function initHeroCarousel() {
    const heroSection = document.querySelector(".hero");
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");

    if (!slides.length) return;

    let currentIndex = 0;
    let slideTimer = null;
    const intervalTime = 5000;

    function goToSlide(index) {
        slides[currentIndex].classList.remove("active");
        if (dots[currentIndex]) {
            dots[currentIndex].classList.remove("active");
        }

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        if (dots[currentIndex]) {
            dots[currentIndex].classList.add("active");
        }
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function startTimer() {
        stopTimer();
        slideTimer = setInterval(nextSlide, intervalTime);
    }

    function stopTimer() {
        if (slideTimer) {
            clearInterval(slideTimer);
            slideTimer = null;
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
            startTimer();
        });
    });

    // Pause slider on hover or focus
    if (heroSection) {
        heroSection.addEventListener("mouseenter", stopTimer);
        heroSection.addEventListener("mouseleave", startTimer);
        heroSection.addEventListener("focusin", stopTimer);
        heroSection.addEventListener("focusout", (e) => {
            if (!heroSection.contains(e.relatedTarget)) {
                startTimer();
            }
        });
    }

    startTimer();
}

// Mobile menu & dropdowns
function initNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const dropdowns = document.querySelectorAll(".dropdown");

    function closeDropdowns() {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove("open");
            const toggle = dropdown.querySelector("a");
            const menu = dropdown.querySelector(".dropdown-menu");
            if (toggle) toggle.setAttribute("aria-expanded", "false");
            if (menu) menu.classList.remove("open");
        });
    }

    function closeMobileMenu() {
        if (!menuToggle || !navLinks) return;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
        closeDropdowns();
    }

    function toggleMobileMenu() {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("open");
        document.body.classList.toggle("menu-open");
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });
    }

    // Toggle dropdown on mobile click
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector("a");
        const menu = dropdown.querySelector(".dropdown-menu");

        if (toggle && menu) {
            toggle.addEventListener("click", (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();

                    const isOpen = dropdown.classList.contains("open");
                    closeDropdowns();

                    if (!isOpen) {
                        dropdown.classList.add("open");
                        menu.classList.add("open");
                        toggle.setAttribute("aria-expanded", "true");
                    }
                }
            });
        }
    });

    // Close menu when clicking navigation links
    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", (e) => {
                const isDropdownToggle = e.target.closest(".dropdown > a");
                if (isDropdownToggle && window.innerWidth <= 768) {
                    return;
                }
                closeMobileMenu();
            });
        });
    }

    // Close menus on outside click
    document.addEventListener("click", (e) => {
        const clickedInsideNav = navLinks && navLinks.contains(e.target);
        const clickedToggle = menuToggle && menuToggle.contains(e.target);
        const clickedInsideDropdown = Array.from(dropdowns).some(d => d.contains(e.target));

        if (!clickedInsideDropdown) {
            closeDropdowns();
        }

        if (navLinks && navLinks.classList.contains("open") && !clickedInsideNav && !clickedToggle) {
            closeMobileMenu();
        }
    });

    // Close menus on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeDropdowns();
            closeMobileMenu();
        }
    });
}

// Form validation & submission
function initForms() {
    const admissionForm = document.getElementById("admissions-form");
    const contactForm = document.getElementById("inquiry-form");

    function setupForm(form, successMessage) {
        if (!form) return;

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            alert(successMessage);
            form.reset();
        });
    }

    setupForm(admissionForm, "Your application form has been validated successfully. This demo template does not include a backend submission service.");
    setupForm(contactForm, "Your message form has been submitted successfully in this demo. A backend service would be required for real delivery.");
}