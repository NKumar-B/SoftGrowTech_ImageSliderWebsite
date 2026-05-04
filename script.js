// ----------------- Dynamic Scroll Spy / Active Highlighting -----------------
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Matches where the user is looking
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            navLinks.forEach(link => {
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// Maintain standard behavior for direct click interactions
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        navLinks.forEach(item => item.classList.remove('active'));
        e.target.classList.add('active');
    });
});


// ----------------- Theme Switch Management -----------------
const toggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'dark';

document.documentElement.setAttribute('data-theme', currentTheme);

toggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});


// ----------------- About Image Continuous Hover Scroll -----------------
const aboutImgBox = document.getElementById('about-carousel');
const aboutTrack = document.getElementById('about-track');

let aboutAnimationId;
let aboutCurrentOffset = 0;
const scrollSpeed = 0.08;
let isHovered = false;

function scrollCarousel() {
    if (!isHovered) return;

    aboutCurrentOffset += scrollSpeed;
    if (aboutCurrentOffset >= 80) { 
        aboutCurrentOffset = 0;
    }

    aboutTrack.style.transform = `translateX(-${aboutCurrentOffset}%)`;
    aboutAnimationId = requestAnimationFrame(scrollCarousel);
}

aboutImgBox.addEventListener('mouseenter', () => {
    isHovered = true;
    aboutAnimationId = requestAnimationFrame(scrollCarousel);
});

aboutImgBox.addEventListener('mouseleave', () => {
    isHovered = false;
    cancelAnimationFrame(aboutAnimationId);
});


// ----------------- Services Category Sub-Sliders -----------------
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach((card) => {
    const track = card.querySelector('.service-track');
    const nextBtn = card.querySelector('.srv-next');
    const prevBtn = card.querySelector('.srv-prev');
    const sliderBox = card.querySelector('.service-slider');
    
    const totalImages = 6;
    let index = parseInt(sliderBox.getAttribute('data-index')) || 0;

    function moveTrack() {
        const translatePercent = -(index * (100 / totalImages));
        track.style.transform = `translateX(${translatePercent}%)`;
        sliderBox.setAttribute('data-index', index);
    }

    nextBtn.addEventListener('click', () => {
        index = (index === totalImages - 1) ? 0 : index + 1;
        moveTrack();
    });

    prevBtn.addEventListener('click', () => {
        index = (index === 0) ? totalImages - 1 : index - 1;
        moveTrack();
    });
});


// ----------------- Main Hero Image Slider -----------------
const wrapper = document.getElementById('slider-wrapper');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const dotsContainer = document.getElementById('dots');
const sliderContainer = document.getElementById('slider');

let currentIndex = 0;
let slideInterval;
const intervalTime = 5000; 

slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateSlider() {
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === currentIndex);
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
    });
}

function nextSlide() {
    currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
    updateSlider();
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
});

function startTimer() {
    slideInterval = setInterval(nextSlide, intervalTime);
}

function stopTimer() {
    clearInterval(slideInterval);
}

function resetTimer() {
    stopTimer();
    startTimer();
}

sliderContainer.addEventListener('mouseenter', stopTimer);
sliderContainer.addEventListener('mouseleave', startTimer);

startTimer();