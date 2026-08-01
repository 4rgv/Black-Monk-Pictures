/* ==========================================
   BLACK MONK PICTURES
   Premium Infinite Poster Slider
========================================== */

const slider = document.querySelector(".slide-track");

if (slider) {

    // Pause animation on hover
    slider.addEventListener("mouseenter", () => {
        slider.style.animationPlayState = "paused";
    });

    slider.addEventListener("mouseleave", () => {
        slider.style.animationPlayState = "running";
    });

    // Touch support for mobile
    let startX = 0;

    slider.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        slider.style.animationPlayState = "paused";
    });

    slider.addEventListener("touchend", () => {
        slider.style.animationPlayState = "running";
    });

    // Mouse wheel horizontal scroll
    slider.addEventListener("wheel", (e) => {

        e.preventDefault();

        slider.scrollLeft += e.deltaY;

    }, { passive: false });

}