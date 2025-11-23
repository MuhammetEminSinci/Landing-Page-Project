function scrollToSection() {
    document.getElementById("features").scrollIntoWiew({ behavior: "smooth" });
}

// Scroll animation
const boxes = document.querySelectorAll('.box');
window.addEventListener('scroll', () => {
    boxes.forEach(box => {
        const rect = box.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
            box.style.transition = "0.6s";
        }
    });
});