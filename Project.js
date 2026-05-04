let progress = 0;
const fill = document.querySelector(".progress-fill");
const text = document.getElementById("progress-text");

function updateProgress() {
    progress += 1;
    if (progress > 100) progress = 0;

    fill.style.width = progress + "%";
    text.innerText = progress + "% of daily goal completed";
}

setInterval(updateProgress, 120);

/* CAROUSEL */
let index = 0;
const track = document.getElementById("track");
const images = track.children;
const dotsContainer = document.getElementById("dots");

for (let i = 0; i < images.length; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll(".dot");

function updateDots() {
    dots.forEach(dot => dot.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
}

function showSlide() {
    track.style.transform = `translateX(${-index * 100}%)`;
    updateDots();
}

function moveSlide(direction) {
    index += direction;

    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;

    showSlide();
}

function goToSlide(i) {
    index = i;
    showSlide();
}

setInterval(() => {
    moveSlide(1);
}, 4000);

let startX = 0;

track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

track.addEventListener("touchend", (e) => {
    let endX = e.changedTouches[0].clientX;

    if (startX > endX + 50) moveSlide(1);
    else if (startX < endX - 50) moveSlide(-1);
});

showSlide();

/* LOADER */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.display = "none";
    }, 3000);
});

/* SCROLL ANIMATION */
const elements = document.querySelectorAll(".section, .card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 });

elements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

const text = "Computer Project 9C";
let i = 0;

function typeWriter() {
    const target = document.getElementById("typewriter");

    if (i < text.length) {
        target.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 120);
    }
}

window.addEventListener("load", () => {
    typeWriter();

    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 3600);
});
const text = "Computer Project 9C";
let i = 0;

function typeWriter() {
    const target = document.getElementById("typewriter");

    if (i < text.length) {
        target.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 120);
    }
}

window.addEventListener("load", () => {
    typeWriter();
});