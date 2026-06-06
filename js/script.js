// ================================
// EXPLORE NETHERLANDS JAVASCRIPT
// ================================

document.addEventListener("DOMContentLoaded", () => {

    initializeNavbar();
    initializeSmoothScrolling();
    initializeContactForm();
    initializeSearchBox();
    initializeScrollTopButton();
    initializeActiveLinks();
    initializeHeroAnimation();

});

// ================================
// STICKY NAVBAR EFFECT
// ================================

function initializeNavbar() {

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.boxShadow =
                "0 5px 25px rgba(0,0,0,0.12)";

            header.style.background = "#ffffff";

        } else {

            header.style.boxShadow =
                "0 2px 15px rgba(0,0,0,0.05)";
        }

    });

}

// ================================
// SMOOTH SCROLLING
// ================================

function initializeSmoothScrolling() {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function(e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            e.preventDefault();

            const target =
                document.querySelector(targetId);

            if (target) {

                window.scrollTo({

                    top: target.offsetTop - 70,
                    behavior: "smooth"

                });

            }

        });

    });

}

// ================================
// SEARCH VALIDATION
// ================================

function initializeSearchBox() {

    const searchButton =
        document.querySelector(".search-box button");

    if (!searchButton) return;

    searchButton.addEventListener("click", () => {

        const destination =
            document.querySelector(
                '.search-item input[type="text"]'
            );

        if (!destination.value.trim()) {

            alert(
                "Please enter a destination."
            );

            destination.focus();

            return;
        }

        alert(
            "Searching for trips to " +
            destination.value +
            "..."
        );

    });

}

// ================================
// CONTACT FORM VALIDATION
// ================================

function initializeContactForm() {

    const form =
        document.querySelector(".contact form");

    if (!form) return;

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        const inputs =
            form.querySelectorAll("input");

        const textarea =
            form.querySelector("textarea");

        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim();

        if (name.length < 2) {

            alert(
                "Please enter a valid name."
            );

            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert(
                "Please enter a valid email."
            );

            return;
        }

        if (textarea.value.trim().length < 10) {

            alert(
                "Please enter a longer message."
            );

            return;
        }

        alert(
            "Thank you! Your message has been sent successfully."
        );

        form.reset();

    });

}

// ================================
// SCROLL TO TOP BUTTON
// ================================

function initializeScrollTopButton() {

    const button =
        document.createElement("button");

    button.innerHTML = "↑";

    button.id = "scrollTopBtn";

    document.body.appendChild(button);

    button.style.position = "fixed";
    button.style.bottom = "30px";
    button.style.right = "30px";
    button.style.width = "50px";
    button.style.height = "50px";
    button.style.border = "none";
    button.style.borderRadius = "50%";
    button.style.background = "#1ec6d9";
    button.style.color = "white";
    button.style.fontSize = "22px";
    button.style.cursor = "pointer";
    button.style.display = "none";
    button.style.zIndex = "999";
    button.style.boxShadow =
        "0 5px 15px rgba(0,0,0,0.2)";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            button.style.display = "block";

        } else {

            button.style.display = "none";

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// ================================
// ACTIVE NAVIGATION LINKS
// ================================

function initializeActiveLinks() {

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 120;

            if (
                window.scrollY >= sectionTop
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active-link");

            const href =
                link.getAttribute("href");

            if (
                href === "#" + currentSection
            ) {

                link.classList.add(
                    "active-link"
                );

            }

        });

    });

}

// ================================
// HERO TEXT ANIMATION
// ================================

function initializeHeroAnimation() {

    const heading =
        document.querySelector(
            ".hero-content h1"
        );

    if (!heading) return;

    heading.style.opacity = "0";
    heading.style.transform =
        "translateY(30px)";

    setTimeout(() => {

        heading.style.transition =
            "all 1s ease";

        heading.style.opacity = "1";

        heading.style.transform =
            "translateY(0)";

    }, 300);

}

// ================================
// DESTINATION CARD HOVER EFFECT
// ================================

const cards =
    document.querySelectorAll(
        ".card, .explore-card"
    );

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition =
            "all .4s ease";

        card.style.transform =
            "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0) scale(1)";

    });

});

// ================================
// SIMPLE DESTINATION FILTER
// ================================

function filterDestinations(keyword) {

    const destinations =
        document.querySelectorAll(
            ".card, .explore-card"
        );

    destinations.forEach(card => {

        const title =
            card.querySelector("h3")
            .textContent
            .toLowerCase();

        if (
            title.includes(
                keyword.toLowerCase()
            )
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// Example:
// filterDestinations("Amsterdam");

// ================================
// CURRENT YEAR FOOTER
// ================================

const copyright =
    document.querySelector(
        ".copyright"
    );

if (copyright) {

    copyright.innerHTML =
        "© " +
        new Date().getFullYear() +
        " Explore Netherlands Tourism Board";

}