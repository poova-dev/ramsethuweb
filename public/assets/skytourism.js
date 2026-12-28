/* ==========================================================================
   SkyTourism — Interactive UI Logic
   ========================================================================== */
(function () {
  "use strict";

  // Helper: Toast notification
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }

  // Mobile Menu
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (window.innerWidth <= 920) navLinks.classList.remove("open");
      });
    });
  }

  // Hero Slider
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  const heroScript = document.getElementById("heroScript");
  const heroTitle = document.getElementById("heroTitle");
  let heroIdx = 0;
  let heroTimer = null;

  function setHeroSlide(idx) {
    heroIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === heroIdx));
    dots.forEach((d, i) => d.classList.toggle("active", i === heroIdx));
    const current = slides[heroIdx];
    if (heroScript && current.dataset.script) {
      heroScript.textContent = current.dataset.script;
    }
    if (heroTitle && current.dataset.title) {
      heroTitle.innerHTML = current.dataset.title;
    }
  }

  function startHeroAuto() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroSlide(heroIdx + 1), 6000);
  }

  if (slides.length) {
    document.getElementById("heroPrev")?.addEventListener("click", () => {
      setHeroSlide(heroIdx - 1);
      startHeroAuto();
    });
    document.getElementById("heroNext")?.addEventListener("click", () => {
      setHeroSlide(heroIdx + 1);
      startHeroAuto();
    });
    dots.forEach((d, i) => {
      d.addEventListener("click", () => {
        setHeroSlide(i);
        startHeroAuto();
      });
    });
    startHeroAuto();
  }

  // Top Destination 3D Coverflow + Filter Pills
  const cfCards = Array.from(document.querySelectorAll(".coverflow-card"));
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  let activeFilter = "all";
  let cfIndex = 2; // Start centered on 3rd item (Sri Lanka / Maldives vibe)

  function getVisibleCards() {
    return cfCards.filter(
      (c) => activeFilter === "all" || c.dataset.cat === activeFilter
    );
  }

  function renderCoverflow() {
    const visible = getVisibleCards();
    if (!visible.length) return;
    cfIndex = ((cfIndex % visible.length) + visible.length) % visible.length;

    cfCards.forEach((c) => {
      c.classList.remove("pos--2", "pos--1", "pos-0", "pos-1", "pos-2", "pos-hidden");
      c.classList.add("pos-hidden");
    });

    visible.forEach((card, i) => {
      let diff = i - cfIndex;
      const half = Math.floor(visible.length / 2);
      if (diff > half) diff -= visible.length;
      if (diff < -half) diff += visible.length;

      card.classList.remove("pos-hidden");
      if (diff === 0) card.classList.add("pos-0");
      else if (diff === -1) card.classList.add("pos--1");
      else if (diff === 1) card.classList.add("pos-1");
      else if (diff === -2) card.classList.add("pos--2");
      else if (diff === 2) card.classList.add("pos-2");
      else card.classList.add("pos-hidden");
    });
  }

  if (cfCards.length) {
    renderCoverflow();

    const cfWrap = document.querySelector(".coverflow-wrap");
    let cfTimer = null;

    function startCfAuto() {
      clearInterval(cfTimer);
      cfTimer = setInterval(() => {
        const visible = getVisibleCards();
        if (visible.length > 1) {
          cfIndex += 1;
          renderCoverflow();
        }
      }, 3400);
    }

    cfCards.forEach((card) => {
      card.addEventListener("click", () => {
        const visible = getVisibleCards();
        const i = visible.indexOf(card);
        if (i !== -1 && i !== cfIndex) {
          cfIndex = i;
          renderCoverflow();
          startCfAuto();
        }
      });
    });

    document.getElementById("cfPrev")?.addEventListener("click", () => {
      cfIndex -= 1;
      renderCoverflow();
      startCfAuto();
    });
    document.getElementById("cfNext")?.addEventListener("click", () => {
      cfIndex += 1;
      renderCoverflow();
      startCfAuto();
    });

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        filterPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeFilter = pill.dataset.filter || "all";
        cfIndex = activeFilter === "all" ? 2 : 0;
        renderCoverflow();
        startCfAuto();
      });
    });

    cfWrap?.addEventListener("mouseenter", () => clearInterval(cfTimer));
    cfWrap?.addEventListener("mouseleave", startCfAuto);
    cfWrap?.addEventListener("touchstart", () => clearInterval(cfTimer), { passive: true });
    cfWrap?.addEventListener("touchend", startCfAuto, { passive: true });

    startCfAuto();
  }

  // Category pager dots (subtle visual cycle highlight)
  const catDots = Array.from(document.querySelectorAll(".cat-pager .pager-dot"));
  const catCards = Array.from(document.querySelectorAll(".arc-track .cat-card"));
  catDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      catDots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      const target = catCards[idx % catCards.length];
      if (target) {
        catCards.forEach((c) => (c.style.opacity = "0.78"));
        target.style.opacity = "1";
        setTimeout(() => catCards.forEach((c) => (c.style.opacity = "")), 700);
      }
    });
  });

  // Guide Cards active selection
  const guideCards = Array.from(document.querySelectorAll(".guide-card"));
  guideCards.forEach((card) => {
    card.addEventListener("click", () => {
      guideCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
  });

  // Testimonials active card selection
  const testiCards = Array.from(document.querySelectorAll(".testi-card"));
  const testiDots = Array.from(document.querySelectorAll(".testi-pager .pager-dot"));
  function setTesti(i) {
    testiCards.forEach((c, idx) => c.classList.toggle("active", idx === i));
    testiDots.forEach((d, idx) => d.classList.toggle("active", idx === i));
  }
  testiCards.forEach((card, i) => card.addEventListener("click", () => setTesti(i)));
  testiDots.forEach((dot, i) => dot.addEventListener("click", () => setTesti(i)));

  // Search Bar Handler
  const searchForm = document.getElementById("heroSearchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dest = document.getElementById("searchDest")?.value || "";
      const type = document.getElementById("searchType")?.value || "";
      const dur = document.getElementById("searchDur")?.value || "";

      const tourSection = document.getElementById("popular-tours");
      if (tourSection) {
        tourSection.scrollIntoView({ behavior: "smooth" });
      }
      const label = [dest, type, dur].filter(Boolean).join(" • ");
      showToast(
        label
          ? `Showing curated packages for: ${label}`
          : "Explore our most popular tours below!"
      );
    });
  }

  // Quick Booking Modal
  const bookingModal = document.getElementById("bookingModal");
  const bookTourInput = document.getElementById("bookTour");
  const bookDurationInput = document.getElementById("bookDuration");

  function openBooking(tourName, duration) {
    if (bookTourInput && tourName) bookTourInput.value = tourName;
    if (bookDurationInput && duration) bookDurationInput.value = duration;
    bookingModal?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeBooking() {
    bookingModal?.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openBooking(btn.dataset.tour || "Custom Tour Package", btn.dataset.duration || "5 Days");
    });
  });

  document.getElementById("closeBooking")?.addEventListener("click", closeBooking);
  bookingModal?.addEventListener("click", (e) => {
    if (e.target === bookingModal) closeBooking();
  });

  document.getElementById("quickBookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bookName")?.value.trim() || "Traveller";
    const phone = document.getElementById("bookPhone")?.value.trim() || "";
    const tour = bookTourInput?.value || "Tour Package";
    const guests = document.getElementById("bookGuests")?.value || "2";
    const duration = bookDurationInput?.value?.trim() || "";
    const durationText = duration ? ` (${duration})` : "";
    const msg = encodeURIComponent(
      `Hi RAMASETU.LK / Sky Tourism! I'm ${name}. I'd like to enquire about "${tour}"${durationText} for ${guests} guests. Phone: ${phone}`
    );
    const waUrl = `https://wa.me/94701115556?text=${msg}`;
    closeBooking();
    showToast(`Thank you, ${name}! Opening WhatsApp enquiry...`);
    const popup = window.open(waUrl, "_blank", "noopener");
    if (!popup) window.location.href = waUrl;
  });

  // Gallery Lightbox
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  document.querySelectorAll(".gallery-tile img").forEach((img) => {
    img.parentElement.addEventListener("click", () => {
      if (lightboxImg) lightboxImg.src = img.src;
      lightboxModal?.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
  document.getElementById("closeLightbox")?.addEventListener("click", () => {
    lightboxModal?.classList.remove("open");
    document.body.style.overflow = "";
  });
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  // Escape key closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBooking();
      lightboxModal?.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  // Newsletter Form
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input[type='email']");
    const email = input?.value.trim();
    if (!email) return;
    input.value = "";
    showToast(`Subscribed ${email} to SkyTourism travel updates!`);
  });

  // Scroll to top button
  const scrollBtn = document.getElementById("scrollTop");
  window.addEventListener(
    "scroll",
    () => {
      if (scrollBtn) scrollBtn.classList.toggle("visible", window.scrollY > 420);
    },
    { passive: true }
  );
  scrollBtn?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  // Intersection Observer reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }
})();

