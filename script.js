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

 
/* ABOUT SECTION SCROLL REVEAL */

 
/* WHAT'S HAPPENING SCROLL REVEAL */

 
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
/* STORIES PAGE ANIMATION (LOAD + SCROLL) */
/* ================= GLOBAL SCROLL REVEAL (WITH REVERSE) ================= */

const revealSections = document.querySelectorAll(
  ".stories-section, .about-section, .happening-section, .projects-section"
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
    } else {
      entry.target.classList.remove("reveal"); // <-- THIS enables reverse
    }

  });
}, {
  threshold: 0.35
});

revealSections.forEach(section => {
  revealObserver.observe(section);
});
/* ================= STORY GRID REVEAL WITH REVERSE ================= */

const storyCards = document.querySelectorAll(".story-card");

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
    } else {
      entry.target.classList.remove("reveal"); // reverse on scroll up
    }

  });
}, {
  threshold: 0.2
});

storyCards.forEach(card => {
  cardObserver.observe(card);
});
/* ================= SINGLE STORY HERO REVEAL ================= */

const storyHero = document.querySelector(".story-hero");

if (storyHero) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      } else {
        entry.target.classList.remove("reveal");
      }

    });
  }, {
    threshold: 0.3
  });

  heroObserver.observe(storyHero);
}
/* ================= PROJECT IMAGE MODAL ================= */

const projectLinks = document.querySelectorAll(".project-link");
const projectModal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.querySelector(".modal-backdrop");

projectLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const imageSrc = link.getAttribute("data-image");
    modalImage.src = imageSrc;

    projectModal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent scroll
  });
});

function closeModal() {
  projectModal.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});
