// Siddhant Gupta - Maths Tutor website script

document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navList = document.getElementById("nav-links");
    const navLinks = document.querySelectorAll(".nav-link");
    const allMenuLinks = document.querySelectorAll("#nav-links a");
    const sections = document.querySelectorAll("main section");

    // Mobile menu toggle
    function closeMenu() {
        navList.classList.remove("open");
        menuToggle.textContent = "Menu";
    }

    menuToggle.addEventListener("click", function () {
        navList.classList.toggle("open");
        if (navList.classList.contains("open")) {
            menuToggle.textContent = "Close";
        } else {
            menuToggle.textContent = "Menu";
        }
    });

    for (const link of allMenuLinks) {
        link.addEventListener("click", closeMenu);
    }

    // Active link highlighting + header shadow on scroll
    function updateActiveLink() {
        const position = window.scrollY + header.offsetHeight + 40;
        let currentId = "home";

        for (const section of sections) {
            if (position >= section.offsetTop) {
                currentId = section.id;
            }
        }

        const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
        if (nearBottom) {
            currentId = "contact";
        }

        for (const link of navLinks) {
            if (link.hash === "#" + currentId) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        }

        if (window.scrollY > 10) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();

    // ---------- Student Assessment Form ----------
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const submitButton = document.getElementById("form-submit");

    const contactInput = document.getElementById("contact-number");
    const classInput = document.getElementById("student-class");
    const marksInput = document.getElementById("marks");
    const percentInput = document.getElementById("percentage");
    const subjectBoxes = document.querySelectorAll(".subject-box");

    const contactError = document.getElementById("contact-error");
    const classError = document.getElementById("class-error");
    const marksError = document.getElementById("marks-error");
    const percentError = document.getElementById("percentage-error");
    const subjectError = document.getElementById("subject-error");

    const mobilePattern = /^[6-9]\d{9}$/;

    // Shows an inline message and tells the browser to block submission while it is set
    function setFieldError(input, errorBox, message) {
        errorBox.textContent = message;
        input.setCustomValidity(message);
        if (message.length > 0) {
            input.classList.add("input-invalid");
        } else {
            input.classList.remove("input-invalid");
        }
    }

    function validateContact() {
        const value = contactInput.value.trim();
        if (value.length === 0) {
            setFieldError(contactInput, contactError, "Please enter the parent / student contact number.");
        } else if (!mobilePattern.test(value)) {
            setFieldError(contactInput, contactError, "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.");
        } else {
            setFieldError(contactInput, contactError, "");
        }
    }

    function validateClass() {
        const raw = classInput.value.trim();
        const value = parseInt(raw, 10);
        if (raw.length === 0) {
            setFieldError(classInput, classError, "Please enter the class: 9, 10, 11 or 12.");
        } else if (String(value) !== raw || value < 9 || value > 12) {
            setFieldError(classInput, classError, "Class must be a whole number from 9 to 12.");
        } else {
            setFieldError(classInput, classError, "");
        }
    }

    function validateRange(input, errorBox, label) {
        const raw = input.value.trim();
        const value = parseFloat(raw);
        if (raw.length === 0) {
            setFieldError(input, errorBox, "Please enter the " + label + ".");
        } else if (isNaN(value) || value < 0 || value > 100) {
            setFieldError(input, errorBox, label + " must be between 0 and 100.");
        } else {
            setFieldError(input, errorBox, "");
        }
    }

    function validateSubjects(showMessage) {
        let anyChecked = false;
        for (const box of subjectBoxes) {
            if (box.checked) {
                anyChecked = true;
            }
        }
        if (anyChecked) {
            subjectBoxes[0].setCustomValidity("");
            subjectError.textContent = "";
        } else {
            subjectBoxes[0].setCustomValidity("Please select at least one subject to study.");
            if (showMessage) {
                subjectError.textContent = "Please select at least one subject to study.";
            }
        }
    }

    contactInput.addEventListener("input", validateContact);
    classInput.addEventListener("input", validateClass);

    // Auto-fill percentage from marks out of 100 (percentage stays editable)
    marksInput.addEventListener("input", function () {
        validateRange(marksInput, marksError, "Maths marks");
        const marks = parseFloat(marksInput.value);
        if (!isNaN(marks) && marks >= 0 && marks <= 100) {
            percentInput.value = marksInput.value;
            validateRange(percentInput, percentError, "Maths percentage");
        }
    });

    percentInput.addEventListener("input", function () {
        validateRange(percentInput, percentError, "Maths percentage");
    });

    for (const box of subjectBoxes) {
        box.addEventListener("click", function () {
            validateSubjects(true);
        });
    }

    // Blocks submission until a subject is chosen
    validateSubjects(false);

    // Runs every check before the browser decides whether to submit
    submitButton.addEventListener("click", function () {
        validateContact();
        validateClass();
        validateRange(marksInput, marksError, "Maths marks");
        validateRange(percentInput, percentError, "Maths percentage");
        validateSubjects(true);

        if (form.checkValidity()) {
            status.textContent = "";
        } else {
            status.classList.remove("success");
            status.classList.add("error");
            status.textContent = "Please correct the highlighted fields and fill in every required field.";
        }
    });

    // Fires only when every field is valid: the mailto action then opens the email app with all details
    form.addEventListener("submit", function () {
        const studentName = document.getElementById("student-name").value.trim();
        status.classList.remove("error");
        status.classList.add("success");
        status.textContent = "Thank you, " + studentName + "! Your email app is opening with all the details. Please press Send to share them with Siddhant sir.";
    });
});