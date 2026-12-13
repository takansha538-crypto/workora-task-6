
// Get form elements
const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const successMessage = document.getElementById("successMessage");

// Show error message
function showError(input, message) {

    const errorElement = document.getElementById(
        input.id + "Error"
    );

    errorElement.textContent = message;

    input.classList.add("invalid");
    input.classList.remove("valid");

    input.setAttribute("aria-invalid", "true");
}

// Show valid field
function showSuccess(input) {

    const errorElement = document.getElementById(
        input.id + "Error"
    );

    errorElement.textContent = "";

    input.classList.remove("invalid");
    input.classList.add("valid");

    input.setAttribute("aria-invalid", "false");
}

// Validate name
function validateName() {

    const name = nameInput.value.trim();

    if (name === "") {
        showError(nameInput, "Please enter your name.");
        return false;
    }

    if (name.length < 3) {
        showError(nameInput, "Name must contain at least 3 characters.");
        return false;
    }

    showSuccess(nameInput);
    return true;
}

// Validate email
function validateEmail() {

    const email = emailInput.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        showError(emailInput, "Please enter your email address.");
        return false;
    }

    if (!emailPattern.test(email)) {
        showError(emailInput, "Please enter a valid email address.");
        return false;
    }

    showSuccess(emailInput);
    return true;
}

// Validate subject
function validateSubject() {

    const subject = subjectInput.value.trim();

    if (subject === "") {
        showError(subjectInput, "Please enter a subject.");
        return false;
    }

    if (subject.length < 3) {
        showError(subjectInput, "Subject must contain at least 3 characters.");
        return false;
    }

    showSuccess(subjectInput);
    return true;
}

// Validate message
function validateMessage() {

    const message = messageInput.value.trim();

    if (message === "") {
        showError(messageInput, "Please enter your message.");
        return false;
    }

    if (message.length < 10) {
        showError(messageInput, "Message must contain at least 10 characters.");
        return false;
    }

    showSuccess(messageInput);
    return true;
}

// Validate all fields when submitting
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    successMessage.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (
        isNameValid &&
        isEmailValid &&
        isSubjectValid &&
        isMessageValid
    ) {

        successMessage.textContent =
            "Your form has been validated successfully!";

        alert("Thank you! Your form is valid.");

        contactForm.reset();

        // Remove previous validation styles
        document.querySelectorAll(".form-group input, .form-group textarea")
            .forEach(input => {
                input.classList.remove("valid", "invalid");
                input.removeAttribute("aria-invalid");
            });

    } else {

        // Focus on the first field with an error
        const firstInvalid = contactForm.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});

// Clear errors when the user edits a field
[nameInput, emailInput, subjectInput, messageInput]
    .forEach(input => {

        input.addEventListener("input", function () {

            if (input.classList.contains("invalid")) {

                const errorElement = document.getElementById(
                    input.id + "Error"
                );

                errorElement.textContent = "";

                input.classList.remove("invalid");

                input.removeAttribute("aria-invalid");
            }

            successMessage.textContent = "";
        });
    });
