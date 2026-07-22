let slideIndex = 0;

function showSlide(index) {
    const slides = document.querySelector('.slider-slides');
    const totalSlides = document.querySelectorAll('.slider-slides img').length;

    if (index >= totalSlides) {
        slideIndex = 0;
    } else if (index < 0) {
        slideIndex = totalSlides - 1;
    } else {
        slideIndex = index;
    }

    slides.style.transform = `translateX(${-slideIndex * 100}%)`;
}

function moveSlide(step) {
    showSlide(slideIndex + step);
}

setInterval(() => {
    moveSlide(1);
}, 3000);
