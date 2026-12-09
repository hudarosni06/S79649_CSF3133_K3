document.addEventListener("DOMContentLoaded", function () {

    // ==========================================================================
    // 1. Coach Contact Button Interaction
    // ==========================================================================
    const contactBtn = document.getElementById("contact-coach-btn");
    contactBtn.addEventListener("click", function () {
        alert("Reach Coach Huros Danieyy at danieeyyy.kampusfit@umt.edu.my");
    });

    // ==========================================================================
    // 2. Dynamic Form Completion Progress Bar (+25% per filled field)
    // ==========================================================================
    const trackedFields = document.querySelectorAll(".track-field");
    const progressBar = document.getElementById("form-progress");
    const readyMessage = document.getElementById("ready-message");
    const membershipForm = document.getElementById("membership-form");

    function updateFormProgress() {
        let filledCount = 0;

        // Count how many of the 4 required fields contain non-empty values
        trackedFields.forEach(function (field) {
            if (field.value.trim() !== "") {
                filledCount++;
            }
        });

        // Each filled field adds 25% (4 fields * 25% = 100%)
        const percentage = filledCount * 25;
        progressBar.style.width = percentage + "%";
        progressBar.textContent = percentage + "%";

        // Display "Ready to submit!" only when all 4 fields reach 100%
        if (percentage === 100) {
            readyMessage.textContent = "Ready to submit!";
        } else {
            readyMessage.textContent = "";
        }
    }

    // Listen for typing ('input') and dropdown selection ('change')
    trackedFields.forEach(function (field) {
        field.addEventListener("input", updateFormProgress);
        field.addEventListener("change", updateFormProgress);
    });

    // Handle form submission
    membershipForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Welcome to KampusFit! Your membership registration has been received.");
        membershipForm.reset();
        updateFormProgress();
    });

});