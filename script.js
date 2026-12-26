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

  function getInitials(name) {
    return String(name || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join("");
  }

  function loadOptionalImage(container, src, altText, onReady) {
    if (!container || !src) return;

    const img = document.createElement("img");
    img.src = src;
    img.alt = altText;
    img.loading = "lazy";

    img.addEventListener("load", function () {
      img.classList.add("is-loaded");
      if (typeof onReady === "function") onReady(true, img);
    });

    img.addEventListener("error", function () {
      img.remove();
      if (typeof onReady === "function") onReady(false, null);
    });

    container.insertBefore(img, container.firstChild);
  }

  function createServiceIcon(serviceId) {
    const icons = {
      "private-day-tour":
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
      "multi-day-package":
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
      "airport-transfer":
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-.3.8 5.2 3.1-2.5 2.5-2.1-.4-.9.9 2.6 1.5 1.5 2.6.9-.9-.4-2.1 2.5-2.5 3.1 5.2.8-.3c.5-.2.8-.6.7-1.1Z"/></svg>',
      "car-with-driver":
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/><path d="M10 17h4"/></svg>',
      "custom-trip":
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><path d="M9 3v15M15 6v15"/></svg>'
    };
    return icons[serviceId] || icons["custom-trip"];
  }

  function hydrateBranding() {
    const businessName = config.businessName || "Made Bali Tours";
    document.title = businessName + " — Bali Tour Agency";

    const headerBrand = document.getElementById("header-brand");
    const footerBrand = document.getElementById("footer-brand");
    const footerBusinessName = document.getElementById("footer-business-name");
    const footerLocation = document.getElementById("footer-location");
    const footerYear = document.getElementById("footer-year");
    const heroTitle = document.getElementById("hero-title");
    const heroSubtitle = document.getElementById("hero-subtitle");
    const heroMedia = document.getElementById("hero-media");
    const contactMeta = document.getElementById("contact-meta");

    if (headerBrand) headerBrand.textContent = businessName;
    if (footerBrand) footerBrand.textContent = businessName;
    if (footerBusinessName) footerBusinessName.textContent = businessName;
    if (footerLocation && config.footerLocation) footerLocation.textContent = config.footerLocation;
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
    if (heroTitle && config.heroTitle) heroTitle.textContent = config.heroTitle;
    if (heroSubtitle && config.heroSubtitle) heroSubtitle.textContent = config.heroSubtitle;

    loadOptionalImage(heroMedia, config.heroImage, "");

    if (contactMeta) {
      contactMeta.innerHTML = "";
      if (config.officeArea) {
        const area = document.createElement("p");
        area.textContent = "Base: " + config.officeArea;
        contactMeta.appendChild(area);
      }
      if (config.contactEmail) {
        const email = document.createElement("p");
        email.textContent = "Email: " + config.contactEmail;
        contactMeta.appendChild(email);
      }
    }
  }

  function renderAboutAndWhyUs() {
    const about = config.about || {};
    const aboutHeading = document.getElementById("about-heading");
    const aboutDesc = document.getElementById("about-description");
    const aboutMedia = document.getElementById("about-media");

    if (aboutHeading && about.heading) aboutHeading.textContent = about.heading;
    if (aboutDesc && about.description) aboutDesc.textContent = about.description;
    if (aboutMedia) {
      if (about.placeholderColor) aboutMedia.style.backgroundColor = about.placeholderColor;
      loadOptionalImage(
        aboutMedia,
        about.teamPhoto,
        (config.businessName || "Made Bali Tours") + " team",
        function (loaded) {
          if (loaded) {
            aboutMedia.classList.add("is-zoomable");
            aboutMedia.addEventListener("click", function () {
              openLightbox(about.teamPhoto, (config.businessName || "Made Bali Tours") + " team");
            });
          }
        }
      );
    }

    const whyGrid = document.getElementById("why-grid");
    if (!whyGrid || !Array.isArray(config.whyUs)) return;
    whyGrid.innerHTML = "";

    config.whyUs.forEach(function (item, index) {
      const card = document.createElement("article");
      card.className = "why-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 100) + "ms");

      const num = document.createElement("span");
      num.className = "why-number";
      num.textContent = "0" + String(index + 1);

      const title = document.createElement("h4");
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.textContent = item.description;

      card.appendChild(num);
      card.appendChild(title);
      card.appendChild(desc);
      whyGrid.appendChild(card);
    });
  }

  function renderTeam() {
    const grid = document.getElementById("team-grid");
    if (!grid || !Array.isArray(config.team)) return;
    grid.innerHTML = "";

    config.team.forEach(function (member, index) {
      const card = document.createElement("article");
      card.className = "team-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 100) + "ms");

      const media = document.createElement("div");
      media.className = "team-media";
      if (member.placeholderColor) media.style.backgroundColor = member.placeholderColor;

      const initials = document.createElement("div");
      initials.className = "team-initials";
      initials.setAttribute("aria-hidden", "true");
      initials.textContent = getInitials(member.name);
      media.appendChild(initials);

      loadOptionalImage(media, member.image, member.name + " — " + member.role);

      const body = document.createElement("div");
      body.className = "team-body";

      const name = document.createElement("h3");
      name.className = "team-name";
      name.textContent = member.name;

      const role = document.createElement("p");
      role.className = "team-role";
      role.textContent = member.role;

      const langs = document.createElement("p");
      langs.className = "team-languages";
      langs.textContent = "Languages: " + member.languages;

      body.appendChild(name);
      body.appendChild(role);
      body.appendChild(langs);

      card.appendChild(media);
      if (thumbStrip) card.appendChild(thumbStrip);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  const lightboxState = {
    items: [],
    index: 0
  };

  function updateLightboxView() {
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const current = lightboxState.items[lightboxState.index];
    if (!current || !lightboxImg) return;

    lightboxImg.src = current.src;
    lightboxImg.alt = current.caption || "";
    if (lightboxCaption) {
      const countLabel =
        lightboxState.items.length > 1
          ? " (" + String(lightboxState.index + 1) + " / " + String(lightboxState.items.length) + ")"
          : "";
      lightboxCaption.textContent = (current.caption || "") + countLabel;
    }

    const hasMultiple = lightboxState.items.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
  }

  function openLightbox(itemsOrSrc, captionOrIndex) {
    const lightbox = document.getElementById("lightbox");
    const lightboxClose = document.getElementById("lightbox-close");
    if (!lightbox) return;

    if (Array.isArray(itemsOrSrc)) {
      lightboxState.items = itemsOrSrc;
      lightboxState.index = typeof captionOrIndex === "number" ? captionOrIndex : 0;
    } else {
      lightboxState.items = [{ src: itemsOrSrc, caption: captionOrIndex || "" }];
      lightboxState.index = 0;
    }

    updateLightboxView();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function renderTours() {
    const grid = document.getElementById("tours-grid");
    const select = document.getElementById("tour-select");
    const qpSelect = document.getElementById("qp-tour");
    if (!grid || !select || !Array.isArray(config.tours)) return;

    grid.innerHTML = "";

    config.tours.forEach(function (tour, index) {
      const card = document.createElement("article");
      card.className = "tour-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 110) + "ms");

      const photos =
        Array.isArray(tour.photos) && tour.photos.length > 0
          ? tour.photos
          : [{ src: tour.image, caption: tour.name + " in Bali" }];
      let activePhotoIndex = 0;

      const media = document.createElement("div");
      media.className = "tour-media";
      if (tour.placeholderColor) {
        media.style.backgroundColor = tour.placeholderColor;
      }

      let mainImgRef = null;
      loadOptionalImage(media, photos[0].src, photos[0].caption || tour.name, function (loaded, imgEl) {
        if (loaded && imgEl) {
          mainImgRef = imgEl;
          media.classList.add("is-zoomable");
          media.addEventListener("click", function () {
            openLightbox(photos, activePhotoIndex);
          });
        }
      });

      const badge = document.createElement("span");
      badge.className = "tour-badge";
      badge.textContent = tour.label || "Tour";
      media.appendChild(badge);

      let thumbStrip = null;
      if (photos.length > 1) {
        const counter = document.createElement("span");
        counter.className = "tour-photo-count";
        counter.textContent = "1 / " + String(photos.length);
        media.appendChild(counter);

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "tour-media-nav tour-media-prev";
        prevBtn.setAttribute("aria-label", "Previous photo for " + tour.name);
        prevBtn.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "tour-media-nav tour-media-next";
        nextBtn.setAttribute("aria-label", "Next photo for " + tour.name);
        nextBtn.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';

        thumbStrip = document.createElement("div");
        thumbStrip.className = "tour-thumbs";

        const thumbButtons = [];
        function setTourPhoto(nextIndex) {
          activePhotoIndex = (nextIndex + photos.length) % photos.length;
          const chosen = photos[activePhotoIndex];
          if (mainImgRef) {
            mainImgRef.src = chosen.src;
            mainImgRef.alt = chosen.caption || tour.name;
          }
          counter.textContent = String(activePhotoIndex + 1) + " / " + String(photos.length);
          thumbButtons.forEach(function (tb, tbIdx) {
            tb.classList.toggle("is-active", tbIdx === activePhotoIndex);
          });
        }

        prevBtn.addEventListener("click", function (event) {
          event.stopPropagation();
          setTourPhoto(activePhotoIndex - 1);
        });
        nextBtn.addEventListener("click", function (event) {
          event.stopPropagation();
          setTourPhoto(activePhotoIndex + 1);
        });

        photos.forEach(function (photo, pIndex) {
          const thumbBtn = document.createElement("button");
          thumbBtn.type = "button";
          thumbBtn.className = "tour-thumb" + (pIndex === 0 ? " is-active" : "");
          thumbBtn.setAttribute("aria-label", "Show photo " + String(pIndex + 1) + ": " + (photo.caption || tour.name));

          const thumbImg = document.createElement("img");
          thumbImg.src = photo.src;
          thumbImg.alt = photo.caption || tour.name;
          thumbImg.loading = "lazy";
          thumbBtn.appendChild(thumbImg);

          thumbBtn.addEventListener("click", function () {
            setTourPhoto(pIndex);
          });

          thumbButtons.push(thumbBtn);
          thumbStrip.appendChild(thumbBtn);
        });

        media.appendChild(prevBtn);
        media.appendChild(nextBtn);
      }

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

        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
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
      if (thumbStrip) card.appendChild(thumbStrip);
      card.appendChild(body);
      grid.appendChild(card);

      const option = document.createElement("option");
      option.value = tour.id;
      option.textContent = tour.name + " (" + tour.duration + ")";
      select.appendChild(option);

      if (qpSelect) {
        const qpOption = document.createElement("option");
        qpOption.value = tour.id;
        qpOption.textContent = tour.name;
        qpSelect.appendChild(qpOption);
      }
    });
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !Array.isArray(config.services)) return;
    grid.innerHTML = "";

    config.services.forEach(function (service, index) {
      const card = document.createElement("article");
      card.className = "service-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 80) + "ms");

      const icon = document.createElement("div");
      icon.className = "service-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = createServiceIcon(service.id);

      const title = document.createElement("h3");
      title.textContent = service.title;

      const desc = document.createElement("p");
      desc.textContent = service.description;

      card.appendChild(icon);
      card.appendChild(title);
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  function renderVehicles() {
    const grid = document.getElementById("vehicles-grid");
    if (!grid || !Array.isArray(config.vehicles)) return;
    grid.innerHTML = "";

    const vehicleLightboxItems = config.vehicles.map(function (v) {
      return { src: v.image, caption: v.name + " — " + v.capacity };
    });

    config.vehicles.forEach(function (vehicle, index) {
      const card = document.createElement("article");
      card.className = "vehicle-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 100) + "ms");

      const media = document.createElement("div");
      media.className = "vehicle-media";
      if (vehicle.placeholderColor) media.style.backgroundColor = vehicle.placeholderColor;
      loadOptionalImage(media, vehicle.image, vehicle.name, function (loaded) {
        if (loaded) {
          media.classList.add("is-zoomable");
          media.addEventListener("click", function () {
            openLightbox(vehicleLightboxItems, index);
          });
        }
      });

      const badge = document.createElement("span");
      badge.className = "vehicle-badge";
      badge.textContent = vehicle.name;
      media.appendChild(badge);

      const body = document.createElement("div");
      body.className = "vehicle-body";

      const title = document.createElement("h3");
      title.className = "vehicle-name";
      title.textContent = vehicle.name;

      const cap = document.createElement("p");
      cap.className = "vehicle-capacity";
      cap.textContent = vehicle.capacity;

      const notes = document.createElement("p");
      notes.className = "vehicle-notes";
      notes.textContent = vehicle.notes;

      body.appendChild(title);
      body.appendChild(cap);
      body.appendChild(notes);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderGalleryAndLightbox() {
    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("lightbox");
    const lightboxClose = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!grid || !Array.isArray(config.gallery)) return;

    grid.innerHTML = "";

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    function stepLightbox(delta) {
      if (lightboxState.items.length <= 1) return;
      lightboxState.index =
        (lightboxState.index + delta + lightboxState.items.length) % lightboxState.items.length;
      updateLightboxView();
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepLightbox(1); });
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", function (event) {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });

    const galleryItems = config.gallery.map(function (g) {
      return { src: g.src, caption: g.caption || "Bali scenery" };
    });

    config.gallery.forEach(function (item, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item reveal is-zoomable";
      btn.style.setProperty("--reveal-delay", String(index * 80) + "ms");
      btn.setAttribute("aria-label", "View photo: " + (item.caption || "Bali scenery"));
      if (item.placeholderColor) btn.style.backgroundColor = item.placeholderColor;

      const caption = document.createElement("span");
      caption.className = "gallery-caption";
      caption.textContent = item.caption || "";
      btn.appendChild(caption);

      loadOptionalImage(btn, item.src, item.caption || "Bali scenery", function (loaded) {
        if (!loaded) btn.disabled = true;
      });

      btn.addEventListener("click", function () {
        openLightbox(galleryItems, index);
      });

      grid.appendChild(btn);
    });
  }

  function renderReviews() {
    const container = document.getElementById("reviews-container");
    if (!container) return;
    container.innerHTML = "";

    const reviews = Array.isArray(config.reviews) ? config.reviews : [];
    if (reviews.length === 0) {
      const empty = document.createElement("div");
      empty.className = "reviews-empty reveal";

      const title = document.createElement("h3");
      title.textContent = "Verified guest reviews coming soon";

      const text = document.createElement("p");
      text.textContent =
        "We do not display sample or placeholder ratings. Real traveler feedback will be published here once trips are completed.";

      empty.appendChild(title);
      empty.appendChild(text);
      container.appendChild(empty);
      return;
    }

    const grid = document.createElement("div");
    grid.className = "reviews-grid";

    reviews.forEach(function (review, index) {
      const card = document.createElement("article");
      card.className = "review-card reveal";
      card.style.setProperty("--reveal-delay", String(index * 90) + "ms");

      const body = document.createElement("p");
      body.className = "review-text";
      body.textContent = review.text;

      const author = document.createElement("p");
      author.className = "review-author";
      author.textContent = review.author;

      const trip = document.createElement("p");
      trip.className = "review-trip";
      trip.textContent = review.trip || "";

      card.appendChild(body);
      card.appendChild(author);
      if (review.trip) card.appendChild(trip);
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  function renderFAQs() {
    const list = document.getElementById("faq-list");
    if (!list || !Array.isArray(config.faqs)) return;
    list.innerHTML = "";

    config.faqs.forEach(function (faq, index) {
      const item = document.createElement("div");
      item.className = "faq-item" + (index === 0 ? " is-open" : "");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-question";
      btn.setAttribute("aria-expanded", index === 0 ? "true" : "false");
      btn.setAttribute("aria-controls", "faq-answer-" + String(index));

      const qText = document.createElement("span");
      qText.textContent = faq.question;

      const chevron = document.createElement("span");
      chevron.className = "faq-chevron";
      chevron.setAttribute("aria-hidden", "true");
      chevron.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

      btn.appendChild(qText);
      btn.appendChild(chevron);

      const answer = document.createElement("div");
      answer.className = "faq-answer";
      answer.id = "faq-answer-" + String(index);
      answer.textContent = faq.answer;
      answer.hidden = index !== 0;

      btn.addEventListener("click", function () {
        const willOpen = answer.hidden;
        answer.hidden = !willOpen;
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        item.classList.toggle("is-open", willOpen);
      });

      item.appendChild(btn);
      item.appendChild(answer);
      list.appendChild(item);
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
        "Hello " + (config.businessName || "Made Bali Tours") + " team, we would like to inquire about a private tour.",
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

      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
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
      if (window.innerWidth > 980) closeMenu();
    });
  }

  function formatDurationMinutes(totalMinutes) {
    if (!totalMinutes || totalMinutes <= 0) return "0 hours";
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours === 0) return String(mins) + " min";
    if (mins === 0) return String(hours) + (hours === 1 ? " hour" : " hours");
    return String(hours) + (hours === 1 ? " hr " : " hrs ") + String(mins) + " min";
  }

  function hasFarApartAreas(areasSet) {
    if (areasSet.size >= 3) return true;
    const has = function (name) {
      return areasSet.has(name);
    };
    if (has("North Bali") && has("South Bali")) return true;
    if (has("East Bali") && has("South Bali")) return true;
    if (has("East Bali") && has("North Bali")) return true;
    return false;
  }

  function renderCustomTrip() {
    const groupsContainer = document.getElementById("custom-destinations-groups");
    const otherInput = document.getElementById("custom-other-places");
    const selectionError = document.getElementById("error-custom-selection");
    const summaryEmpty = document.getElementById("custom-summary-empty");
    const summaryList = document.getElementById("custom-summary-list");
    const totalTimeEl = document.getElementById("custom-total-time");
    const warningBanner = document.getElementById("custom-route-warning");
    const whatsappStatus = document.getElementById("custom-whatsapp-status");
    const form = document.getElementById("custom-trip-form");
    const submitBtn = document.getElementById("custom-submit");
    const feedback = document.getElementById("custom-form-feedback");

    const nameInput = document.getElementById("custom-name");
    const dateInput = document.getElementById("custom-date");
    const guestsInput = document.getElementById("custom-guests");
    const pickupInput = document.getElementById("custom-pickup");
    const pickupTimeInput = document.getElementById("custom-pickup-time");
    const notesInput = document.getElementById("custom-notes");

    if (!groupsContainer || !form || !Array.isArray(config.customTripDestinations)) return;

    const today = getTodayISO();
    if (dateInput) dateInput.min = today;

    const whatsappNumber = cleanPhoneNumber(config.whatsappNumber);
    const isBookingActive = whatsappNumber.length > 0;
    if (!isBookingActive) {
      if (whatsappStatus) {
        whatsappStatus.textContent = "Online booking is not active yet";
        whatsappStatus.hidden = false;
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Online booking is not active yet";
      }
    }

    const selectedIds = new Set();
    const areaOrder = ["Ubud", "East Bali", "North Bali", "South Bali"];
    const destinations = config.customTripDestinations;

    function updateSummary() {
      const selectedDests = destinations.filter(function (d) {
        return selectedIds.has(d.id);
      });
      const otherText = otherInput ? otherInput.value.trim() : "";

      if (selectionError && (selectedDests.length > 0 || otherText)) {
        selectionError.textContent = "";
        if (otherInput) otherInput.removeAttribute("aria-invalid");
      }

      const hasAny = selectedDests.length > 0 || otherText.length > 0;
      if (summaryEmpty) summaryEmpty.hidden = hasAny;
      if (summaryList) {
        summaryList.hidden = !hasAny;
        summaryList.innerHTML = "";

        selectedDests.forEach(function (dest) {
          const li = document.createElement("li");
          const nameSpan = document.createElement("span");
          nameSpan.textContent = dest.name + " (" + dest.area + ")";
          const durSpan = document.createElement("span");
          durSpan.textContent = dest.durationLabel || formatDurationMinutes(dest.durationMinutes);
          li.appendChild(nameSpan);
          li.appendChild(durSpan);
          summaryList.appendChild(li);
        });

        if (otherText) {
          const li = document.createElement("li");
          const nameSpan = document.createElement("span");
          nameSpan.textContent = "Other: " + otherText;
          const durSpan = document.createElement("span");
          durSpan.textContent = "Custom";
          li.appendChild(nameSpan);
          li.appendChild(durSpan);
          summaryList.appendChild(li);
        }
      }

      const totalMinutes = selectedDests.reduce(function (sum, d) {
        return sum + (Number(d.durationMinutes) || 0);
      }, 0);
      if (totalTimeEl) {
        totalTimeEl.textContent = formatDurationMinutes(totalMinutes);
      }

      const areasSet = new Set(
        selectedDests.map(function (d) {
          return d.area;
        })
      );
      const totalPlaceCount = selectedDests.length + (otherText ? 1 : 0);
      const showWarning = totalPlaceCount > 4 || hasFarApartAreas(areasSet);
      if (warningBanner) {
        warningBanner.hidden = !showWarning;
      }
    }

    groupsContainer.innerHTML = "";

    areaOrder.forEach(function (areaName) {
      const areaDests = destinations.filter(function (d) {
        return d.area === areaName;
      });
      if (areaDests.length === 0) return;

      const group = document.createElement("div");
      group.className = "area-group reveal";

      const header = document.createElement("div");
      header.className = "area-group-header";

      const title = document.createElement("h3");
      title.className = "area-group-title";
      title.textContent = areaName;

      const count = document.createElement("span");
      count.className = "area-group-count";
      count.textContent = String(areaDests.length) + " places";

      header.appendChild(title);
      header.appendChild(count);

      const grid = document.createElement("div");
      grid.className = "destinations-grid";

      areaDests.forEach(function (dest) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "dest-card";
        card.setAttribute("aria-pressed", "false");

        const media = document.createElement("div");
        media.className = "dest-media";
        if (dest.placeholderColor) media.style.backgroundColor = dest.placeholderColor;
        loadOptionalImage(media, dest.image, dest.name + " in " + dest.area);

        const areaPill = document.createElement("span");
        areaPill.className = "dest-area-pill";
        areaPill.textContent = dest.area;
        media.appendChild(areaPill);

        const check = document.createElement("span");
        check.className = "dest-check";
        check.setAttribute("aria-hidden", "true");
        check.innerHTML =
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
        media.appendChild(check);

        const body = document.createElement("div");
        body.className = "dest-body";

        const name = document.createElement("p");
        name.className = "dest-name";
        name.textContent = dest.name;

        const dur = document.createElement("p");
        dur.className = "dest-duration";
        dur.textContent = "Est. visit: " + (dest.durationLabel || formatDurationMinutes(dest.durationMinutes));

        body.appendChild(name);
        body.appendChild(dur);

        card.appendChild(media);
        card.appendChild(body);

        card.addEventListener("click", function () {
          const willSelect = !selectedIds.has(dest.id);
          if (willSelect) {
            selectedIds.add(dest.id);
          } else {
            selectedIds.delete(dest.id);
          }
          card.classList.toggle("is-selected", willSelect);
          card.setAttribute("aria-pressed", willSelect ? "true" : "false");
          updateSummary();
        });

        grid.appendChild(card);
      });

      group.appendChild(header);
      group.appendChild(grid);
      groupsContainer.appendChild(group);
    });

    if (otherInput) {
      otherInput.addEventListener("input", function () {
        updateSummary();
        if (feedback) feedback.textContent = "";
      });
    }

    nameInput.addEventListener("input", function () {
      clearFieldError(nameInput, "error-custom-name");
      if (feedback) feedback.textContent = "";
    });
    dateInput.addEventListener("input", function () {
      clearFieldError(dateInput, "error-custom-date");
      if (feedback) feedback.textContent = "";
    });
    guestsInput.addEventListener("input", function () {
      clearFieldError(guestsInput, "error-custom-guests");
      if (feedback) feedback.textContent = "";
    });
    pickupInput.addEventListener("input", function () {
      clearFieldError(pickupInput, "error-custom-pickup");
      if (feedback) feedback.textContent = "";
    });
    pickupTimeInput.addEventListener("input", function () {
      clearFieldError(pickupTimeInput, "error-custom-pickup-time");
      if (feedback) feedback.textContent = "";
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (feedback) feedback.textContent = "";

      if (!isBookingActive) {
        if (feedback) feedback.textContent = "Online booking is not active yet";
        return;
      }

      const selectedDests = destinations.filter(function (d) {
        return selectedIds.has(d.id);
      });
      const otherText = otherInput ? otherInput.value.trim() : "";
      const name = nameInput.value.trim();
      const dateValue = dateInput.value;
      const guestsRaw = guestsInput.value.trim();
      const guests = Number(guestsRaw);
      const pickup = pickupInput.value.trim();
      const pickupTime = pickupTimeInput.value;
      const notes = notesInput ? notesInput.value.trim() : "";
      const currentToday = getTodayISO();

      let firstInvalid = null;

      if (selectedDests.length === 0 && !otherText) {
        if (selectionError) {
          selectionError.textContent =
            "Please select at least one destination or enter other places you want to visit.";
        }
        if (otherInput) {
          otherInput.setAttribute("aria-invalid", "true");
          firstInvalid = firstInvalid || otherInput;
        }
      } else if (selectionError) {
        selectionError.textContent = "";
        if (otherInput) otherInput.removeAttribute("aria-invalid");
      }

      if (!name) {
        setFieldError(nameInput, "error-custom-name", "Please enter your name.");
        firstInvalid = firstInvalid || nameInput;
      } else {
        clearFieldError(nameInput, "error-custom-name");
      }

      if (!dateValue) {
        setFieldError(dateInput, "error-custom-date", "Please select a tour date.");
        firstInvalid = firstInvalid || dateInput;
      } else if (dateValue < currentToday) {
        setFieldError(dateInput, "error-custom-date", "Please choose today or a future date.");
        firstInvalid = firstInvalid || dateInput;
      } else {
        clearFieldError(dateInput, "error-custom-date");
      }

      if (!guestsRaw || !Number.isFinite(guests) || guests < 1 || !Number.isInteger(guests)) {
        setFieldError(guestsInput, "error-custom-guests", "Please enter at least 1 guest.");
        firstInvalid = firstInvalid || guestsInput;
      } else {
        clearFieldError(guestsInput, "error-custom-guests");
      }

      if (!pickup) {
        setFieldError(pickupInput, "error-custom-pickup", "Please enter your pickup hotel or area.");
        firstInvalid = firstInvalid || pickupInput;
      } else {
        clearFieldError(pickupInput, "error-custom-pickup");
      }

      if (!pickupTime) {
        setFieldError(pickupTimeInput, "error-custom-pickup-time", "Please select a pickup time.");
        firstInvalid = firstInvalid || pickupTimeInput;
      } else {
        clearFieldError(pickupTimeInput, "error-custom-pickup-time");
      }

      if (firstInvalid) {
        if (feedback) feedback.textContent = "Please check the highlighted fields before requesting a quote.";
        firstInvalid.focus();
        return;
      }

      const totalMinutes = selectedDests.reduce(function (sum, d) {
        return sum + (Number(d.durationMinutes) || 0);
      }, 0);

      const destLines = selectedDests.map(function (d) {
        return "- " + d.name + " (" + d.area + ", " + (d.durationLabel || formatDurationMinutes(d.durationMinutes)) + ")";
      });
      if (otherText) {
        destLines.push("- Other places: " + otherText);
      }

      const messageLines = [
        "Hello " + (config.businessName || "Made Bali Tours") + " team, we would like to request a quote for a Custom Trip.",
        "",
        "Selected destinations:",
        destLines.join("\n"),
        "Estimated visit time (excluding travel): " + formatDurationMinutes(totalMinutes),
        "",
        "Name: " + name,
        "Date: " + dateValue,
        "Guests: " + guests,
        "Pickup hotel/area: " + pickup,
        "Pickup time: " + pickupTime
      ];

      if (notes) {
        messageLines.push("Notes: " + notes);
      }

      const whatsappUrl =
        "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(messageLines.join("\n"));

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });

    updateSummary();
  }

  function setupAnimations() {
    const header = document.querySelector(".site-header");
    const heroMedia = document.getElementById("hero-media");
    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    const revealItems = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("js-reveal");

    function revealVisibleItems() {
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      revealItems.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 60) {
          el.classList.add("is-visible");
        }
      });
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });

    window.addEventListener("scroll", revealVisibleItems, { passive: true });
    window.setTimeout(revealVisibleItems, 120);
  }

  [
    hydrateBranding,
    renderAboutAndWhyUs,
    renderTours,
    renderCustomTrip,
    renderServices,
    renderVehicles,
    renderGalleryAndLightbox,
    renderReviews,
    renderFAQs,
    setupBookingForm,
    setupQuickPlanner,
    setupMobileMenu,
    setupAnimations
  ].forEach(function (fn) {
    try {
      fn();
    } catch (err) {
      console.error("Init error in " + fn.name + ":", err);
    }
  });
})();
