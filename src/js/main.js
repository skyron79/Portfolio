

const navLinks = document.querySelectorAll(".nav-links a:not(.ml-onclick-form)");

// dont add the active class to the newsletter link

navLinks.forEach(link => {
    if (link.getAttribute("href") === window.location.hash) {
        link.classList.add("active");
    } else{
        link.classList.remove("active");
    }
    link.addEventListener("click", function (event) {
        navLinks.forEach(link => link.classList.remove("active"));
        this.classList.add("active");
    });
    
});

//physics animation//
const {
    Engine,
    Bodies,
    Composite,
    Runner,
    Events,
    Mouse,
    MouseConstraint
} = Matter;


// =========================
// ENGINE
// =========================

const engine = Engine.create();
const world = engine.world;

engine.gravity.y = 1;


// =========================
// ELEMENTS
// =========================

const hero = document.querySelector(".hero");
const physicsArea = document.querySelector(".physics-area");
const title = document.querySelector(".hero-title");
const pills = document.querySelectorAll(".skill-pill");

const pillBodies = [];


// =========================
// CREATE PILLS
// =========================

const skills = [
    "UX/UI",
    "Figma",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "GSAP",
    "Motion Design",
    "Web Development"
];


pills.forEach((pill, index) => {

    const width = pill.offsetWidth;
    const height = pill.offsetHeight;

    const body = Bodies.rectangle(
        Math.random() * physicsArea.clientWidth,
        -100 - index * 100,
        width,
        height,
        {
            restitution: 0.5,
            friction: 0.4,
            frictionAir: 0.01,
            density: 0.001
        }
    );

    pillBodies.push({
        element: pill,
        body: body
    });

    Composite.add(world, body);
});


// =========================
// TITLE COLLISION
// =========================

function createTitleFloor() {

    const physicsRect = physicsArea.getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();

    const x =
        titleRect.left -
        physicsRect.left +
        titleRect.width / 2;

    const y =
        titleRect.top -
        physicsRect.top +
        titleRect.height / 2;

    return Bodies.rectangle(
        x,
        y,
        titleRect.width,
        titleRect.height,
        {
            isStatic: true,
            label: "titleFloor"
        }
    );
}

const titleFloor = createTitleFloor();

Composite.add(world, titleFloor);


// =========================
// WALLS
// =========================

const physicsWidth = physicsArea.clientWidth;
const physicsHeight = physicsArea.clientHeight;

const leftWall = Bodies.rectangle(
    -50,
    physicsHeight / 2,
    100,
    physicsHeight,
    {
        isStatic: true
    }
);

const rightWall = Bodies.rectangle(
    physicsWidth + 50,
    physicsHeight / 2,
    100,
    physicsHeight,
    {
        isStatic: true
    }
);

Composite.add(world, [
    leftWall,
    rightWall
]);


// =========================
// UPDATE HTML POSITIONS
// =========================

Events.on(engine, "afterUpdate", () => {

    pillBodies.forEach(({ element, body }) => {

        element.style.transform = `
            translate(
                ${body.position.x - element.offsetWidth / 2}px,
                ${body.position.y - element.offsetHeight / 2}px
            )
            rotate(${body.angle}rad)
        `;

    });

});


// =========================
// MOUSE DRAGGING
// =========================

const mouse = Mouse.create(physicsArea);

const mouseConstraint = MouseConstraint.create(engine, {

    mouse: mouse,

    constraint: {
        stiffness: 0.2,
        render: {
            visible: false
        }
    }

});

Composite.add(world, mouseConstraint);


// =========================
// START ENGINE
// =========================

const runner = Runner.create();

Runner.run(runner, engine);


// =========================
// carousel
// =========================
const categories = document.querySelectorAll(".also-me-category");
const carousel = document.querySelector(".also-me-carousel");
const track = document.querySelector(".also-me-track");

function changeImage(index) {
  // Move the track vertically
  const imageHeight = carousel.clientHeight;

  track.style.transform = `translateY(-${index * imageHeight}px)`;

  // Update active category
  categories.forEach((category, i) => {
    category.classList.toggle("active", i === index);
  });
}

// Hover and click support
categories.forEach((category) => {
  const index = Number(category.dataset.index);

  category.addEventListener("mouseenter", () => {
    changeImage(index);
  });

  category.addEventListener("click", () => {
    changeImage(index);
  });

  category.addEventListener("focus", () => {
    changeImage(index);
  });
});

// mailer lite

  (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
    .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
    n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
    (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
    ml('account', '2868537');

    // hamburger menu
    const hamburger = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector("#primary-navigation");

    
    function closeMenu() {
        navMenu.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
    }

    hamburger.addEventListener("click", () => {
    const isOpen = hamburger.getAttribute("aria-expanded") === "true";

    navMenu.classList.toggle("is-open", !isOpen);
    hamburger.setAttribute("aria-expanded", String(!isOpen));
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
    );
});
    navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});