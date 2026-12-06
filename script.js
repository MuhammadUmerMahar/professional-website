
/* =====================================
   1. CALCULATION FUNCTION
===================================== */

function calculateSum(value1, value2) {

    if (
        String(value1).trim() === "" ||
        String(value2).trim() === ""
    ) {
        return null;
    }

    const num1 = Number(value1);
    const num2 = Number(value2);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        return null;
    }

    return num1 + num2;
}


/* =====================================
   2. WEBSITE FUNCTIONALITY
===================================== */

if (typeof document !== "undefined") {

    // Select HTML elements
    const contactButton = document.getElementById("contactButton");
    const message = document.getElementById("message");

    // Contact button functionality
    if (contactButton && message) {
        contactButton.addEventListener("click", function () {
            message.textContent =
                "Thank you for your interest! We would love to hear from you.";
        });
    }

    // Navigation active state
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    // Footer year automation
    const footer = document.querySelector("footer p");

    if (footer) {
        const currentYear = new Date().getFullYear();

        footer.textContent =
            `© ${currentYear} TechNova. All rights reserved.`;
    }

    // Website loaded message
    console.log("TechNova website loaded successfully!");

    // Calculator functionality
    const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");
    const calculateButton = document.getElementById("calculateButton");
    const result = document.getElementById("result");

    if (num1Input && num2Input && calculateButton && result) {

        calculateButton.addEventListener("click", function () {

            const sum = calculateSum(
                num1Input.value,
                num2Input.value
            );

            if (sum === null) {
                result.textContent = "Please enter valid numbers.";
                return;
            }

            result.textContent = `The sum is: ${sum}`;

        });
    }
}


/* =====================================
   3. EXPORT FUNCTION FOR JASMINE TESTS
===================================== */

if (typeof module !== "undefined" && module.exports) {
    module.exports = { calculateSum };
}