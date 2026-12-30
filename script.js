
document.addEventListener("DOMContentLoaded", () => {

  const telefone = "556281781050";

  // ABERTURA CINEMATOGRÁFICA
  const intro = document.getElementById("cinematicIntro");
  const skipIntro = document.getElementById("introSkip");

  function finalizarIntro() {
    if (!intro || intro.classList.contains("finished")) return;

    intro.classList.add("finished");
    document.body.classList.remove("intro-active");
  }

  const prefereMovimentoReduzido =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefereMovimentoReduzido) {
    finalizarIntro();
  } else {
    setTimeout(finalizarIntro, 4400);
  }

  if (skipIntro) {
    skipIntro.addEventListener("click", finalizarIntro);
  }

  // MENU MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const aberto = navLinks.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(aberto));
      menuToggle.textContent = aberto ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // ANO AUTOMÁTICO
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // FILTROS DA GALERIA
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filtro = button.dataset.filter;

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      galleryItems.forEach(item => {
        const categoria = item.dataset.category;

        if (filtro === "todos" || categoria === filtro) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  function fecharLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");

      if (!img || !lightbox || !lightboxImage) return;

      lightboxImage.src = img.currentSrc || img.src;
      lightboxImage.alt = img.alt || "Fotografia ampliada";

      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", fecharLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        fecharLightbox();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      fecharLightbox();
    }
  });

  // SELEÇÃO AUTOMÁTICA DO SERVIÇO
  const quoteButtons = document.querySelectorAll(".quote-btn");
  const serviceSelect = document.getElementById("servico");
  const quoteSection = document.getElementById("orcamento");

  quoteButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();

      const servico = button.dataset.service;

      if (serviceSelect) {
        const opcao = Array.from(serviceSelect.options).find(
          option => option.value === servico ||
          option.textContent.trim() === servico
        );

        if (opcao) {
          serviceSelect.value = opcao.value;
        }
      }

      if (quoteSection) {
        quoteSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

      if (serviceSelect) {
        setTimeout(() => {
          serviceSelect.focus({ preventScroll: true });
        }, 500);
      }
    });
  });

  // FORMULÁRIO DE ORÇAMENTO
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");

  if (quoteForm) {
    quoteForm.addEventListener("submit", event => {
      event.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const telefoneCliente =
        document.getElementById("telefoneCliente").value.trim();
      const servico = document.getElementById("servico").value;
      const dataEvento = document.getElementById("dataEvento").value;
      const localEvento =
        document.getElementById("localEvento").value.trim();
      const tipoCobertura =
        document.getElementById("tipoCobertura").value;
      const detalhes =
        document.getElementById("detalhes").value.trim();

      if (!nome || !servico) {
        alert("Por favor, preencha seu nome e selecione o serviço desejado.");
        return;
      }

      let dataFormatada = "Ainda não definida";

      if (dataEvento) {
        const partes = dataEvento.split("-");
        dataFormatada =
          `${partes[2]}/${partes[1]}/${partes[0]}`;
      }

      const mensagem =
`✨ *SOLICITAÇÃO DE ORÇAMENTO*
━━━━━━━━━━━━━━━━━━━━

Olá, equipe da *ARAÚJO FILMMS*! Tudo bem?

Gostaria de solicitar um orçamento e conhecer melhor os serviços de vocês.

👤 *DADOS DO CLIENTE*
• Nome: ${nome}
• Telefone: ${telefoneCliente || "Não informado"}

📸 *SERVIÇO DE INTERESSE*
• Pacote: ${servico}
• Data do evento: ${dataFormatada}
• Local: ${localEvento || "A combinar"}
• Cobertura: ${tipoCobertura}

📝 *DETALHES DO PROJETO*
${detalhes || "Gostaria de conversar sobre os detalhes do serviço."}

━━━━━━━━━━━━━━━━━━━━

Gostaria de receber mais informações sobre disponibilidade, condições de pagamento e o que está incluso no pacote.

Agradeço desde já pela atenção!

*ARAÚJO FILMMS — Transformando momentos em memórias.*`;

      const url =
        `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

      const novaAba = window.open(url, "_blank");

      if (!novaAba) {
        window.location.href = url;
      }

      if (formStatus) {
        formStatus.style.display = "block";
        formStatus.textContent =
          "Sua mensagem foi preparada. Confira os dados e envie pelo WhatsApp.";
      }
    });
  }

  // ANIMAÇÕES AO ROLAR A PÁGINA
  const elementosReveal = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    elementosReveal.forEach(elemento => {
      observer.observe(elemento);
    });
  } else {
    elementosReveal.forEach(elemento => {
      elemento.classList.add("visible");
    });
  }

});
