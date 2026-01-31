// Mobile menu
const nav = document.getElementById("nav");
const hamburger = document.getElementById("hamburger");

hamburger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close menu when clicking a link (mobile)
document.querySelectorAll(".nav__link, .nav__btn").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("is-open"));
});

// Events (sample data)
const events = [
  {
    date: "Feb 2, 2026",
    time: "6:00pm",
    title: "Prayer & Prophetic Night",
    location: "Main Auditorium",
  },
  {
    date: "Feb 5, 2026",
    time: "5:00pm",
    title: "Bible Study (Midweek)",
    location: "Church Hall",
  },
  {
    date: "Feb 9, 2026",
    time: "9:00am",
    title: "Workers Training",
    location: "Conference Room",
  },
];

const eventsList = document.getElementById("eventsList");
eventsList.innerHTML = events
  .map(
    (ev) => `
  <div class="event">
    <div class="event__left">
      <div class="event__meta">${ev.date} • ${ev.time}</div>
      <div class="event__title">${ev.title}</div>
      <div class="muted">${ev.location}</div>
    </div>
    <a class="btn btn--ghost" href="#contact">Attend</a>
  </div>
`,
  )
  .join("");

// Testimonies slider
const testimonies = [
  {
    text: "“I found family here and my faith has grown stronger week by week.”",
    name: "— Ada, Lagos",
  },
  {
    text: "“The teachings are practical and my prayer life has become consistent.”",
    name: "— Daniel, Ikeja",
  },
  {
    text: "“I encountered God’s presence and received clarity for my next season.”",
    name: "— Miriam, Abuja",
  },
];

let tIndex = 0;
const tText = document.getElementById("testimonyText");
const tName = document.getElementById("testimonyName");
const prevBtn = document.getElementById("prevTestimony");
const nextBtn = document.getElementById("nextTestimony");

function renderTestimony() {
  tText.textContent = testimonies[tIndex].text;
  tName.textContent = testimonies[tIndex].name;
}
prevBtn.addEventListener("click", () => {
  tIndex = (tIndex - 1 + testimonies.length) % testimonies.length;
  renderTestimony();
});
nextBtn.addEventListener("click", () => {
  tIndex = (tIndex + 1) % testimonies.length;
  renderTestimony();
});

// Contact form (front-end only demo)
const form = document.getElementById("contactForm");
const formHint = document.getElementById("formHint");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formHint.textContent =
    "✅ Message sent (demo). Connect this to an email service / backend later.";
  form.reset();
});

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Back to top + active link
const toTop = document.getElementById("toTop");
const sections = [
  "about",
  "services",
  "ministries",
  "events",
  "sermons",
  "contact",
  "give",
]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const navLinks = Array.from(document.querySelectorAll(".nav__link"));

window.addEventListener("scroll", () => {
  // To top button
  if (window.scrollY > 700) toTop.classList.add("is-visible");
  else toTop.classList.remove("is-visible");

  // Active nav highlight
  const scrollPos = window.scrollY + 120;
  let currentId = "";

  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) currentId = sec.id;
  }

  navLinks.forEach((a) => {
    const href = a.getAttribute("href") || "";
    const isActive = href === `#${currentId}`;
    a.classList.toggle("is-active", isActive);
  });
});
