//Lucide icons initialize karein
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }
});

// 1. Mobile Menu Toggle (Drawer)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = document.getElementById("menuIcon");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    
    // Toggle menu icon between burger and cross
    const isOpen = navLinks.classList.contains("open");
    menuToggle.innerHTML = isOpen 
      ? '<i data-lucide="x"></i>' 
      : '<i data-lucide="menu"></i>';
    
    if (window.lucide) lucide.createIcons();
  });

  // Link click hone par mobile menu automatically close ho jaye
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.innerHTML = '<i data-lucide="menu"></i>';
      if (window.lucide) lucide.createIcons();
    });
  });
}

// 2. Typewriter Effect
const words = ["Youtuber", "Trainer", "Developer", "Designer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeTarget = document.getElementById("typewriter");

function typeEffect() {
  if (!typeTarget) return;

  const currentWord = words[wordIndex];
  if (isDeleting) {
    typeTarget.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typeTarget.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}
typeEffect();

// 3. Tab Switching (About Section)
function openTab(event, tabId) {
  const contents = document.querySelectorAll(".tab-content");
  const buttons = document.querySelectorAll(".tab-btn");

  contents.forEach(content => content.classList.remove("active"));
  buttons.forEach(btn => btn.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  event.currentTarget.classList.add("active");
}

// 4. Projects Slider Logic
const projects = [
  {
    num: "01",
    title: "FullStack Thread Clone",
    desc: "A fully responsive social thread clone with modern UI, post creation, nested comments, and user authentication.",
    tech: "MongoDB, Express, React, Node",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    num: "02",
    title: "SAAS Canva Website",
    desc: "A modern design platform enabling users to create graphics with customizable templates, canvas editing, and direct asset exports.",
    tech: "Next.js, Tailwind, Strapi",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  }
];

let currentProject = 0;

function renderProject() {
  const p = projects[currentProject];
  const container = document.getElementById("projectContainer");
  if (!container) return;

  container.innerHTML = `
    <div class="project-left">
      <div class="project-num">${p.num}</div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="project-tech">${p.tech}</div>
      <div class="project-actions">
        <a href="#" class="social-btn"><i data-lucide="arrow-up-right"></i></a>
        <a href="#" class="social-btn"><i data-lucide="github"></i></a>
      </div>
    </div>
    <div class="project-right">
      <img src="${p.img}" alt="${p.title}">
    </div>
  `;

  if (window.lucide) {
    lucide.createIcons();
  }
}

function nextProject() {
  currentProject = (currentProject + 1) % projects.length;
  renderProject();
}

function prevProject() {
  currentProject = (currentProject - 1 + projects.length) % projects.length;
  renderProject();
}

renderProject();

// 5. Contact Form Handler
function handleFormSubmit(e) {
  e.preventDefault();
  alert("Shukriya! Aapka message bhej diya gaya hai.");
  e.target.reset();
}