/* Subpage Interactive Handlers */
(function () {
  "use strict";

  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 3400);
  }

  // Filterable Gallery Grid
  const gPills = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const gItems = Array.from(document.querySelectorAll(".gallery-grid .gallery-tile"));
  if (gPills.length && gItems.length) {
    gPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        gPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const f = pill.dataset.galleryFilter;
        gItems.forEach((item) => {
          const match = f === "all" || item.dataset.cat === f;
          item.classList.toggle("hidden-item", !match);
        });
      });
    });
  }

  // Dedicated Contact Form
  const contactForm = document.getElementById("contactPageForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName")?.value.trim() || "Traveller";
      const phone = document.getElementById("cPhone")?.value.trim() || "";
      const email = document.getElementById("cEmail")?.value.trim() || "";
      const subject = document.getElementById("cSubject")?.value.trim() || "General Enquiry";
      const msg = document.getElementById("cMsg")?.value.trim() || "";
      const text = encodeURIComponent(
        `Hi Ram Setu / SkyTourism! Name: ${name}, Phone: ${phone}, Email: ${email}, Subject: ${subject}. Message: ${msg}`
      );
      const waUrl = `https://wa.me/94701115556?text=${text}`;
      showToast(`Thanks ${name}! Opening WhatsApp...`);
      const popup = window.open(waUrl, "_blank", "noopener");
      if (!popup) window.location.href = waUrl;
    });
  }

  // Dedicated Tour Booking Form
  const fullBookingForm = document.getElementById("fullBookingForm");
  if (fullBookingForm) {
    fullBookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("tbName")?.value.trim() || "Traveller";
      const phone = document.getElementById("tbPhone")?.value.trim() || "";
      const email = document.getElementById("tbEmail")?.value.trim() || "";
      const pkg = document.getElementById("tbPackage")?.value || "";
      const date = document.getElementById("tbDate")?.value || "";
      const adults = document.getElementById("tbAdults")?.value || "2";
      const children = document.getElementById("tbChildren")?.value || "0";
      const departure = document.getElementById("tbDeparture")?.value.trim() || "";
      const notes = document.getElementById("tbNotes")?.value.trim() || "";
      const text = encodeURIComponent(
        `Hi Ram Setu / SkyTourism! Tour Booking Request:\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nPackage: ${pkg}\nTravel Date: ${date}\nDeparture City: ${departure}\nAdults: ${adults}, Children: ${children}\nNotes: ${notes}`
      );
      const waUrl = `https://wa.me/94701115556?text=${text}`;
      showToast(`Booking request ready for ${name}! Opening WhatsApp...`);
      const popup = window.open(waUrl, "_blank", "noopener");
      if (!popup) window.location.href = waUrl;
    });
  }
})();

