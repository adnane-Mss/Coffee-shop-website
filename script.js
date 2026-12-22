/* ============================================================
   Black & Brown — script.js
   ============================================================ */

/* ---------- Theme (light / dark) ---------- */
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

(function initTheme() {
  const saved = localStorage.getItem("bb-theme");
  applyTheme(saved === "dark" ? "dark" : "light");
})();

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("bb-theme", next);
});

/* ---------- Sticky header shadow ---------- */
const header = document.getElementById("site-header");

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Mobile navigation ---------- */
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");

function closeNav() {
  siteNav.classList.remove("is-open");
  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});

siteNav.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeNav();
});

/* ---------- Active link highlighting (scroll spy) ---------- */
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const watchedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function highlightNav() {
  const pos = window.scrollY + header.offsetHeight + 90;
  let currentId = watchedSections[0]?.id;

  for (const section of watchedSections) {
    if (section.offsetTop <= pos) currentId = section.id;
  }

  navLinks.forEach((link) =>
    link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId)
  );
}

window.addEventListener("scroll", highlightNav, { passive: true });
highlightNav();

/* ---------- Visit / footer info from data.js ---------- */
document.getElementById("visit-address").textContent = CAFE.address;
document.getElementById("visit-contact").innerHTML = "";
const phoneLink = document.createElement("a");
phoneLink.href = "tel:" + CAFE.phone.replace(/\s/g, "");
phoneLink.textContent = CAFE.phone;
const mailLink = document.createElement("a");
mailLink.href = "mailto:" + CAFE.email;
mailLink.textContent = CAFE.email;
document.getElementById("visit-contact").append(phoneLink, document.createElement("br"), mailLink);

document.getElementById("footer-phone").innerHTML = "";
const footerPhone = phoneLink.cloneNode(true);
document.getElementById("footer-phone").append(footerPhone);
document.getElementById("footer-email").innerHTML = "";
const footerMail = mailLink.cloneNode(true);
document.getElementById("footer-email").append(footerMail);

const hoursList = document.getElementById("visit-hours");
CAFE.hours.forEach((row) => {
  const li = document.createElement("li");
  const days = document.createElement("span");
  days.className = "days";
  days.textContent = row.days;
  const time = document.createElement("span");
  time.textContent = row.time;
  li.append(days, time);
  hoursList.append(li);
});

/* ---------- Menu: tabs + tilting cards ---------- */
const menuTabs = document.getElementById("menu-tabs");
const menuPanel = document.getElementById("menu-panel");

function buildMenuCategory(category) {
  const grid = document.createElement("div");
  grid.className = "menu-grid";

  category.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const media = document.createElement("div");
    media.className = "menu-card-media";
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.name;
    img.loading = "lazy";
    media.append(img);
    if (item.tag) {
      const tag = document.createElement("span");
      tag.className = "menu-card-tag";
      tag.textContent = item.tag;
      media.append(tag);
    }

    const body = document.createElement("div");
    body.className = "menu-card-body";

    const top = document.createElement("div");
    top.className = "menu-card-top";
    const name = document.createElement("h3");
    name.className = "menu-card-name";
    name.textContent = item.name;
    const dots = document.createElement("span");
    dots.className = "menu-card-dots";
    const price = document.createElement("span");
    price.className = "menu-card-price";
    price.textContent = item.price + " MAD";
    top.append(name, dots, price);

    const desc = document.createElement("p");
    desc.className = "menu-card-desc";
    desc.textContent = item.desc;

    body.append(top, desc);
    card.append(media, body);

    // 3D tilt on hover
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        "perspective(900px) rotateX(" + (-y * 8).toFixed(2) + "deg) rotateY(" +
        (x * 10).toFixed(2) + "deg) translateY(-4px)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });

    grid.append(card);
  });

  return grid;
}

