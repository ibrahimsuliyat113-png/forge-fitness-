/* =========================================================================
   FORGE FITNESS — script.js
   Single-page app with JS-based section toggling that feels like real
   multi-page navigation. Shared navbar + footer stay mounted; only the
   .page sections swap in/out.

   Sections in this file:
     1. DATA           — programs + trainers + pricing arrays of objects
     2. NAVIGATION     — sticky navbar, page router, mobile menu
     3. HOME PAGE      — popular programs preview + animated stat counters
     4. PROGRAMS PAGE  — render grid + difficulty filter buttons
     5. TRAINERS PAGE  — render trainer cards with hover-reveal bios
     6. MEMBERSHIP PG  — render pricing tiers + contact form validation
     7. INIT           — wire everything up on load
   ========================================================================= */


/* =========================================================================
   1. DATA  (edit these arrays to add/update content — no other changes needed)
   ========================================================================= */

// Each program: icon placeholder, name, description, duration, difficulty.
const PROGRAMS = [
  {
    icon: "🏋️",
    name: "Strength Training",
    desc: "Build raw power and muscle with progressive barbell and dumbbell work programmed by our coaches.",
    duration: "60 min",
    difficulty: "Intermediate",
  },
  {
    icon: "⚡",
    name: "HIIT",
    desc: "High-intensity interval training that torches calories and skyrockets your conditioning fast.",
    duration: "45 min",
    difficulty: "Advanced",
  },
  {
    icon: "🧘",
    name: "Yoga & Mobility",
    desc: "Restore, stretch, and bulletproof your joints. The perfect recovery day complement to hard training.",
    duration: "50 min",
    difficulty: "Beginner",
  },
  {
    icon: "🥊",
    name: "Boxing",
    desc: "Learn footwork, combos, and defense while getting one of the best full-body cardio workouts around.",
    duration: "55 min",
    difficulty: "Intermediate",
  },
  {
    icon: "💪",
    name: "CrossFit",
    desc: "Constantly varied functional movements at high intensity. Community-driven and endlessly scalable.",
    duration: "60 min",
    difficulty: "Advanced",
  },
  {
    icon: "🏃",
    name: "Cardio Blast",
    desc: "Treadmills, rowers, and bikes programmed into fun, sweaty sessions to build your engine.",
    duration: "40 min",
    difficulty: "Beginner",
  },
];

// Each trainer: photo placeholder, name, specialty, bio, years of experience.
const TRAINERS = [
  {
    photo: "🧔",
    name: "Marcus Cole",
    specialty: "Strength & Powerlifting",
    years: 12,
    bio: "Former national powerlifting champion. Marcus has coached 3 athletes to state records and specializes in safe, heavy progressive overload.",
  },
  {
    photo: "👩",
    name: "Elena Ruiz",
    specialty: "HIIT & Conditioning",
    years: 8,
    bio: "Elena's high-energy classes are legendary. She blends metabolic conditioning with smart programming so you get results without burning out.",
  },
  {
    photo: "🧑",
    name: "Devon Price",
    specialty: "Boxing & Combat",
    years: 10,
    bio: "A pro boxing background and a gift for teaching. Devon breaks technique down step-by-step for total beginners and competitors alike.",
  },
  {
    photo: "👩‍🦱",
    name: "Aisha Khan",
    specialty: "Yoga & Mobility",
    years: 9,
    bio: "500-hour certified yoga instructor and mobility specialist. Aisha keeps our members moving pain-free and recovering faster between sessions.",
  },
  {
    photo: "🧑‍🦰",
    name: "Ryan Foster",
    specialty: "CrossFit & Functional",
    years: 7,
    bio: "CrossFit Level 3 trainer who lives for the community. Ryan scales every workout so first-timers and veterans push side by side.",
  },
  {
    photo: "👨‍🦳",
    name: "Grace Miller",
    specialty: "Nutrition & Wellness",
    years: 11,
    bio: "Registered dietitian and personal trainer. Grace builds sustainable nutrition plans that fuel your training and fit your real life.",
  },
];

