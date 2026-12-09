// Contact Form Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();
        const feedback = document.getElementById("formFeedback");
        const submitButton = document.getElementById("submitButton");

        // Check that all fields are completed
        if (!firstName || !lastName || !email || !message) {
            feedback.textContent = "Please complete all fields.";
            feedback.className = "form-error";
            return;
        }

        // Check that the email address is valid
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            feedback.className = "form-error";
            return;
        }

        // Display a sending message
        feedback.textContent = "Sending your message...";
        feedback.className = "form-loading";
        submitButton.disabled = true;

        try {
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            // Display the result of the submission
            if (response.ok && result.success) {
                feedback.textContent = "Thank you, " + firstName + "! Your message has been sent successfully.";
                feedback.className = "form-success";
                contactForm.reset();
            } else {
                feedback.textContent = result.message || "Sorry, something went wrong. Please try again.";
                feedback.className = "form-error";
            }

        } catch (error) {
            feedback.textContent = "Unable to send your message. Please try again later.";
            feedback.className = "form-error";

        } finally {
            submitButton.disabled = false;
        }
    });
}

// Project Carousel Counter
const projectCarousel = document.getElementById("projectCarousel");

if (projectCarousel) {
    const currentProject = document.getElementById("currentProject");
    const totalProjects = document.getElementById("totalProjects");
    const projectSlides = projectCarousel.querySelectorAll(".carousel-item");

    // Display the total number of projects
    totalProjects.textContent = String(projectSlides.length).padStart(2, "0");

    // Update the counter when the slide changes
    projectCarousel.addEventListener("slid.bs.carousel", function(event) {
        const activeNumber = event.to + 1;
        currentProject.textContent = String(activeNumber).padStart(2, "0");
    });
}

// Back to Top Button
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    // Show the button when the user scrolls down
    window.addEventListener("scroll", function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

    // Scroll smoothly to the top when clicked
    backToTopButton.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
