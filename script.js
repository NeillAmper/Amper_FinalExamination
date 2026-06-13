document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll(".carousel-slide");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");
    let currentIdx = 0;

    if(slides.length === 0) return;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        
        if (index >= slides.length) {
            currentIdx = 0;
        } else if (index < 0) {
            currentIdx = slides.length - 1;
        } else {
            currentIdx = index;
        }
        
        slides[currentIdx].classList.add("active");
    }

    prevBtn.addEventListener("click", function() {
        showSlide(currentIdx - 1);
    });

    nextBtn.addEventListener("click", function() {
        showSlide(currentIdx + 1);
    });
});