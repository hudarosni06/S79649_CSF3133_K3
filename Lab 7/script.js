document.addEventListener("DOMContentLoaded", function () {

    // --- 4. Automatic Slideshow Logic ---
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
        setTimeout(showSlides, 3000); // Change image every 3 seconds
    }
    showSlides();

    // --- 6. Progress Bar Logic ---
    const progressBar = document.getElementById("progress-bar");
    const increaseButton = document.getElementById("increase-progress");
    const resetButton = document.getElementById("reset-progress");
    let progress = 0;

    increaseButton.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
            progressBar.textContent = progress + "%";
        } else {
            alert("Congratulations! You've reached 100% of your 2026 travel goal!");
        }
    });

    resetButton.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressBar.textContent = "0%";
    });

    // --- 7. Collapsible Section Logic ---
    const collapsibleButtons = document.querySelectorAll(".collapsible");
    collapsibleButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

});