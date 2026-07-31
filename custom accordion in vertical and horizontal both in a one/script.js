// Elements
const panels = document.querySelectorAll(".custom-panel");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const progress = document.querySelector(".progress");
let currentIndex = 0;

// Show Slide
function showSlide(index) {
    // Loop
    if (index < 0) {
        index = panels.length - 1;
    }
    if (index >= panels.length) {
        index = 0;
    }
    currentIndex = index;

    // Remove Active Classes
    panels.forEach(panel => {
        panel.classList.remove("active");
        const icon = panel.querySelector(".custom-tab-icon i");
        icon.classList.remove("fa-minus");
        icon.classList.add("fa-plus");
    });

    // Active Panel (expands in its own left/center/right slot)
    panels[currentIndex].classList.add("active");
    const activeIcon = panels[currentIndex].querySelector(".custom-tab-icon i");
    activeIcon.classList.remove("fa-plus");
    activeIcon.classList.add("fa-minus");

    // Progress Bar
    const percent = ((currentIndex + 1) / panels.length) * 100;
    progress.style.width = percent + "%";
}

// Tab Click (click anywhere on the collapsed tab strip)
panels.forEach((panel, index) => {
    const tab = panel.querySelector(".custom-tab");
    tab.addEventListener("click", () => {
        if (currentIndex === index) return;
        showSlide(index);
    });
});

// Next Button
nextBtn.addEventListener("click", () => {
    showSlide(currentIndex + 1);
});

// Previous Button
prevBtn.addEventListener("click", () => {
    showSlide(currentIndex - 1);
});

// Keyboard Navigation
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
        showSlide(currentIndex + 1);
    }
    if (e.key === "ArrowLeft") {
        showSlide(currentIndex - 1);
    }
});

// Initialize
showSlide(0);
