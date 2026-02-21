const header = document.getElementById("mainHeader");
const heroLogo = document.getElementById("heroLogo");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const floatingContainer = document.getElementById("floatingContainer");

const words = [
  "Infrastructure",
  "Innovation",
  "Nation Building",
  "High Strength Alloys",
  "Made in India",
  "Sustainability",
  "Structural Steel",
  "Engineering Excellence",
  "Industrial Growth",
  "Precision Rolling"
];

/* Create Floating Words */
words.forEach(word => {
  const span = document.createElement("span");
  span.classList.add("floating-text");
  span.innerText = word;

  randomPosition(span);
  floatingContainer.appendChild(span);

  setInterval(() => randomPosition(span), 4000);
});

/* Random Position Function */
function randomPosition(element) {
  const x = Math.random() * 80;
  const y = Math.random() * 80;

  element.style.left = `${x}%`;
  element.style.top = `${y}%`;
}

/* Scroll Effect FIXED */
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY;

  if (scrollPosition > window.innerHeight * 0.7) {
    header.classList.add("scrolled");
    heroLogo.classList.add("shrink");
  } else {
    header.classList.remove("scrolled");
    heroLogo.classList.remove("shrink");
  }
});

/* Mobile Toggle */
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
/* STORIES SCROLL REVEAL */

const storiesSection = document.querySelector(".stories-section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      storiesSection.classList.add("reveal");
    }
  });
}, {
  threshold: 0.4
});

observer.observe(storiesSection);
/* ABOUT SECTION SCROLL REVEAL */

const aboutSection = document.querySelector(".about-section");

const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      aboutSection.classList.add("reveal");
    }
  });
}, {
  threshold: 0.4
});

aboutObserver.observe(aboutSection);
/* WHAT'S HAPPENING SCROLL REVEAL */

const happeningSection = document.querySelector(".happening-section");

const happeningObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      happeningSection.classList.add("reveal");
    }
  });
}, {
  threshold: 0.3
});

happeningObserver.observe(happeningSection);
/* PRODUCTS SLIDER */
const slides = document.querySelectorAll(".product-slide");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");
const productsSection = document.querySelector(".products-section");

let currentIndex = 0;
let sectionVisible = false;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

/* Scroll Trigger */

const productsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !sectionVisible) {
      sectionVisible = true;
      showSlide(currentIndex);
    }
  });
}, {
  threshold: 0.5
});

productsObserver.observe(productsSection);

/* Navigation */

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= slides.length) currentIndex = 0;
  showSlide(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = slides.length - 1;
  showSlide(currentIndex);
});
/* PROJECT SECTION SCROLL REVEAL */

const projectSection = document.querySelector(".projects-section");

const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      projectSection.classList.add("reveal");
    }
  });
}, {
  threshold: 0.4
});

projectObserver.observe(projectSection);
/* FAQ ACCORDION */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const button = item.querySelector(".faq-question");

  button.addEventListener("click", () => {

    const isActive = item.classList.contains("active");

    faqItems.forEach(i => i.classList.remove("active"));

    if (!isActive) {
      item.classList.add("active");
    }

  });

});
const storyCards = document.querySelectorAll(".story-card");

const storyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = Array.from(storyCards).indexOf(entry.target);
      entry.target.style.transitionDelay = `${index * 0.1}s`;
      entry.target.classList.add("reveal");
    }
  });
}, {
  threshold: 0.2
});

storyCards.forEach(card => {
  storyObserver.observe(card);
});