(function () {
  "use strict";

  const config = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : null;
  if (!config) return;

  function cleanPhoneNumber(raw) {
    return String(raw || "").replace(/\D/g, "");
  }

  function getTodayISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function loadOptionalImage(container, src, altText) {
    if (!container || !src) return;

    const img = document.createElement("img");
    img.src = src;
    img.alt = altText;
    img.loading = "lazy";

    img.addEventListener("load", function () {
      img.classList.add("is-loaded");
    });

    img.addEventListener("error", function () {
      // Keep the solid color placeholder block if the photo does not exist yet
      img.remove();
    });

    container.appendChild(img);
  }

  function hydrateBranding() {
    const businessName = config.businessName || "Made Bali Tours";
    document.title = businessName + " — Private Day Tours in Bali";

    const headerBrand = document.getElementById("header-brand");
    const footerBrand = document.getElementById("footer-brand");
    const footerBusinessName = document.getElementById("footer-business-name");
    const footerLocation = document.getElementById("footer-location");
    const footerYear = document.getElementById("footer-year");
    const heroTitle = document.getElementById("hero-title");
    const heroSubtitle = document.getElementById("hero-subtitle");
    const heroMedia = document.getElementById("hero-media");

    if (headerBrand) headerBrand.textContent = businessName;
    if (footerBrand) footerBrand.textContent = businessName;
    if (footerBusinessName) footerBusinessName.textContent = businessName;
    if (footerLocation && config.footerLocation) footerLocation.textContent = config.footerLocation;
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
    if (heroTitle && config.heroTitle) heroTitle.textContent = config.heroTitle;
    if (heroSubtitle && config.heroSubtitle) heroSubtitle.textContent = config.heroSubtitle;

    loadOptionalImage(heroMedia, config.heroImage, "");
  }

  function renderTours() {
    const grid = document.getElementById("tours-grid");
    const select = document.getElementById("tour-select");
    if (!grid || !select || !Array.isArray(config.tours)) return;

    grid.innerHTML = "";

    config.tours.forEach(function (tour, index) {
      // Card container
      const card = document.createElement("article");
      card.className = "tour-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 110) + "ms");

      // Media block (solid color placeholder until photo exists)
      const media = document.createElement("div");
      media.className = "tour-media";
      if (tour.placeholderColor) {
        media.style.backgroundColor = tour.placeholderColor;
      }
      loadOptionalImage(media, tour.image, tour.name + " in Bali");

      const badge = document.createElement("span");
      badge.className = "tour-badge";
      badge.textContent = tour.label || "Tour";
      media.appendChild(badge);

      // Card body
      const body = document.createElement("div");
      body.className = "tour-body";

      const title = document.createElement("h3");
      title.className = "tour-title";
      title.textContent = tour.name;

      const meta = document.createElement("div");
      meta.className = "tour-meta";

      const durationPill = document.createElement("span");
      durationPill.className = "meta-pill";
      durationPill.textContent = tour.duration;

      const difficultyPill = document.createElement("span");
      difficultyPill.className = "meta-pill";
      difficultyPill.textContent = tour.difficulty;

      meta.appendChild(durationPill);
      meta.appendChild(difficultyPill);

      const itineraryHeading = document.createElement("h4");
      itineraryHeading.className = "itinerary-heading";
      itineraryHeading.textContent = "Itinerary";

      const list = document.createElement("ul");
      list.className = "itinerary-list";

      (tour.itinerary || []).forEach(function (item) {
        const li = document.createElement("li");
        li.className = "itinerary-item";

        const time = document.createElement("span");
        time.className = "itinerary-time";
        time.textContent = item.time;

        const activity = document.createElement("span");
        activity.className = "itinerary-activity";
        activity.textContent = item.activity;

        li.appendChild(time);
        li.appendChild(activity);
        list.appendChild(li);
      });

      const footer = document.createElement("div");
      footer.className = "tour-footer";

      const priceRow = document.createElement("div");
      priceRow.className = "tour-price-row";

      const priceLabel = document.createElement("span");
      priceLabel.className = "price-label";
      priceLabel.textContent = "Price";

      const priceValue = document.createElement("span");
      priceValue.className = "price-value";
      priceValue.textContent = tour.price || "Price on request";

      priceRow.appendChild(priceLabel);
      priceRow.appendChild(priceValue);

      const chooseBtn = document.createElement("button");
      chooseBtn.type = "button";
      chooseBtn.className = "btn btn-primary btn-full";
      chooseBtn.textContent = "Choose this tour";
      chooseBtn.addEventListener("click", function () {
        select.value = tour.id;
        clearFieldError(select, "error-tour");

        select.classList.remove("field-highlight");
        void select.offsetWidth;
        select.classList.add("field-highlight");

        const bookingSection = document.getElementById("booking");
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        const nameInput = document.getElementById("guest-name");
        if (nameInput && !nameInput.value.trim()) {
          window.setTimeout(function () {
            nameInput.focus({ preventScroll: true });
          }, 420);
        }
      });

      footer.appendChild(priceRow);
      footer.appendChild(chooseBtn);

      body.appendChild(title);
      body.appendChild(meta);
      body.appendChild(itineraryHeading);
      body.appendChild(list);
      body.appendChild(footer);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);

      // Select option in booking form
      const option = document.createElement("option");
      option.value = tour.id;
      option.textContent = tour.name + " (" + tour.duration + ")";
      select.appendChild(option);

      // Select option in quick trip planner bar
      const qpSelect = document.getElementById("qp-tour");
      if (qpSelect) {
        const qpOption = document.createElement("option");
        qpOption.value = tour.id;
        qpOption.textContent = tour.name;
        qpSelect.appendChild(qpOption);
      }
    });
  }

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorId) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  }

  function setupBookingForm() {
    const form = document.getElementById("booking-form");
    const statusBanner = document.getElementById("whatsapp-status");
    const submitBtn = document.getElementById("booking-submit");
    const feedback = document.getElementById("form-feedback");

    const nameInput = document.getElementById("guest-name");
    const tourSelect = document.getElementById("tour-select");
    const dateInput = document.getElementById("tour-date");
    const guestsInput = document.getElementById("guest-count");
    const pickupInput = document.getElementById("pickup-area");

    if (!form || !dateInput) return;

    const today = getTodayISO();
    dateInput.min = today;

    const whatsappNumber = cleanPhoneNumber(config.whatsappNumber);
    const isBookingActive = whatsappNumber.length > 0;

    if (!isBookingActive) {
      if (statusBanner) {
        statusBanner.textContent = "Online booking is not active yet";
        statusBanner.hidden = false;
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Online booking is not active yet";
      }
    }

    // Clear individual errors as user edits
    nameInput.addEventListener("input", function () {
      clearFieldError(nameInput, "error-name");
      if (feedback) feedback.textContent = "";
    });
    tourSelect.addEventListener("change", function () {
      clearFieldError(tourSelect, "error-tour");
      if (feedback) feedback.textContent = "";
    });
    dateInput.addEventListener("input", function () {
      clearFieldError(dateInput, "error-date");
      if (feedback) feedback.textContent = "";
    });
    guestsInput.addEventListener("input", function () {
      clearFieldError(guestsInput, "error-guests");
      if (feedback) feedback.textContent = "";
    });
    pickupInput.addEventListener("input", function () {
      clearFieldError(pickupInput, "error-pickup");
      if (feedback) feedback.textContent = "";
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (feedback) feedback.textContent = "";

      if (!isBookingActive) {
        if (feedback) feedback.textContent = "Online booking is not active yet";
        return;
      }

      const name = nameInput.value.trim();
      const tourId = tourSelect.value;
      const dateValue = dateInput.value;
      const guestsRaw = guestsInput.value.trim();
      const guests = Number(guestsRaw);
      const pickup = pickupInput.value.trim();
      const currentToday = getTodayISO();

      let firstInvalid = null;

      if (!name) {
        setFieldError(nameInput, "error-name", "Please enter your name.");
        firstInvalid = firstInvalid || nameInput;
      } else {
        clearFieldError(nameInput, "error-name");
      }

      if (!tourId) {
        setFieldError(tourSelect, "error-tour", "Please choose a tour.");
        firstInvalid = firstInvalid || tourSelect;
      } else {
        clearFieldError(tourSelect, "error-tour");
      }

      if (!dateValue) {
        setFieldError(dateInput, "error-date", "Please select a tour date.");
        firstInvalid = firstInvalid || dateInput;
      } else if (dateValue < currentToday) {
        setFieldError(dateInput, "error-date", "Please choose today or a future date.");
        firstInvalid = firstInvalid || dateInput;
      } else {
        clearFieldError(dateInput, "error-date");
      }

      if (!guestsRaw || !Number.isFinite(guests) || guests < 1 || !Number.isInteger(guests)) {
        setFieldError(guestsInput, "error-guests", "Please enter at least 1 guest.");
        firstInvalid = firstInvalid || guestsInput;
      } else {
        clearFieldError(guestsInput, "error-guests");
      }

      if (!pickup) {
        setFieldError(pickupInput, "error-pickup", "Please enter your pickup hotel or area.");
        firstInvalid = firstInvalid || pickupInput;
      } else {
        clearFieldError(pickupInput, "error-pickup");
      }

      if (firstInvalid) {
        if (feedback) feedback.textContent = "Please check the highlighted fields before continuing.";
        firstInvalid.focus();
        return;
      }

      const selectedTour = (config.tours || []).find(function (t) {
        return t.id === tourId;
      });
      const tourName = selectedTour ? selectedTour.name : tourId;

      const messageLines = [
        "Hello " + (config.businessName || "Made Bali Tours") + ", I would like to ask about a private day tour.",
        "",
        "Name: " + name,
        "Tour: " + tourName,
        "Date: " + dateValue,
        "Guests: " + guests,
        "Pickup hotel/area: " + pickup
      ];

      const whatsappUrl =
        "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(messageLines.join("\n"));

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  function setupAnimations() {
    const header = document.querySelector(".site-header");
    const heroMedia = document.getElementById("hero-media");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Header glass shadow on scroll + subtle hero parallax
    let ticking = false;
    function updateScrollEffects() {
      const y = window.scrollY || 0;
      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
      }
      if (heroMedia && !reduceMotion && y < window.innerHeight * 1.2) {
        heroMedia.style.transform = "translate3d(0, " + (y * 0.14).toFixed(1) + "px, 0)";
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollEffects);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollEffects();

    // Scroll-reveal for cards and section headings
    const revealItems = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  function setupMobileMenu() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (!header || !toggle || !nav) return;

    function closeMenu() {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      const isOpen = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  function setupQuickPlanner() {
    const qpForm = document.getElementById("quick-planner");
    const qpTour = document.getElementById("qp-tour");
    const qpDate = document.getElementById("qp-date");
    const qpGuests = document.getElementById("qp-guests");
    const tourSelect = document.getElementById("tour-select");
    const dateInput = document.getElementById("tour-date");
    const guestsInput = document.getElementById("guest-count");
    const nameInput = document.getElementById("guest-name");

    if (!qpForm) return;
    if (qpDate) qpDate.min = getTodayISO();

    qpForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (qpTour && qpTour.value && tourSelect) {
        tourSelect.value = qpTour.value;
        clearFieldError(tourSelect, "error-tour");
      }
      if (qpDate && qpDate.value && dateInput) {
        dateInput.value = qpDate.value;
        clearFieldError(dateInput, "error-date");
      }
      if (qpGuests && qpGuests.value && guestsInput) {
        guestsInput.value = qpGuests.value;
        clearFieldError(guestsInput, "error-guests");
      }

      const bookingSection = document.getElementById("booking");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (tourSelect && qpTour && qpTour.value) {
        tourSelect.classList.remove("field-highlight");
        void tourSelect.offsetWidth;
        tourSelect.classList.add("field-highlight");
      }

      if (nameInput && !nameInput.value.trim()) {
        window.setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  }

  hydrateBranding();
  renderTours();
  setupBookingForm();
  setupQuickPlanner();
  setupMobileMenu();
  setupAnimations();
})();
