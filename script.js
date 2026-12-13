
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

// Select menu elements
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close mobile menu
if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================
   2. DARK / LIGHT THEME
========================================= */

// Select theme button
const themeToggle = document.querySelector(".theme-toggle");

// Get saved theme
const savedTheme = localStorage.getItem("noor-portfolio-theme");

// Set initial theme
if (savedTheme === "light") {

    document.body.classList.add("light-theme");

}

// Update theme icon
function updateThemeIcon() {

    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

}

// Show correct icon on page load
updateThemeIcon();

// Change theme on click
if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        // Save selected theme
        localStorage.setItem(
            "noor-portfolio-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();

    });

}


/* =========================================
   3. TYPING ANIMATION
========================================= */

// Select typing text element
const typingText = document.querySelector(".typing-text");

// Text options
const roles = [
    "HTML & CSS",
    "JavaScript",
    "Responsive Websites",
    "Frontend Development"
];

// Animation variables
let roleIndex = 0;
let charIndex = 0;
let deleting = false;


// Typing animation function
function typeAnimation() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    // Add or remove characters
    charIndex += deleting ? -1 : 1;

    typingText.textContent = currentRole.substring(
        0,
        charIndex
    );

    // Animation speed
    let speed = deleting ? 45 : 90;

    // When typing is complete
    if (!deleting && charIndex === currentRole.length) {

        deleting = true;

        speed = 1200;

    }

    // When deleting is complete
    else if (deleting && charIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 350;

    }

    // Repeat animation
    window.setTimeout(typeAnimation, speed);

}

// Start animation
if (typingText) {

    typeAnimation();

}


/* =========================================
   4. SCROLL REVEAL ANIMATION
========================================= */

// Reveal hidden elements when scrolling
function observeRevealElements() {

    const revealElements = document.querySelectorAll(
        ".reveal:not(.show)"
    );

    // Browser compatibility
    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {

            element.classList.add("show");

        });

        return;

    }

    // Create observer
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    currentObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    // Observe all reveal elements
    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================
   5. ACTIVE NAVIGATION ON SCROLL
========================================= */

// Select page sections
const sections = document.querySelectorAll(
    "main section[id]"
);

// Select navigation links
const navItems = document.querySelectorAll(
    ".nav-link"
);

// Observe sections while scrolling
if (
    "IntersectionObserver" in window &&
    sections.length &&
    navItems.length
) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navItems.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            `#${entry.target.id}`;

                        link.classList.toggle(
                            "active",
                            isActive
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    // Observe every section
    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* =========================================
   6. CURRENT YEAR
========================================= */

// Select footer year
const currentYear = document.querySelector("#current-year");

// Automatically update year
if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   7. STARTUP
========================================= */

// Start scroll reveal
observeRevealElements();

// Console messages
console.log("Noor's portfolio loaded successfully!");

console.log("All JavaScript features are ready!");
