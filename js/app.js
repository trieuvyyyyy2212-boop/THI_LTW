function changeImage(img) {
    document.getElementById("bigImage").src = img.src;
}

// Intersection Observer cho animation
const items = document.querySelectorAll('.fade-item');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('show');
        }
    });
});

items.forEach(i => observer.observe(i));