function selectCategory(categoryId) {
  const category = MENU.find((c) => c.id === categoryId) || MENU[0];

  menuTabs.querySelectorAll(".menu-tab").forEach((tab) => {
    const active = tab.dataset.category === category.id;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  menuPanel.innerHTML = "";
  menuPanel.append(buildMenuCategory(category));
}

MENU.forEach((category) => {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "menu-tab";
  tab.dataset.category = category.id;
  tab.setAttribute("role", "tab");
  tab.textContent = category.icon + "  " + category.name;
  tab.addEventListener("click", () => selectCategory(category.id));
  menuTabs.append(tab);
});

selectCategory(MENU[0].id);

/* ---------- Gallery + lightbox ---------- */
const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
let lightboxIndex = 0;

GALLERY.forEach((photo, index) => {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "gallery-item";
  item.setAttribute("aria-label", "Open photo: " + photo.alt);

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.alt;
  img.loading = "lazy";
  item.append(img);

  item.addEventListener("click", () => openLightbox(index));
  galleryGrid.append(item);
});

function renderLightbox() {
  const photo = GALLERY[lightboxIndex];
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = photo.alt + "  ·  " + (lightboxIndex + 1) + " / " + GALLERY.length;
}

function openLightbox(index) {
  lightboxIndex = index;
  renderLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function stepLightbox(step) {
  lightboxIndex = (lightboxIndex + step + GALLERY.length) % GALLERY.length;
  renderLightbox();
}

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* ---------- Events: flip cards ---------- */
const eventsGrid = document.getElementById("events-grid");

EVENTS.forEach((event) => {
  const card = document.createElement("article");
  card.className = "flip-card";
  card.setAttribute("tabindex", "0");

  card.innerHTML =
    '<div class="flip-inner">' +
      '<div class="flip-face flip-front">' +
        '<div class="flip-img"><img src="' + event.img + '" alt="" loading="lazy" /></div>' +
        '<div class="flip-front-content">' +
          '<span class="flip-symbol" aria-hidden="true">' + event.front + "</span>" +
          '<h3 class="flip-title">' + event.title + "</h3>" +
          '<span class="flip-date">' + event.date + "</span>" +
        "</div>" +
      "</div>" +
      '<div class="flip-face flip-back">' +
        '<h3>' + event.title + "</h3>" +
        '<span class="flip-time">' + event.date + " · " + event.time + "</span>" +
        "<p>" + event.desc + "</p>" +
        '<span class="flip-hint">Free entry · just walk in</span>' +
      "</div>" +
    "</div>";

  card.addEventListener("click", () => card.classList.toggle("is-flipped"));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("is-flipped");
    }
  });

  eventsGrid.append(card);
});

/* ---------- Testimonials carousel ---------- */
const stage = document.getElementById("testimonial-stage");
const dotsWrap = document.getElementById("testimonial-dots");
let currentTestimonial = 0;
let testimonialTimer = null;

const starLine = (n) => "★".repeat(n) + "☆".repeat(5 - n);

TESTIMONIALS.forEach((review, index) => {
  const card = document.createElement("blockquote");
  card.className = "testimonial-card" + (index === 0 ? " is-active" : "");

  card.innerHTML =
    '<span class="testimonial-quote-mark" aria-hidden="true">&ldquo;</span>' +
    '<p class="testimonial-text">' + review.quote + "</p>" +
    '<span class="testimonial-stars" aria-label="Rated ' + review.rating + ' out of 5">' +
      starLine(review.rating) +
    "</span>" +
    "<div>" +
      '<div class="testimonial-name">' + review.name + "</div>" +
      '<div class="testimonial-role">' + review.role + "</div>" +
    "</div>";

  stage.append(card);

  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "carousel-dot" + (index === 0 ? " is-active" : "");
  dot.setAttribute("aria-label", "Show review " + (index + 1));
  dot.addEventListener("click", () => {
    showTestimonial(index);
    restartAutoplay();
  });
  dotsWrap.append(dot);
});

function showTestimonial(index) {
  currentTestimonial = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
  stage.querySelectorAll(".testimonial-card").forEach((card, i) => {
    card.classList.toggle("is-active", i === currentTestimonial);
  });
  dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === currentTestimonial);
  });
}

