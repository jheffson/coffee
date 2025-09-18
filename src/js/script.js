const header = document.getElementById('header-wrapper');
const bookMenu = document.querySelector('.book-menu');
window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            header.style.display = 'none';
        } else {
            header.style.display = 'flex';
        }
    });
}, { threshold: 0.4});

observer.observe(bookMenu);