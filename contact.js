
// Initialize EmailJS
emailjs.init({
    publicKey: "TyaLe4cX5xUU0KJa4"
});

// Get HTML elements
const form = document.getElementById("contact-form");
const button = document.getElementById("send-button");
const status = document.getElementById("form-status");

// Handle form submission
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Show loading state
    button.disabled = true;
    button.textContent = "Sending...";
    status.textContent = "";

    try {

        // Send email using EmailJS
        const response = await emailjs.sendForm(
            "service_y35t0sd",
            "template_8cygrsk",
    form
);

console.log("EMAILJS SUCCESS:", response.status, response.text);

        // Success message
        status.textContent =
            "Your message has been sent successfully!";

        status.style.color = "green";

        // Clear form
        form.reset();

    } catch (error) {

        // Error message
        console.error("EmailJS error:", error);

        status.textContent =
            "Something went wrong. Please try again.";

        status.style.color = "red";

    } finally {

        // Reset button
        button.disabled = false;
        button.textContent = "Send Message";

    }

});