function restartAutoplay() {
  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => showTestimonial(currentTestimonial + 1), 6000);
}

document.getElementById("testimonial-prev").addEventListener("click", () => {
  showTestimonial(currentTestimonial - 1);
  restartAutoplay();
});
document.getElementById("testimonial-next").addEventListener("click", () => {
  showTestimonial(currentTestimonial + 1);
  restartAutoplay();
});
restartAutoplay();

/* ---------- Blog: preview cards + modal ---------- */
const blogGrid = document.getElementById("blog-grid");
const blogModal = document.getElementById("blog-modal");
const blogModalContent = document.getElementById("blog-modal-content");

POSTS.forEach((post) => {
  const card = document.createElement("article");
  card.className = "blog-card";
  card.innerHTML =
    '<div class="blog-card-media"><img src="' + post.img + '" alt="" loading="lazy" /></div>' +
    '<div class="blog-card-body">' +
      '<div class="blog-card-meta">' +
        '<span class="blog-card-tag">' + post.tag + "</span>" +
        "<span>" + post.date + " · " + post.readTime + "</span>" +
      "</div>" +
      '<h3 class="blog-card-title">' + post.title + "</h3>" +
      '<p class="blog-card-excerpt">' + post.excerpt + "</p>" +
      '<span class="blog-card-cta">Read the article &#8594;</span>' +
    "</div>";

  card.addEventListener("click", () => openPost(post));
  blogGrid.append(card);
});

function openPost(post) {
  const meta = document.createElement("div");
  meta.className = "blog-card-meta";
  meta.innerHTML =
    '<span class="blog-card-tag">' + post.tag + "</span>" +
    "<span>" + post.date + " · " + post.readTime + "</span>";

  const cover = document.createElement("img");
  cover.src = post.img;
  cover.alt = "";

  const body = document.createElement("div");
  body.className = "modal-body";

  const title = document.createElement("h3");
  title.id = "blog-modal-title";
  title.textContent = post.title;

  body.append(title);
  post.content.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.append(p);
  });

  blogModalContent.innerHTML = "";
  blogModalContent.append(meta, cover, body);
  blogModal.hidden = false;
  document.body.style.overflow = "hidden";
  blogModal.querySelector(".modal-card").scrollTop = 0;
}

function closePost() {
  blogModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("blog-modal-close").addEventListener("click", closePost);
blogModal.addEventListener("click", (e) => {
  if (e.target === blogModal) closePost();
});

/* ---------- FAQ accordion ---------- */
const faqList = document.getElementById("faq-list");

FAQ.forEach((entry) => {
  const item = document.createElement("div");
  item.className = "faq-item";

  const question = document.createElement("button");
  question.type = "button";
  question.className = "faq-question";
  question.setAttribute("aria-expanded", "false");
  question.innerHTML =
    "<span>" + entry.q + '</span><span class="faq-icon" aria-hidden="true">+</span>';

  const answer = document.createElement("div");
  answer.className = "faq-answer";
  const p = document.createElement("p");
  p.textContent = entry.a;
  answer.append(p);

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    faqList.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".faq-answer").style.maxHeight = null;
      other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("is-open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      question.setAttribute("aria-expanded", "true");
    }
  });

  item.append(question, answer);
  faqList.append(item);
});

/* ---------- Escape key closes overlays ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closePost();
    closeNav();
  }
  if (lightbox.hidden === false) {
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  }
});

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Hero parallax depth ---------- */
const heroCards = document.querySelector(".hero-cards");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (heroCards && !prefersReducedMotion) {
  const heroSection = document.querySelector(".hero");
  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroCards.style.transform =
      "rotateX(" + (6 - y * 10).toFixed(2) + "deg) rotateY(" + (-10 + x * 14).toFixed(2) + "deg)";
  });

  heroSection.addEventListener("mouseleave", () => {
    heroCards.style.transform = "rotateX(6deg) rotateY(-10deg)";
  });
}

/* ---------- Back to top ---------- */
document.getElementById("to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
