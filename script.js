(() => {
  const WHATSAPP_NUMBER = "5567998193401";

  // 1. Ano atual no rodapé
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Menu mobile
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    mobileNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  // 3. Filtro da galeria + Lightbox
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      galleryCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let activeIndex = 0;

  function getVisibleCards() {
    return galleryCards.filter((card) => !card.hidden);
  }

  function renderLightbox(index) {
    const visible = getVisibleCards();
    if (!visible.length || !lightboxImg || !lightboxCaption) return;
    activeIndex = (index + visible.length) % visible.length;
    const card = visible[activeIndex];
    const thumb = card.querySelector("img");
    lightboxImg.src = card.dataset.src || "";
    lightboxImg.alt = thumb ? thumb.alt : "";
    lightboxCaption.textContent = card.dataset.caption || "";
  }

  function openLightbox(card) {
    if (!lightbox) return;
    const visible = getVisibleCards();
    const index = visible.indexOf(card);
    renderLightbox(index >= 0 ? index : 0);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => renderLightbox(activeIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => renderLightbox(activeIndex + 1));
  }
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      setMobileMenu(false);
    }
    if (lightbox && !lightbox.hidden) {
      if (event.key === "ArrowLeft") renderLightbox(activeIndex - 1);
      if (event.key === "ArrowRight") renderLightbox(activeIndex + 1);
    }
  });

  // 4. Seletor interativo de objetivos
  const GOALS = {
    saude: {
      kicker: "Iniciantes & Retomada",
      title: "Acolhimento e segurança desde o primeiro dia",
      desc: "Nunca gostou de academia tradicional ou está voltando depois de um tempo parado? Na ATP você começa no seu ritmo, com acompanhamento próximo em cada aparelho e zero julgamento.",
      bullets: [
        "Adaptação gradual de força e condicionamento",
        "Professor acompanhando técnica e postura em tempo real",
        "Ambiente organizado e com horário reservado"
      ],
      image: "./img/treino-acompanhamento.jpg",
      imageAlt: "Acompanhamento personalizado na ATP Academia",
      ctaText: "Quero começar com acompanhamento",
      waMsg: "Olá! Quero conhecer a ATP Dourados com foco em Saúde e Começar do Zero."
    },
    forca: {
      kicker: "Performance & Estética",
      title: "Hipertrofia e força com técnica de verdade",
      desc: "Progressão de carga planejada e intervenção técnica na hora certa para recrutar melhor a musculatura, evitar compensações e acelerar resultados consistentes.",
      bullets: [
        "Treino de musculação ajustado à sua individualidade",
        "Correção biomecânica durante a execução das séries",
        "Equilíbrio entre estímulo de força e mobilidade articular"
      ],
      image: "./img/treino-intervencao.jpg",
      imageAlt: "Professor corrigindo execução com halteres na ATP",
      ctaText: "Quero evoluir minha força na ATP",
      waMsg: "Olá! Quero agendar uma visita na ATP Dourados com foco em Força e Hipertrofia."
    },
    longevidade: {
      kicker: "Qualidade de Vida",
      title: "Mais autonomia, postura e movimento sem dores",
      desc: "Combinamos fortalecimento muscular, estabilidade e alongamento orientado para proteger joelhos, coluna e ombros, garantindo independência e disposição em qualquer idade.",
      bullets: [
        "Respeito às limitações articulares e recomendações médicas",
        "Fortalecimento funcional aplicado à rotina diária",
        "Ritmo seguro e atenção contínua do professor"
      ],
      image: "./img/treino-orientado.jpg",
      imageAlt: "Professor auxiliando aluna em treino orientado na ATP",
      ctaText: "Quero treinar com segurança",
      waMsg: "Olá! Tenho interesse na ATP Dourados para Longevidade e treino sem dores."
    },
    energia: {
      kicker: "Condicionamento & Vitalidade",
      title: "Treinos dinâmicos que unem musculação e funcional",
      desc: "Queime calorias com eficiência combinando exercícios de força e circuitos funcionais no gramado sintético, mantendo a motivação alta com alguém esperando por você.",
      bullets: [
        "Alternância entre musculação e funcional no mesmo método",
        "Estímulo cardiovascular sem treinos repetitivos",
        "Acompanhamento próximo para manter a frequência"
      ],
      image: "./img/treino-funcional.jpg",
      imageAlt: "Treino funcional no gramado sintético da ATP Dourados",
      ctaText: "Quero agendar minha visita",
      waMsg: "Olá! Quero conhecer a ATP Dourados para Emagrecimento e mais Energia."
    }
  };

  const goalTabs = Array.from(document.querySelectorAll(".goal-tab"));
  const goalKicker = document.getElementById("goalKicker");
  const goalTitle = document.getElementById("goalTitle");
  const goalDesc = document.getElementById("goalDesc");
  const goalBullets = document.getElementById("goalBullets");
  const goalCta = document.getElementById("goalCta");
  const goalImage = document.getElementById("goalImage");

  goalTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.goal;
      const data = GOALS[key];
      if (!data) return;

      goalTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      if (goalKicker) goalKicker.textContent = data.kicker;
      if (goalTitle) goalTitle.textContent = data.title;
      if (goalDesc) goalDesc.textContent = data.desc;
      if (goalImage) {
        goalImage.src = data.image;
        goalImage.alt = data.imageAlt;
      }
      if (goalBullets) {
        goalBullets.innerHTML = "";
        data.bullets.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          goalBullets.appendChild(li);
        });
      }
      if (goalCta) {
        goalCta.textContent = data.ctaText;
        goalCta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.waMsg)}`;
      }
    });
  });

  // 5. Formulário de Agendamento via WhatsApp
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("leadName");
      const goalInput = document.getElementById("leadGoal");
      const shiftInput = document.getElementById("leadShift");

      const name = nameInput ? nameInput.value.trim() : "";
      const goal = goalInput ? goalInput.value : "Saúde e bem-estar geral";
      const shift = shiftInput ? shiftInput.value : "A combinar";

      if (!name) {
        if (nameInput) nameInput.focus();
        return;
      }

      const message = [
        `Olá, equipe da ATP Dourados!`,
        `Meu nome é ${name} e gostaria de agendar uma visita para conhecer a Academia Three Pillars.`,
        `• Objetivo: ${goal}`,
        `• Melhor turno: ${shift}`
      ].join("\n");

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // 6. Acordeão FAQ
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");

      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-question");
        const otherAns = other.querySelector(".faq-answer");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherAns) otherAns.hidden = true;
      });

      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
})();
