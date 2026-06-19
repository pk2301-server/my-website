/* ==========================================
   PREMIUM LOADER
========================================== */

window.addEventListener("load", () => {

    gsap.to("#loader h1", {
        y: -50,
        opacity: 0,
        duration: 1.2
    });

    gsap.to("#loader h2", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.2
    });

    gsap.to("#loader", {
        opacity: 0,
        duration: 1.2,
        delay: 1,
        onComplete: () => {
            document.getElementById("loader").style.display = "none";
        }
    });

});

/* ==========================================
   CUSTOM CURSOR
========================================== */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15
    });

});

document.querySelectorAll("a, button").forEach((item) => {

    item.addEventListener("mouseenter", () => {

        gsap.to(cursor, {
            scale: 2,
            duration: 0.3
        });

    });

    item.addEventListener("mouseleave", () => {

        gsap.to(cursor, {
            scale: 1,
            duration: 0.3
        });

    });

});

/* ==========================================
   HERO ANIMATION
========================================== */

gsap.from(".hero-content span", {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 1.5
});

gsap.from(".hero-content h1", {
    opacity: 0,
    y: 100,
    duration: 1.4,
    delay: 1.7
});

gsap.from(".hero-content p", {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 2
});

gsap.from(".btn", {
    opacity: 0,
    scale: 0.8,
    duration: 1,
    delay: 2.2
});

/* ==========================================
   SECTION REVEAL ANIMATION
========================================== */

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                gsap.fromTo(
                    entry.target,
                    {
                        opacity: 0,
                        y: 80
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1.2,
                        ease: "power3.out"
                    }
                );

            }

        });

    },
    {
        threshold: 0.2
    }
);

document.querySelectorAll("section").forEach((section) => {
    observer.observe(section);
});

/* ==========================================
   SKILL CARD EFFECT
========================================== */

document.querySelectorAll(".skill-card").forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 20;
        const rotateX = ((y / rect.height) - 0.5) * -20;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

});

/* ==========================================
   PROJECT CARD EFFECT
========================================== */

document.querySelectorAll(".project-card").forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 15;
        const rotateX = ((y / rect.height) - 0.5) * -15;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-15px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

});

/* ==========================================
   PARALLAX HERO EFFECT
========================================== */

document.addEventListener("mousemove", (e) => {

    const hero = document.querySelector(".hero-content");

    let x = (window.innerWidth / 2 - e.clientX) / 40;
    let y = (window.innerHeight / 2 - e.clientY) / 40;

    hero.style.transform =
        `translate(${x}px, ${y}px)`;

});

/* ==========================================
   NAVBAR BACKGROUND CHANGE
========================================== */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 100) {

        header.style.background =
            "rgba(5,8,22,0.85)";

        header.style.boxShadow =
            "0 0 30px rgba(0,255,255,0.1)";

    } else {

        header.style.background =
            "rgba(255,255,255,0.05)";

        header.style.boxShadow =
            "none";

    }

});

/* ==========================================
   FLOATING EFFECT
========================================== */

gsap.to(".logo", {
    y: -10,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

/* ==========================================
   TITLE GLOW PULSE
========================================== */

gsap.to(".section-title", {
    textShadow: "0 0 20px cyan",
    duration: 2,
    repeat: -1,
    yoyo: true
});

/* ==========================================
   BUTTON GLOW
========================================== */

gsap.to(".btn", {
    boxShadow: "0 0 30px cyan",
    duration: 1.5,
    repeat: -1,
    yoyo: true
});

/* ==========================================
   SMOOTH SCROLL LINKS
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});

/* ==========================================
   RANDOM STAR TWINKLE EFFECT
========================================== */

setInterval(() => {

    const titles =
        document.querySelectorAll(".section-title");

    titles.forEach((title) => {

        gsap.fromTo(
            title,
            {
                opacity: 0.8
            },
            {
                opacity: 1,
                duration: 1
            }
        );

    });

}, 3000);

// Toggle menu on click

const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

const projectsFolder = document.getElementById('projectsFolder');
const certificatesFolder = document.getElementById('certificatesFolder');

const projectsSubmenu = document.getElementById('projectsSubmenu');
const certificatesSubmenu = document.getElementById('certificatesSubmenu');

// Toggle main menu
menuToggle.addEventListener('click', () => {
  if (menu.style.display === 'block') {
    menu.style.display = 'none';
    // Hide submenus when closing main menu
    projectsSubmenu.style.display = 'none';
    certificatesSubmenu.style.display = 'none';
  } else {
    menu.style.display = 'block';
  }
});

// Show Projects submenu
projectsFolder.addEventListener('click', () => {
  projectsSubmenu.style.display = 'block';
  certificatesSubmenu.style.display = 'none';
});

// Show Certificates submenu
certificatesFolder.addEventListener('click', () => {
  certificatesSubmenu.style.display = 'block';
  projectsSubmenu.style.display = 'none';
});