// Membership tiers.
const PLANS = [
  {
    name: "Basic",
    price: 29,
    featured: false,
    badge: null,
    features: [
      { text: "Full gym floor access", on: true },
      { text: "Locker room & showers", on: true },
      { text: "2 group classes / week", on: true },
      { text: "Personal training sessions", on: false },
      { text: "Nutrition coaching", on: false },
    ],
  },
  {
    name: "Pro",
    price: 59,
    featured: true,
    badge: "Most Popular",
    features: [
      { text: "Everything in Basic", on: true },
      { text: "Unlimited group classes", on: true },
      { text: "2 personal training sessions / mo", on: true },
      { text: "Guest passes (2 / month)", on: true },
      { text: "Nutrition coaching", on: false },
    ],
  },
  {
    name: "Elite",
    price: 99,
    featured: false,
    badge: "Best Value",
    features: [
      { text: "Everything in Pro", on: true },
      { text: "Unlimited personal training", on: true },
      { text: "1-on-1 nutrition coaching", on: true },
      { text: "Recovery & sauna access", on: true },
      { text: "Priority class booking", on: true },
    ],
  },
];

// Valid page ids for the router.
const PAGES = ["home", "programs", "trainers", "membership"];


/* =========================================================================
   2. NAVIGATION — sticky navbar, page router, mobile menu
   ========================================================================= */

const navToggle = document.getElementById("navToggle");
const navLinks  = document.getElementById("navLinks");
const navbar    = document.getElementById("navbar");

// Show one page, hide the rest, sync nav highlight + URL hash.
function showPage(page, { updateHash = true } = {}) {
  if (!PAGES.includes(page)) page = "home";

  PAGES.forEach((p) => {
    const el = document.getElementById("page-" + p);
    if (el) el.hidden = p !== page;
  });

  // Highlight the matching nav link(s).
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === page);
  });

  if (updateHash) {
    // Update hash without triggering another scroll jump.
    history.replaceState(null, "", "#" + page);
  }

  // Always start the new "page" at the top, like a real navigation.
  window.scrollTo({ top: 0, behavior: "auto" });

  // Kick off stat counters when landing on Home.
  if (page === "home") animateStats();

  closeMobileMenu();
}

// Any element with data-nav navigates when clicked.
function wireNavClicks() {
  document.body.addEventListener("click", (e) => {
    const target = e.target.closest("[data-nav]");
    if (!target) return;
    e.preventDefault();
    showPage(target.dataset.nav);
  });
}

// Mobile hamburger.
function toggleMobileMenu() {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}
function closeMobileMenu() {
  navLinks.classList.remove("open");
  navToggle.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

// Add a subtle shadow to the navbar once the user scrolls.
function wireNavbarScroll() {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });
}


/* =========================================================================
   3. HOME PAGE — popular programs preview + animated stat counters
   ========================================================================= */

// Render the first 3 programs as a preview on the Home page.
function renderHomePrograms() {
  const grid = document.getElementById("homeProgramsGrid");
  if (!grid) return;
  grid.innerHTML = PROGRAMS.slice(0, 3).map(programCardHTML).join("");
}

// Count-up animation for the stats strip. Runs once.
let statsAnimated = false;
function animateStats() {
  if (statsAnimated) return;
  const nums = document.querySelectorAll(".stat-num[data-count]");
  if (!nums.length) return;
  statsAnimated = true;

  nums.forEach((el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic for a punchy finish.
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  });
}


/* =========================================================================
   4. PROGRAMS PAGE — render grid + difficulty filter buttons
   ========================================================================= */

// Shared markup for a program card (used by Home preview + Programs page).
function programCardHTML(p) {
  return `
    <article class="program-card" data-difficulty="${p.difficulty}">
      <div class="program-thumb">${p.icon}</div>
      <div class="program-body">
        <h3 class="program-name">${p.name}</h3>
        <p class="program-desc">${p.desc}</p>
        <div class="program-meta">
          <span class="program-duration">🕒 ${p.duration}</span>
          <span class="tag tag-${p.difficulty}">${p.difficulty}</span>
        </div>
      </div>
    </article>`;
}

let currentFilter = "all";

function renderPrograms(filter = "all") {
  const grid = document.getElementById("programsGrid");
  const empty = document.getElementById("programsEmpty");
  if (!grid) return;

  const list = filter === "all"
    ? PROGRAMS
    : PROGRAMS.filter((p) => p.difficulty === filter);

  grid.innerHTML = list.map(programCardHTML).join("");
  if (empty) empty.hidden = list.length > 0;
}

function wireProgramFilters() {
  const bar = document.getElementById("programFilters");
  if (!bar) return;
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    bar.querySelectorAll(".filter-btn").forEach((b) =>
      b.classList.toggle("is-active", b === btn)
    );
    renderPrograms(currentFilter);
  });
}


