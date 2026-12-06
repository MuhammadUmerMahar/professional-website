
/* =====================================
   1. SELECT HTML ELEMENTS
===================================== */

const contactButton = document.getElementById("contactButton");
const message = document.getElementById("message");


/* =====================================
   2. CONTACT BUTTON FUNCTIONALITY
===================================== */

if (contactButton && message) {

    contactButton.addEventListener("click", function () {

        message.textContent =
            "Thank you for your interest! We would love to hear from you.";

    });

}


/* =====================================
   3. NAVIGATION ACTIVE STATE
===================================== */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* =====================================
   4. FOOTER YEAR AUTOMATION
===================================== */

const footer = document.querySelector("footer p");

if (footer) {

    const currentYear = new Date().getFullYear();

    footer.textContent =
        `© ${currentYear} TechNova. All rights reserved.`;

}


/* =====================================
   5. WEBSITE LOADED MESSAGE
===================================== */

console.log("TechNova website loaded successfully!");

