document.addEventListener("DOMContentLoaded", function () {

    // ==========================================================================
    // 1. Automatic Slideshow
    // ==========================================================================
    let slideIndex = 0;

    function showSlides() {
        const slides = document.getElementsByClassName("slide");
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }
        if (slides.length > 0) {
            slides[slideIndex - 1].style.display = "block";
        }
        setTimeout(showSlides, 3000);
    }
    showSlides();

    // ==========================================================================
    // 2. Part 2 (Step 6): Volunteer Registration Progress Bar
    // ==========================================================================
    let progress = 0;
    const progressBar = document.getElementById("bar");
    const joinBtn = document.getElementById("join");
    const resetBtn = document.getElementById("reset");
    const fullMessage = document.getElementById("full-message");

    // Increase progress by 10% per click, display percentage, and lock at 100%
    joinBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
            progressBar.textContent = progress + "%";
        }
        if (progress === 100) {
            fullMessage.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    });

    // Reset progress back to 0%, clear message, and re-enable Join button
    resetBtn.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressBar.textContent = "0%";
        fullMessage.textContent = "";
        joinBtn.disabled = false;
    });

    // ==========================================================================
    // 3. Part 2 (Step 7): Independent Collapsible FAQ Sections
    // ==========================================================================
    const collapsibleButtons = document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const panel = this.nextElementSibling;
            if (panel.style.display === "block") {
                panel.style.display = "none";
            } else {
                panel.style.display = "block";
            }
        });
    });

});