/* Room Bookings Filter */
(function () {
  "use strict";
  const rPills = Array.from(document.querySelectorAll("[data-room-filter]"));
  const rCards = Array.from(document.querySelectorAll(".room-card"));
  if (rPills.length && rCards.length) {
    rPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        rPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const f = pill.dataset.roomFilter;
        rCards.forEach((card) => {
          const match = f === "all" || card.dataset.cat === f;
          card.classList.toggle("hidden-item", !match);
        });
      });
    });
  }
})();

/* Ram Setu & Sri Lanka Experiences Left/Right Carousel */
(function () {
  "use strict";
  const track = document.getElementById("catTrack");
  const prevBtn = document.getElementById("catPrev");
  const nextBtn = document.getElementById("catNext");
  if (!track) return;

  function stepSize() {
    const card = track.querySelector(".cat-card");
    return card ? card.getBoundingClientRect().width + 22 : 280;
  }

  let dir = 1;
  let timer = null;

  function slideStep(direction) {
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (direction > 0 && track.scrollLeft >= maxScroll - 4) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * stepSize(), behavior: "smooth" });
    }
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 4) dir = -1;
      else if (track.scrollLeft <= 4) dir = 1;
      track.scrollBy({ left: dir * stepSize(), behavior: "smooth" });
    }, 3200);
  }

  prevBtn?.addEventListener("click", () => {
    slideStep(-1);
    startAuto();
  });
  nextBtn?.addEventListener("click", () => {
    slideStep(1);
    startAuto();
  });

  track.addEventListener("mouseenter", () => clearInterval(timer));
  track.addEventListener("mouseleave", startAuto);
  track.addEventListener("touchstart", () => clearInterval(timer), { passive: true });
  track.addEventListener("touchend", startAuto, { passive: true });

  startAuto();
})();

/* Seamless Infinite Marquee Clone */
(function () {
  "use strict";
  const mTrack = document.getElementById("catMarquee");
  if (!mTrack || mTrack.dataset.cloned) return;
  const items = Array.from(mTrack.children);
  items.forEach((node) => {
    const clone = node.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    mTrack.appendChild(clone);
  });
  mTrack.dataset.cloned = "true";
})();
