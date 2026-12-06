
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


/* =====================================
   6. SAFE NUMBER CONVERSION
===================================== */

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const calculateButton = document.getElementById("calculateButton");
const result = document.getElementById("result");

if (num1Input && num2Input && calculateButton && result) {

    calculateButton.addEventListener("click", function () {

        const value1 = Number(num1Input.value);
        const value2 = Number(num2Input.value);

        if (
            num1Input.value.trim() === "" ||
            num2Input.value.trim() === "" ||
            !Number.isFinite(value1) ||
            !Number.isFinite(value2)
        ) {
            result.textContent = "Please enter valid numbers.";
            return;
        }

        const sum = value1 + value2;

        result.textContent = `The sum is: ${sum}`;

    });

}