/* =========================================================================
   5. TRAINERS PAGE — render trainer cards with hover-reveal bios
   ========================================================================= */

function trainerCardHTML(t) {
  return `
    <article class="trainer-card" tabindex="0" aria-label="${t.name}, ${t.specialty}">
      <span class="trainer-hint">Hover</span>
      <div class="trainer-photo">${t.photo}</div>
      <div class="trainer-info">
        <h3 class="trainer-name">${t.name}</h3>
        <p class="trainer-specialty">${t.specialty}</p>
        <p class="trainer-exp">${t.years} years experience</p>
      </div>
      <div class="trainer-reveal">
        <h3>${t.name}</h3>
        <p class="trainer-specialty">${t.specialty} · ${t.years} yrs</p>
        <p>${t.bio}</p>
      </div>
    </article>`;
}

function renderTrainers() {
  const grid = document.getElementById("trainersGrid");
  if (!grid) return;
  grid.innerHTML = TRAINERS.map(trainerCardHTML).join("");
}


/* =========================================================================
   6. MEMBERSHIP PAGE — render pricing tiers + contact form
   ========================================================================= */

function planCardHTML(plan) {
  const features = plan.features
    .map((f) => `<li class="${f.on ? "" : "off"}">${f.text}</li>`)
    .join("");
  return `
    <div class="price-card ${plan.featured ? "featured" : ""}">
      ${plan.badge ? `<span class="price-badge">${plan.badge}</span>` : ""}
      <h3 class="price-name">${plan.name}</h3>
      <div class="price-tag">
        <span class="price-amount">$${plan.price}</span>
        <span class="price-per">/ month</span>
      </div>
      <ul class="price-features">${features}</ul>
      <button class="btn ${plan.featured ? "btn-primary" : "btn-outline"} btn-block" data-nav="membership">Choose ${plan.name}</button>
    </div>`;
}

function renderPricing() {
  const grid = document.getElementById("pricingGrid");
  if (!grid) return;
  grid.innerHTML = PLANS.map(planCardHTML).join("");
}

// Populate the "preferred program" dropdown from the PROGRAMS data.
function populateProgramSelect() {
  const select = document.getElementById("cProgram");
  if (!select) return;
  PROGRAMS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.name;
    opt.textContent = p.name;
    select.appendChild(opt);
  });
}

// Front-end-only contact form: validate, then show a success message.
function wireContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const success = document.getElementById("formSuccess");

  const setError = (id, msg) => {
    const field = document.getElementById(id).closest(".form-field");
    field.classList.toggle("invalid", Boolean(msg));
    const span = form.querySelector(`[data-error-for="${id}"]`);
    if (span) span.textContent = msg || "";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById("cName");
    const email = document.getElementById("cEmail");
    const phone = document.getElementById("cPhone");

    if (!name.value.trim()) { setError("cName", "Please enter your name."); valid = false; }
    else setError("cName", "");

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) { setError("cEmail", "Please enter your email."); valid = false; }
    else if (!emailRe.test(email.value.trim())) { setError("cEmail", "Enter a valid email address."); valid = false; }
    else setError("cEmail", "");

    // Phone is optional, but if given do a light sanity check.
    if (phone.value.trim() && !/^[0-9()+\-.\s]{7,}$/.test(phone.value.trim())) {
      setError("cPhone", "Enter a valid phone number."); valid = false;
    } else setError("cPhone", "");

    if (!valid) {
      if (success) success.hidden = true;
      return;
    }

    // No backend needed — just confirm on the front end and reset.
    form.reset();
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}


/* =========================================================================
   7. INIT — wire everything up on load
   ========================================================================= */

function init() {
  // Footer year.
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Render all data-driven sections up front (they're just hidden until shown).
  renderHomePrograms();
  renderPrograms();
  renderTrainers();
  renderPricing();
  populateProgramSelect();

  // Wire interactions.
  wireNavClicks();
  wireProgramFilters();
  wireContactForm();
  wireNavbarScroll();
  navToggle.addEventListener("click", toggleMobileMenu);

  // Initial route from the URL hash (supports deep links + refresh).
  const initial = (location.hash || "#home").replace("#", "");
  showPage(PAGES.includes(initial) ? initial : "home", { updateHash: false });

  // Support browser back/forward between "pages".
  window.addEventListener("hashchange", () => {
    const page = (location.hash || "#home").replace("#", "");
    showPage(PAGES.includes(page) ? page : "home", { updateHash: false });
  });
}

document.addEventListener("DOMContentLoaded", init);
