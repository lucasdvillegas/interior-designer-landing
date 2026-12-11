/* ==========================================================================
   Lía Ferrer · Interiorismo — interacciones
   ========================================================================== */
(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------------
     Año del footer
     ------------------------------------------------------------------------ */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     Header con fondo al hacer scroll + botón «volver arriba»
     ------------------------------------------------------------------------ */
  const header = $("#site-header");
  const toTop = $("#to-top");

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 16);
    toTop?.classList.toggle("is-visible", y > 700);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  /* ------------------------------------------------------------------------
     Menú móvil
     ------------------------------------------------------------------------ */
  const menuBtn = $("#menu-btn");
  const mobileMenu = $("#mobile-menu");
  const iconOpen = $("#icon-open");
  const iconClose = $("#icon-close");
  let menuOpen = false;

  const syncBodyLock = () => {
    const modalOpen = modal?.classList.contains("is-open") ?? false;
    document.body.classList.toggle("overflow-hidden", menuOpen || modalOpen);
  };

  const setMenu = (open) => {
    menuOpen = open;
    mobileMenu?.classList.toggle("hidden", !open);
    menuBtn?.setAttribute("aria-expanded", String(open));
    iconOpen?.classList.toggle("hidden", open);
    iconClose?.classList.toggle("hidden", !open);
    syncBodyLock();
    if (open) {
      // Enfocar el primer enlace para navegación por teclado
      requestAnimationFrame(() => {
        const firstLink = mobileMenu?.querySelector("a");
        firstLink?.focus({ preventScroll: true });
      });
    }
  };

  menuBtn?.addEventListener("click", () => setMenu(!menuOpen));

  $$("a", mobileMenu).forEach((link) =>
    link.addEventListener("click", () => setMenu(false))
  );

  // El logo y el CTA del header también cierran el menú móvil
  $$("a", header).forEach((link) =>
    link.addEventListener("click", () => {
      if (menuOpen) setMenu(false);
    })
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && menuOpen) setMenu(false);
  });

  /* ------------------------------------------------------------------------
     Aparición suave de secciones
     ------------------------------------------------------------------------ */
  const revealEls = $$(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Proyectos: datos para el modal
     ------------------------------------------------------------------------ */
  const projects = {
    almagro: {
      title: "Casa Almagro",
      category: "Salón",
      meta: "Madrid · 2025 · 120 m²",
      image: "assets/img/project-salon.jpg",
      alt: "Salón de Casa Almagro con sofá crema, alfombra terracota y decoración de ratán",
      description:
        "Un salón pensado para los ratos largos: sofás bajos, textiles naturales y una paleta de arena y terracota que abraza. Reorganizamos la planta para ganar luz natural y creamos una zona de lectura junto a la ventana.",
    },
    malasana: {
      title: "Ático Malasaña",
      category: "Cocina",
      meta: "Madrid · 2024 · 95 m²",
      image: "assets/img/project-cocina.jpg",
      alt: "Cocina con isla central de madera, taburetes y lámparas colgantes",
      description:
        "La cocina pasó de ser un espacio de paso a ser el corazón de la casa. Madera de roble, piedra clara y una isla generosa para cocinar, trabajar y compartir. Todo a medida, sin renunciar a la funcionalidad.",
    },
    alella: {
      title: "Villa Alella",
      category: "Dormitorio",
      meta: "Barcelona · 2024 · 140 m²",
      image: "assets/img/project-dormitorio.jpg",
      alt: "Dormitorio cálido con dosel de madera, cojines terracota y banco",
      description:
        "Buscábamos calma. Trabajamos con lino lavado, madera de roble y una paleta de óxido, arena y blanco roto para que el dormitorio sea un refugio real al final del día. Cada textura se eligió por cómo se siente, no solo por cómo se ve.",
    },
    serena: {
      title: "Casa Serena",
      category: "Baño",
      meta: "Ibiza · 2023 · 85 m²",
      image: "assets/img/project-bano.jpg",
      alt: "Baño de Casa Serena con mueble de roble claro, lavabo de piedra negra y pared verde salvia",
      description:
        "Un baño de inspiración mediterránea con roble claro, piedra negra y una pared en verde salvia. Menos ruido visual y más ritual: un espacio sereno para empezar y terminar el día, con materiales que envejecen bien.",
    },
    olivo: {
      title: "Casa Olivo",
      category: "Dormitorio",
      meta: "Valencia · 2025 · 110 m²",
      image: "assets/img/project-olivo.jpg",
      alt: "Dormitorio de Casa Olivo con biombo de ratán, ropa de cama terracota y cestas de mimbre",
      description:
        "Un dormitorio luminoso para una familia joven. Tonos oat, rattan y una pared de galería con piezas de autor que irán creciendo con ellos. Un espacio amable, sencillo y lleno de luz.",
    },
    lume: {
      title: "Casa Lume",
      category: "Reforma integral",
      meta: "Sierra de Madrid · 2025 · 180 m²",
      image: "assets/img/featured.jpg",
      alt: "Salón de Casa Lume con lámparas de ratán, sofá gris y cojines terracota",
      description:
        "Una reforma integral en la sierra de Madrid. Recuperamos la luz natural, mezclamos piezas vintage con mobiliario a medida y vestimos cada rincón con textiles de otoño. El resultado es una casa que invita a quedarse.",
    },
  };

  const modal = $("#project-modal");
  const modalPanel = $(".modal-panel", modal);
  const modalImg = $("#modal-img");
  const modalCategory = $("#modal-category");
  const modalTitle = $("#modal-title");
  const modalMeta = $("#modal-meta");
  const modalDesc = $("#modal-desc");
  const modalClose = $("#modal-close");
  let lastFocusedElement = null;

  const openProject = (key) => {
    const project = projects[key];
    if (!project || !modal) return;

    lastFocusedElement = document.activeElement;
    if (modalImg) {
      modalImg.src = project.image;
      modalImg.alt = project.alt;
    }
    if (modalCategory) modalCategory.textContent = project.category;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalMeta) modalMeta.textContent = project.meta;
    if (modalDesc) modalDesc.textContent = project.description;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.body.classList.add("overflow-hidden");
    modalClose?.focus();
  };

  const closeProject = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.body.classList.remove("overflow-hidden");
    lastFocusedElement?.focus();
  };

  $$("[data-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => openProject(trigger.dataset.project));
  });

  $$("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProject);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeProject();
      if (menuOpen) setMenu(false);
    }
  });

  // Mantener el foco dentro del modal mientras está abierto
  modal?.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || !modal.classList.contains("is-open")) return;
    const focusable = $$(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modalPanel
    ).filter((el) => el.offsetParent !== null);

    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ------------------------------------------------------------------------
     Filtros de proyectos
     ------------------------------------------------------------------------ */
  const filterButtons = $$(".filter-btn");
  const projectItems = $$(".project-item");
  const projectCta = $("#project-cta");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      projectItems.forEach((item) => {
        const matches =
          filter === "todos" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !matches);
      });

      projectCta?.classList.toggle("hidden", filter !== "todos");
    });
  });

  /* ------------------------------------------------------------------------
     Carrusel de testimonios
     ------------------------------------------------------------------------ */
  const testimonialSection = $("#testimonials");
  const track = $("#testimonial-track");
  const slides = $$(".testimonial-slide");
  const dotsWrap = $("#testimonial-dots");
  const prevBtn = $("#testimonial-prev");
  const nextBtn = $("#testimonial-next");
  let currentSlide = 0;
  let autoplayTimer = null;
  let dots = [];

  if (track && slides.length) {
    if (dotsWrap) {
      dots = slides.map((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "testimonial-dot";
        dot.setAttribute("aria-label", `Ir al testimonio ${index + 1}`);
        dot.addEventListener("click", () => {
          goToSlide(index);
          restartAutoplay();
        });
        dotsWrap.appendChild(dot);
        return dot;
      });
    }

    const goToSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === currentSlide);
        dot.setAttribute("aria-current", i === currentSlide ? "true" : "false");
      });
      slides.forEach((slide, i) => {
        slide.setAttribute("aria-hidden", String(i !== currentSlide));
      });
    };

    const startAutoplay = () => {
      if (prefersReducedMotion) return;
      autoplayTimer = window.setInterval(
        () => goToSlide(currentSlide + 1),
        7000
      );
    };

    const stopAutoplay = () => {
      if (autoplayTimer) window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    };

    const restartAutoplay = () => {
      stopAutoplay();
      startAutoplay();
    };

    prevBtn?.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      restartAutoplay();
    });

    nextBtn?.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      restartAutoplay();
    });

    testimonialSection?.addEventListener("mouseenter", stopAutoplay);
    testimonialSection?.addEventListener("mouseleave", startAutoplay);
    testimonialSection?.addEventListener("focusin", stopAutoplay);
    testimonialSection?.addEventListener("focusout", startAutoplay);

    goToSlide(0);
    startAutoplay();
  }

  /* ------------------------------------------------------------------------
     Formulario de contacto (validación + mensaje de confirmación)
     ------------------------------------------------------------------------ */
  const form = $("#contact-form");
  const successBox = $("#form-success");
  const successName = $("#success-name");
  const resetButton = $("#form-reset");

  const setError = (input, errorEl, message) => {
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  };

  if (form) {
    const nameInput = $("#name");
    const emailInput = $("#email");
    const messageInput = $("#message");
    const nameError = $("#name-error");
    const emailError = $("#email-error");
    const messageError = $("#message-error");

    // Limpiar el error en cuanto la persona empieza a corregir
    [
      [nameInput, nameError],
      [emailInput, emailError],
      [messageInput, messageError],
    ].forEach(([input, error]) => {
      input?.addEventListener("input", () => setError(input, error, ""));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      const nameValue = nameInput?.value.trim() ?? "";
      if (nameValue.length < 2) {
        setError(nameInput, nameError, "Escribe tu nombre, por favor.");
        firstInvalid = firstInvalid ?? nameInput;
      } else {
        setError(nameInput, nameError, "");
      }

      const emailValue = emailInput?.value.trim() ?? "";
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue);
      if (!emailValid) {
        setError(
          emailInput,
          emailError,
          "Necesito un email válido para responderte."
        );
        firstInvalid = firstInvalid ?? emailInput;
      } else {
        setError(emailInput, emailError, "");
      }

      const messageValue = messageInput?.value.trim() ?? "";
      if (messageValue.length < 10) {
        setError(
          messageInput,
          messageError,
          "Cuéntame un poco más (mínimo 10 caracteres)."
        );
        firstInvalid = firstInvalid ?? messageInput;
      } else {
        setError(messageInput, messageError, "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Demo sin backend: mostramos una confirmación en la propia página.
      if (successName) successName.textContent = nameValue.split(" ")[0];
      form.classList.add("hidden");
      successBox?.classList.remove("hidden");
      successBox?.focus();
    });

    resetButton?.addEventListener("click", () => {
      form.reset();
      [nameInput, emailInput, messageInput].forEach((input) =>
        input?.removeAttribute("aria-invalid")
      );
      [nameError, emailError, messageError].forEach((error) => {
        if (!error) return;
        error.textContent = "";
        error.classList.add("hidden");
      });
      successBox?.classList.add("hidden");
      form.classList.remove("hidden");
      nameInput?.focus();
    });
  }
})();
