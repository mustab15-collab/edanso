/* ============ NAVBAR — scrolled state ============ */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ============ MOBILE MENU ============ */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
// Build a duplicated mobile menu under the nav
const mobileMenu = document.createElement("div");
mobileMenu.id = "mobileMenu";
mobileMenu.innerHTML = navLinks.innerHTML;
document.querySelector(".nav .container").appendChild(mobileMenu);
menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") mobileMenu.classList.remove("open");
});

/* ============ SCROLL REVEAL ============ */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      // animate skill bars when section enters view
      if (e.target.classList.contains("skill")) {
        const fill = e.target.querySelector(".skill__fill");
        if (fill) fill.style.width = fill.dataset.level + "%";
      }
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

/* ============ SKILLS — render ============ */
const skills = [
  { name: "Regenerative Medicine (Geriatrics)", level: 96 },
  { name: "Elderly Care &amp; Outreach", level: 98 },
  { name: "Geriatric Nursing Training", level: 92 },
  { name: "Strategic Management &amp; Leadership", level: 90 },
  { name: "IT Audit (IIA, USA)", level: 88 },
  { name: "Patient Communication &amp; Advocacy", level: 95 },
];
const skillsGrid = document.querySelector(".skills-grid");
skills.forEach((s, i) => {
  const el = document.createElement("div");
  el.className = "skill reveal";
  el.style.transitionDelay = (i * 60) + "ms";
  el.innerHTML = `
    <div class="skill__head">
      <span class="skill__name">${s.name}</span>
      <span class="skill__pct">${s.level}%</span>
    </div>
    <div class="skill__bar"><div class="skill__fill" data-level="${s.level}"></div></div>
  `;
  skillsGrid.appendChild(el);
});

/* observe everything tagged .reveal AFTER skills are injected */
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* stagger service cards / projects / timeline */
document.querySelectorAll(".cards .card, .projects .project, .timeline li, .quotes .quote").forEach((el, i) => {
  el.style.transitionDelay = (i * 70) + "ms";
});

/* ============ CONTACT FORM ============ */
const form = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const data = new FormData(form);
  sendBtn.disabled = true;
  const originalHTML = sendBtn.innerHTML;
  sendBtn.textContent = "Sending...";

  fetch(form.action, {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    sendBtn.textContent = "Message sent — thank you ✓";
    form.reset();
    setTimeout(() => {
      sendBtn.innerHTML = originalHTML;
      sendBtn.disabled = false;
    }, 4000);
  }).catch(error => {
    sendBtn.textContent = "Oops! Try again.";
    sendBtn.disabled = false;
  });
});

/* ============ FOOTER YEAR ============ */
document.getElementById("year").textContent = new Date().getFullYear();
