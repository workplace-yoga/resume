// ===============================
// MOBILE NAVIGATION
// ===============================

const nav = document.querySelector("nav");
const navList = document.querySelector("nav ul");

const menuButton = document.createElement("button");

menuButton.innerHTML = "☰";
menuButton.classList.add("menu-button");

nav.insertBefore(menuButton, navList);

menuButton.addEventListener("click", () => {
    navList.classList.toggle("active");
});


// ===============================
// CLOSE MOBILE MENU
// ===============================

const navLinks = document.querySelectorAll("nav ul a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        navList.classList.remove("active");
    });

});


// ===============================
// SMOOTH SCROLL
// ===============================

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

});


// ===============================
// TYPING EFFECT
// ===============================

const heroTitle = document.querySelector("#home h1");

const roles = [
    "T. YOGANANDA REDDY",
    "CYBERSECURITY STUDENT",
    "PENETRATION TESTER",
    "ETHICAL HACKING ENTHUSIAST"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        heroTitle.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typingEffect, 1500);

            return;
        }

    } else {

        heroTitle.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }

        }

    }

    setTimeout(
        typingEffect,
        deleting ? 60 : 100
    );
}

typingEffect();


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    "section, article"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add(
                    "show"
                );

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});


// ===============================
// BACK TO TOP BUTTON
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.classList.add("top-button");

document.body.appendChild(topButton);


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});


topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===============================
// PROJECT FILTER
// ===============================

const projectSection =
    document.querySelector("#projects");

const projectArticles =
    projectSection.querySelectorAll("article");

const filterContainer =
    document.createElement("div");

filterContainer.classList.add(
    "project-filters"
);

const allButton =
    document.createElement("button");

allButton.textContent = "All";

allButton.dataset.filter = "all";

filterContainer.appendChild(allButton);


const categories = [
    "Network Security",
    "Web Security",
    "C2"
];

categories.forEach(category => {

    const button =
        document.createElement("button");

    button.textContent = category;

    button.dataset.filter = category;

    filterContainer.appendChild(button);

});


projectSection.insertBefore(
    filterContainer,
    projectArticles[0]
);


// Add categories to projects

projectArticles[0].dataset.category =
    "Network Security";

projectArticles[1].dataset.category =
    "C2";

projectArticles[2].dataset.category =
    "Web Security";


// Filtering

const filterButtons =
    filterContainer.querySelectorAll("button");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter =
            button.dataset.filter;

        projectArticles.forEach(project => {

            if (
                filter === "all" ||
                project.dataset.category === filter
            ) {

                project.style.display = "block";

            } else {

                project.style.display = "none";

            }

        });

    });

});


// ===============================
// CURRENT YEAR
// ===============================

const footer =
    document.querySelector("footer");

const currentYear =
    new Date().getFullYear();

footer.querySelector("p").textContent =
    `© ${currentYear} T. Yogananda Reddy`;


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
    "%c YOGANANDA REDDY | CYBERSECURITY PORTFOLIO ",
    "font-size:16px;font-weight:bold;"
);

console.log(
    "Website initialized successfully."
);