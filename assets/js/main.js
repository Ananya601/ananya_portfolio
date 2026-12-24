/**
 * ANANYA DUTTA — PORTFOLIO INTERACTIVITY
 * Clean, dependency-free vanilla JavaScript.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};

  /* --------------------------------------------------------------------------
     Utilities
  -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
     Footer Year & Availability Text
  -------------------------------------------------------------------------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const availEl = document.getElementById("availability-text");
  if (availEl && data.profile && data.profile.availabilityText) {
    availEl.textContent = data.profile.availabilityText;
  }

  /* --------------------------------------------------------------------------
     Contact Links Hydration (Single Source of Truth)
  -------------------------------------------------------------------------- */
  function initContactLinks() {
    const c = data.contact || {};
    const waDigits = String(c.whatsappNumber || "").replace(/\D/g, "");
    const waUrl = waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
          "Hi Ananya, I'd like to discuss digital advertising services for my business."
        )}`
      : "#contact";
    const mailUrl = c.email ? `mailto:${c.email}` : "#contact";
    const fbUrl = c.facebook || "#contact";
    const igUrl = (c.instagram || "").trim();

    const setHref = (id, href, external) => {
      const el = document.getElementById(id);
      if (!el || !href) return;
      el.setAttribute("href", href);
      if (!external) {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      } else {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    };

    setHref("channel-whatsapp", waUrl, Boolean(waDigits));
    setHref("channel-email", mailUrl, false);
    setHref("channel-facebook", fbUrl, Boolean(c.facebook));
    setHref("channel-instagram", igUrl || "#contact", Boolean(igUrl));
    setHref("footer-wa", waUrl, Boolean(waDigits));
    setHref("footer-email", mailUrl, false);
    setHref("footer-fb", fbUrl, Boolean(c.facebook));
    setHref("footer-ig", igUrl || "#contact", Boolean(igUrl));

    const waText = document.getElementById("channel-whatsapp-text");
    if (waText && c.whatsappDisplay) waText.textContent = c.whatsappDisplay;

    const mailText = document.getElementById("channel-email-text");
    if (mailText && c.email) mailText.textContent = c.email;

    const igText = document.getElementById("channel-instagram-text");
    if (igText) {
      igText.textContent = igUrl
        ? c.instagramDisplay || "Message on Instagram"
        : "Add Instagram URL in data.js";
    }
  }

  /* --------------------------------------------------------------------------
     Header Scroll State & Mobile Drawer
  -------------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let scrollTicking = false;
  const updateHeader = () => {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", scrollY > 24);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    scrollTicking = false;
  };
  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateHeader);
    }
  };
  updateHeader();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateHeader, { passive: true });

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });
  }

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* --------------------------------------------------------------------------
     Active Nav Scroll Spy
  -------------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* --------------------------------------------------------------------------
     Meta Ads Interactive Campaign Framework Tabs
  -------------------------------------------------------------------------- */
  const funnelBody = document.getElementById("funnel-body");
  const funnelTabs = document.querySelectorAll(".funnel-tab");

  function renderFunnel(key, animate) {
    if (!funnelBody || !data.metaFunnel || !data.metaFunnel[key]) return;
    const item = data.metaFunnel[key];
    const stepsHtml = item.steps
      .map(
        (s, i) => `
        <div class="funnel-step">
          <span class="funnel-step-num">STEP 0${i + 1}</span>
          <strong>${escapeHtml(s.label)}</strong>
          <span>${escapeHtml(s.detail)}</span>
        </div>`
      )
      .join("");

    const placementsHtml = item.placements
      .map((p) => `<span>${escapeHtml(p)}</span>`)
      .join("");

    funnelBody.innerHTML = `
      <div class="funnel-body-grid${animate && !prefersReducedMotion ? " is-entering" : ""}">
        <div class="funnel-summary">
          <span class="mono-label">${escapeHtml(item.badge)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <div class="placement-chips">${placementsHtml}</div>
        </div>
        <div class="funnel-steps">${stepsHtml}</div>
      </div>
    `;
  }

  funnelTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.classList.contains("is-active")) return;
      funnelTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderFunnel(tab.dataset.funnel, true);
    });
  });

  renderFunnel("leadgen", false);

  /* --------------------------------------------------------------------------
     Google Ads Interactive Search Ad Preview
  -------------------------------------------------------------------------- */
  const serpExamples = {
    renovation: {
      query: "home renovation services near me",
      url: "www.yourbusiness.com/renovation",
      headline: "Your Business Name | Trusted Home Renovation Quotes",
      copy: "Planning a kitchen, bath, or interior upgrade? Request a consultation today. Clear communication and dedicated local project support.",
      sitelinks: ["Request a Quote", "View Services", "Contact Us"]
    },
    local: {
      query: "local service specialist consultation",
      url: "www.yourbusiness.com/services",
      headline: "Your Business Name | Local Service Specialists",
      copy: "Looking for dependable local service? Explore our service options and book your inquiry directly online with fast response support.",
      sitelinks: ["Book Inquiry", "Service Areas", "About Our Team"]
    },
    restaurant: {
      query: "best family restaurant near me",
      url: "www.yourbusiness.com/menu",
      headline: "Your Restaurant Name | Fresh Menu & Table Booking",
      copy: "Explore signature dishes, dine-in options, and special offers. Reserve your table or order directly from our website today.",
      sitelinks: ["Explore Menu", "Reserve a Table", "Directions"]
    }
  };

  const serpPresets = document.querySelectorAll(".serp-preset");
  const serpResultEl = document.querySelector(".serp-result");
  serpPresets.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active")) return;
      const preset = serpExamples[btn.dataset.serp];
      if (!preset) return;
      serpPresets.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setTxt("serp-query", preset.query);
      setTxt("serp-url", preset.url);
      setTxt("serp-headline", preset.headline);
      setTxt("serp-copy", preset.copy);

      const linksEl = document.getElementById("serp-sitelinks");
      if (linksEl) {
        linksEl.innerHTML = preset.sitelinks
          .map((l) => `<span>${escapeHtml(l)}</span>`)
          .join("");
      }

      if (serpResultEl && !prefersReducedMotion) {
        serpResultEl.classList.remove("is-entering");
        void serpResultEl.offsetWidth;
        serpResultEl.classList.add("is-entering");
      }
    });
  });

  /* --------------------------------------------------------------------------
     Advertising Portfolio & Case Studies + Modal
  -------------------------------------------------------------------------- */
  const portfolioGrid = document.getElementById("portfolio-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("case-modal");
  const modalContent = document.getElementById("modal-content");
  const modalClose = document.getElementById("modal-close");
  let lastFocusedEl = null;

  function mediaMarkup(item, isModal) {
    if (item.screenshot) {
      return `<img src="${escapeHtml(item.screenshot)}" alt="${escapeHtml(item.title)} screenshot" loading="lazy" />`;
    }
    return `
      <div class="case-placeholder">
        <span class="case-placeholder-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
        </span>
        <strong>${escapeHtml(item.screenshotPlaceholderTitle || "Campaign Screenshot Slot")}</strong>
        <span>${escapeHtml(item.screenshotPlaceholderHint || "Update assets/js/data.js with a real image path")}</span>
        ${isModal ? "" : ""}
      </div>
    `;
  }

  function renderPortfolio(filter, animate) {
    if (!portfolioGrid || !Array.isArray(data.caseStudies)) return;

    const items = data.caseStudies.filter((item) => {
      if (filter === "all") return true;
      if (filter === "meta") return item.category === "meta" || item.tags.includes("Meta Ads");
      if (filter === "google") return item.category === "google" || item.tags.includes("Google Ads");
      if (filter === "leadgen") return item.category === "leadgen" || item.tags.includes("Lead Generation");
      return true;
    });

    portfolioGrid.innerHTML = items
      .map(
        (item, idx) => `
        <article class="case-card reveal${animate && !prefersReducedMotion ? " is-entering" : " is-visible"}" style="--stagger:${Math.min(idx, 5)};">
          <div class="case-media">
            ${mediaMarkup(item, false)}
            <span class="case-platform-badge">${escapeHtml(item.platform)}</span>
          </div>
          <div class="case-body">
            <span class="case-client-type">${escapeHtml(item.clientType)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p class="case-desc">${escapeHtml(item.description)}</p>
            <div class="case-meta-list">
              <div class="case-meta-row">
                <span>Campaign Objective</span>
                <strong>${escapeHtml(item.objective)}</strong>
              </div>
              <div class="case-meta-row">
                <span>${escapeHtml(item.performanceLabel || "Actual Performance")}</span>
                <strong>${escapeHtml(item.performanceValue)}</strong>
              </div>
            </div>
            <button type="button" class="case-open-btn" data-case-id="${escapeHtml(item.id)}">
              View Campaign Details
            </button>
          </div>
        </article>`
      )
      .join("");

    portfolioGrid.querySelectorAll(".case-open-btn").forEach((btn) => {
      btn.addEventListener("click", () => openCaseModal(btn.dataset.caseId, btn));
    });
  }

  let modalCloseTimer = null;

  function openCaseModal(id, triggerEl) {
    if (!modal || !modalContent || !Array.isArray(data.caseStudies)) return;
    const item = data.caseStudies.find((c) => c.id === id);
    if (!item) return;
    lastFocusedEl = triggerEl || document.activeElement;
    if (modalCloseTimer) {
      window.clearTimeout(modalCloseTimer);
      modalCloseTimer = null;
    }

    const deliverablesHtml = (item.deliverables || [])
      .map((d) => `<li>${escapeHtml(d)}</li>`)
      .join("");

    const preselect = item.platform.includes("Google")
      ? "Google Ads Management"
      : "Meta Ads Management";

    modalContent.innerHTML = `
      <span class="mono-label">${escapeHtml(item.platform)} · ${escapeHtml(item.clientType)}</span>
      <h2 id="modal-title" class="modal-title">${escapeHtml(item.title)}</h2>
      <div class="modal-screenshot">${mediaMarkup(item, true)}</div>
      <p class="modal-desc">${escapeHtml(item.description)}</p>
      <div class="modal-details-grid">
        <div class="modal-box">
          <span>Campaign Objective</span>
          <p>${escapeHtml(item.objective)}</p>
        </div>
        <div class="modal-box">
          <span>Target Audience</span>
          <p>${escapeHtml(item.audience)}</p>
        </div>
        <div class="modal-box">
          <span>Campaign Strategy</span>
          <p>${escapeHtml(item.strategy)}</p>
        </div>
        <div class="modal-box">
          <span>${escapeHtml(item.performanceLabel || "Actual Campaign Performance")}</span>
          <p>${escapeHtml(item.performanceValue)}</p>
        </div>
      </div>
      <h4 class="modal-section-heading">Included Scope &amp; Deliverables</h4>
      <ul class="modal-deliverables">${deliverablesHtml}</ul>
      <a href="#contact" class="btn btn-primary" id="modal-cta-btn" data-preselect-service="${escapeHtml(preselect)}">
        Discuss a Similar Campaign
      </a>
    `;

    const modalCta = document.getElementById("modal-cta-btn");
    if (modalCta) {
      modalCta.addEventListener("click", () => {
        preselectService(preselect);
        closeCaseModal();
      });
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (prefersReducedMotion) {
      modal.classList.add("is-open");
    } else {
      window.requestAnimationFrame(() => {
        modal.classList.add("is-open");
      });
    }
    if (modalClose) modalClose.focus();
  }

  function closeCaseModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";

    const finalizeClose = () => {
      modal.hidden = true;
      modalCloseTimer = null;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    };

    if (prefersReducedMotion) {
      finalizeClose();
    } else {
      modalCloseTimer = window.setTimeout(finalizeClose, 180);
    }
  }

  if (modalClose) modalClose.addEventListener("click", closeCaseModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCaseModal();
      setDrawerOpen(false);
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active")) return;
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderPortfolio(btn.dataset.filter, true);
    });
  });

  renderPortfolio("all", false);

  /* --------------------------------------------------------------------------
     Work Experience Timeline Renderer
  -------------------------------------------------------------------------- */
  const timelineEl = document.getElementById("experience-timeline");
  if (timelineEl && Array.isArray(data.experience)) {
    timelineEl.innerHTML = data.experience
      .map(
        (exp) => `
        <article class="timeline-item reveal">
          <div class="timeline-top">
            <span class="timeline-badge">${escapeHtml(exp.badge)}</span>
            ${exp.date ? `<span class="timeline-date">${escapeHtml(exp.date)}</span>` : ""}
          </div>
          <h3>${escapeHtml(exp.role)}</h3>
          <div class="timeline-org">${escapeHtml(exp.organization)}</div>
          <p>${escapeHtml(exp.description)}</p>
          <ul class="timeline-highlights">
            ${(exp.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     Client & Project Highlights / Testimonials Renderer
  -------------------------------------------------------------------------- */
  const testimonialsEl = document.getElementById("testimonials-grid");
  if (testimonialsEl && Array.isArray(data.testimonials)) {
    testimonialsEl.innerHTML = data.testimonials
      .map((t) => {
        const isQuote = Boolean(t.isQuote);
        const bodyText = isQuote
          ? `&ldquo;${escapeHtml(t.quote)}&rdquo;`
          : escapeHtml(t.quote);
        return `
        <article class="testimonial-card reveal">
          <span class="t-status">${escapeHtml(t.status || "Project Highlight")}</span>
          <p class="t-quote${isQuote ? " is-quote" : ""}">${bodyText}</p>
          <div class="t-author">
            <div>
              <strong>${escapeHtml(t.name)}</strong>
              <span>${escapeHtml(t.role)}</span>
            </div>
            <span class="t-service">${escapeHtml(t.service)}</span>
          </div>
        </article>`;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     Smart Service Pre-Selection
  -------------------------------------------------------------------------- */
  function preselectService(serviceValue) {
    const select = document.getElementById("service");
    if (!select || !serviceValue) return;
    const exists = Array.from(select.options).some((opt) => opt.value === serviceValue);
    if (exists) {
      select.value = serviceValue;
      select.dispatchEvent(new Event("change"));
    }
  }

  document.querySelectorAll("[data-preselect-service]").forEach((el) => {
    el.addEventListener("click", () => {
      preselectService(el.getAttribute("data-preselect-service"));
    });
  });

  /* --------------------------------------------------------------------------
     Scroll Reveal Observer (Progressive Enhancement, Subtle Stagger)
  -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window && revealEls.length) {
    // Assign lightweight sibling stagger capped so grids settle briskly
    const staggerContainers = document.querySelectorAll(
      ".services-grid, .google-services-stack, .trust-grid, .timeline, .skills-grid, .testimonials-grid, .portfolio-grid"
    );
    staggerContainers.forEach((container) => {
      const items = container.querySelectorAll(":scope > .reveal");
      items.forEach((item, index) => {
        item.style.setProperty("--stagger", String(Math.min(index, 5)));
      });
    });

    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------------------------
     Contact Form Validation + PHP Endpoint + Direct Fallback Actions
  -------------------------------------------------------------------------- */
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("submit-btn");

  function setFieldError(fieldName, message) {
    const input = document.getElementById(fieldName);
    const errEl = document.getElementById(`error-${fieldName}`);
    const group = input ? input.closest(".form-group") : null;
    if (errEl) errEl.textContent = message || "";
    if (group) group.classList.toggle("has-error", Boolean(message));
  }

  function showFeedback(type, html) {
    if (!feedback) return;
    feedback.hidden = false;
    feedback.className = `form-feedback is-${type}`;
    feedback.innerHTML = html;
  }

  if (form) {
    ["name", "email", "service", "message"].forEach((field) => {
      const el = document.getElementById(field);
      if (el) {
        el.addEventListener("input", () => setFieldError(field, ""));
        el.addEventListener("change", () => setFieldError(field, ""));
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Honeypot check
      const hp = document.getElementById("website");
      if (hp && hp.value.trim() !== "") return;

      const payload = {
        name: (document.getElementById("name").value || "").trim(),
        email: (document.getElementById("email").value || "").trim(),
        business: (document.getElementById("business").value || "").trim(),
        service: (document.getElementById("service").value || "").trim(),
        budget: (document.getElementById("budget").value || "").trim(),
        message: (document.getElementById("message").value || "").trim()
      };

      let valid = true;
      if (!payload.name || payload.name.length < 2) {
        setFieldError("name", "Please enter your name.");
        valid = false;
      }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(payload.email)) {
        setFieldError("email", "Please enter a valid email address.");
        valid = false;
      }
      if (!payload.service) {
        setFieldError("service", "Please select the service you need.");
        valid = false;
      }
      if (!payload.message || payload.message.length < 10) {
        setFieldError("message", "Please share a brief note about your project (10+ characters).");
        valid = false;
      }

      if (!valid) {
        showFeedback("error", "Please fix the highlighted fields before submitting.");
        return;
      }

      // Prepare pre-filled email / WhatsApp fallback links
      const summaryText = [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        payload.business ? `Business: ${payload.business}` : null,
        `Service: ${payload.service}`,
        `Budget: ${payload.budget}`,
        `Details: ${payload.message}`
      ]
        .filter(Boolean)
        .join("\n");

      const c = data.contact || {};
      const mailtoLink = `mailto:${encodeURIComponent(c.email || "dattaananya601@gmail.com")}?subject=${encodeURIComponent(
        `Ads Inquiry: ${payload.service} — ${payload.name}`
      )}&body=${encodeURIComponent(summaryText)}`;

      const waDigits = String(c.whatsappNumber || "").replace(/\D/g, "");
      const waLink = waDigits
        ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
            `Hi Ananya, I submitted an inquiry on your portfolio:\n\n${summaryText}`
          )}`
        : "";

      const fallbackButtons = `
        <div class="feedback-actions">
          <a href="${mailtoLink}">Send via Email App ↗</a>
          ${waLink ? `<a href="${waLink}" target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a>` : ""}
        </div>
      `;

      // UI loading state
      const btnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = "Sending...";

      try {
        const endpoint = (c.endpoint || "contact.php");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        const contentType = res.headers.get("content-type") || "";
        if (!res.ok || !contentType.includes("application/json")) {
          throw new Error("PHP endpoint unavailable in static preview");
        }

        const result = await res.json();
        if (result && result.success) {
          showFeedback(
            "success",
            `<strong>Thank you, ${escapeHtml(payload.name)}!</strong> Your inquiry has been sent. I'll review your details and reply as soon as possible.`
          );
          form.reset();
        } else {
          showFeedback(
            "error",
            `${escapeHtml((result && result.message) || "Unable to send directly right now.")} ${fallbackButtons}`
          );
        }
      } catch (_err) {
        // Honest fallback for static hosting / local preview without PHP
        showFeedback(
          "info",
          `<strong>Your inquiry details are ready to send!</strong> Direct server email is only active when hosted on a PHP/WordPress server. Choose how you'd like to send your message now:${fallbackButtons}`
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = "Send Inquiry";
      }
    });
  }

  initContactLinks();
})();
