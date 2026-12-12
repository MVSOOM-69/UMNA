
/* =========================================================
   UMNA — OFFICIAL WEBSITE
   INTERACTIONS & ANIMATIONS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  /* =======================================================
     1. LOADING SCREEN
  ======================================================= */

  const loader = $(".site-loader");
  const loaderCounter = $(".loader-counter");
  const loaderLine = $(".loader-line span");

  if (loader) {
    let progress = 0;

    const loadingInterval = setInterval(() => {
      progress = Math.min(progress + Math.floor(Math.random() * 9) + 4, 90);

      if (loaderCounter) {
        loaderCounter.textContent = `${progress}%`;
      }

      if (loaderLine) {
        loaderLine.style.width = `${progress}%`;
      }
    }, 100);

    const finishLoading = () => {
      clearInterval(loadingInterval);
      progress = 100;

      if (loaderCounter) loaderCounter.textContent = "100%";
      if (loaderLine) loaderLine.style.width = "100%";

      setTimeout(() => {
        loader.classList.add("loaded");
        document.body.classList.add("site-loaded");

        setTimeout(() => {
          loader.remove();
        }, 1000);
      }, 250);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    // Safety fallback in case an external resource takes too long.
    setTimeout(finishLoading, 5000);
  }

  /* =======================================================
     2. NAVIGATION MENU
  ======================================================= */

  const menuToggle =
    $("#menuToggle") || $(".menu-toggle");

  const navigation =
    $(".navigation-overlay") ||
    $("#navLinks") ||
    $(".main-navigation") ||
    $(".nav-links");

  const globe =
    $(".globe-icon") ||
    $("#globe-container");

  let menuOpen = false;

  const openMenu = () => {
    if (!navigation || !menuToggle) return;

    menuOpen = true;

    navigation.classList.add("open", "is-open");
    menuToggle.classList.add("is-open");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    // Rotate the globe whenever the menu opens.
    if (globe) {
      globe.classList.remove("globe-rotate");
      void globe.offsetWidth;
      globe.classList.add("globe-rotate");
    }
  };

  const closeMenu = () => {
    if (!navigation || !menuToggle) return;

    menuOpen = false;

    navigation.classList.remove("open", "is-open");
    menuToggle.classList.remove("is-open");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  };

  const toggleMenu = () => {
    menuOpen ? closeMenu() : openMenu();
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMenu);
    menuToggle.setAttribute("aria-expanded", "false");
  }

  // Close after choosing a navigation link.
  $$(".navigation-overlay a, #navLinks a, .main-navigation a, .nav-links a")
    .forEach(link => {
      link.addEventListener("click", closeMenu);
    });

  // Close when clicking outside the menu.
  document.addEventListener("click", event => {
    if (!menuOpen || !navigation || !menuToggle) return;

    if (
      !navigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Escape key closes the menu.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
    }
  });

  /* =======================================================
     3. HEADER SCROLL EFFECT
  ======================================================= */

  const header =
    $(".site-header") ||
    $("#navbar") ||
    $(".navbar");

  const scrollProgress = $("#scrollProgress");

  const updateScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 40);
    }

    if (scrollProgress) {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollable > 0 ? (scrollY / scrollable) * 100 : 0;

      scrollProgress.style.width = `${percentage}%`;
    }
  };

  window.addEventListener("scroll", updateScroll, {
    passive: true
  });

  updateScroll();

  /* =======================================================
     4. SCROLL REVEAL ANIMATIONS
  ======================================================= */

  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  /* =======================================================
     5. METHOD CONNECTOR ANIMATION
  ======================================================= */

  const connectors = $$(".method-connector");

  if ("IntersectionObserver" in window) {
    const connectorObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            connectorObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    connectors.forEach(connector => {
      connectorObserver.observe(connector);
    });
  }

  /* =======================================================
     6. LANGUAGE SWITCHING
  ======================================================= */

  const languageControl =
    $("#language") ||
    $(".language-button") ||
    $(".language-select");

  const languageElements = $$("[data-i18n]");
  const supportedLanguages = ["en", "tr", "ar"];

  const applyLanguage = language => {
    if (!supportedLanguages.includes(language)) return;

    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";

    // Use translations stored directly on each HTML element.
    languageElements.forEach(element => {
      const translatedText = element.getAttribute(
        `data-${language}`
      );

      if (translatedText !== null) {
        element.textContent = translatedText;
      }
    });

    // Translate placeholders where available.
    $$("[data-placeholder-en], [data-placeholder-tr], [data-placeholder-ar]")
      .forEach(element => {
        const placeholder = element.getAttribute(
          `data-placeholder-${language}`
        );

        if (placeholder !== null) {
          element.setAttribute("placeholder", placeholder);
        }
      });

    // Update the language control without changing its options.
    if (languageControl && languageControl.tagName === "SELECT") {
      languageControl.value = language;
    } else if (languageControl) {
      languageControl.textContent = language.toUpperCase();
    }

    // Update language buttons.
    $$("[data-language]").forEach(button => {
      const active = button.dataset.language === language;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  if (languageControl) {
    languageControl.addEventListener("change", event => {
      applyLanguage(event.target.value.toLowerCase());
    });

    languageControl.addEventListener("click", () => {
      if (languageControl.tagName !== "SELECT") {
        const current =
          document.documentElement.lang || "en";

        const next = {
          en: "tr",
          tr: "ar",
          ar: "en"
        };

        applyLanguage(next[current] || "en");
      }
    });
  }

  $$("[data-language]").forEach(button => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.language);
    });
  });

  /* =======================================================
     7. BACK TO TOP
  ======================================================= */

  const backToTop =
    $("#backToTop") ||
    $(".back-to-top");

  if (backToTop) {
    backToTop.addEventListener("click", event => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  /* =======================================================
     8. NEWSLETTER FORM
  ======================================================= */

  const newsletterForm = $(".newsletter-form");
  const newsletterMessage = $(".newsletter-message");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", event => {
      event.preventDefault();

      if (newsletterMessage) {
        newsletterMessage.textContent =
          "Newsletter registration is not connected yet.";
        newsletterMessage.classList.add("visible");
      }
    });
  }

  /* =======================================================
     9. CONTACT FORM
  ======================================================= */

  const contactForm = $(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      // Do not pretend a message was delivered.
      if (!contactForm.action || contactForm.action === window.location.href) {
        event.preventDefault();

        const message = $(".form-message", contactForm);

        if (message) {
          message.textContent =
            "The contact form is not connected yet. Please use the contact details provided.";
        }
      }
    });
  }

  /* =======================================================
     10. CURRENT YEAR
  ======================================================= */

  const yearElement = $("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* =======================================================
     11. SMOOTH ANCHOR SCROLLING
  ======================================================= */

  $$('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetID = link.getAttribute("href");

      if (!targetID || targetID === "#") return;

      const target = $(targetID);

      if (!target) return;

      event.preventDefault();

      closeMenu();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  /* =======================================================
     12. REDUCED MOTION ACCESSIBILITY
  ======================================================= */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (reducedMotion.matches) {
    document.documentElement.classList.add("reduced-motion");

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

    connectors.forEach(element => {
      element.classList.add("active");
    });
  }

  /* =======================================================
     UMNA INITIALISATION COMPLETE
  ======================================================= */

  document.documentElement.classList.add("js-ready");

});
