const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Fermer le menu" : "Ouvrir le menu"
  );
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const hasIntersectionObserver =
  typeof window.IntersectionObserver === "function";

const revealObserver = hasIntersectionObserver
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
      }
    )
  : {
      observe(element) {
        element.classList.add("visible");
      },
      unobserve() {},
    };

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const sections = [...document.querySelectorAll("main section[id]")];
const navigationLinks = [
  ...document.querySelectorAll(".nav-links a[href^='#']"),
];

const activeObserver = hasIntersectionObserver
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          navigationLinks.forEach((link) => {
            const isActive =
              link.getAttribute("href") === `#${entry.target.id}`;

            link.classList.toggle("active", isActive);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    )
  : {
      observe(section) {
        navigationLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${section.id}`
          );
        });
      },
    };

sections.forEach((section) => {
  activeObserver.observe(section);
});

const progress = document.querySelector(".scroll-progress");
const cursorLight = document.querySelector(".cursor-light");
const board = document.querySelector(".board");
const heroVisual = document.querySelector(".hero-visual");

window.addEventListener(
  "scroll",
  () => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollableHeight
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    progress.style.width = `${percentage}%`;
  },
  {
    passive: true,
  }
);

window.addEventListener(
  "pointermove",
  (event) => {
    cursorLight.style.left = `${event.clientX}px`;
    cursorLight.style.top = `${event.clientY}px`;
  },
  {
    passive: true,
  }
);

const finePointer = window.matchMedia("(pointer:fine)");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if (finePointer.matches && !prefersReducedMotion.matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    board.style.transform =
      `rotateX(${-y * 15}deg) ` +
      `rotateY(${x * 15}deg) ` +
      "translateZ(18px)";
  });

  heroVisual.addEventListener("pointerleave", () => {
    board.style.transform = "rotate(-7deg)";
  });

  const tiltCards = document.querySelectorAll(
    [
      ".story-card",
      ".profile-card",
      ".skill-card",
      ".project-card",
      ".testimonial-card",
      ".contact-card",
    ].join(", ")
  );

  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        "perspective(900px) " +
        `rotateX(${-y * 5}deg) ` +
        `rotateY(${x * 6}deg) ` +
        "translateY(-4px)";
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  const magneticButtons = document.querySelectorAll(
    ".button-primary, .nav-contact"
  );

  magneticButtons.forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      button.style.transform =
        `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);

  toast.textContent = message;
  toast.classList.add("visible");

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 3200);
}

async function copyEmail(email) {
  try {
    await navigator.clipboard.writeText(email);
    showToast("Adresse email copiée");
  } catch (error) {
    const temporaryInput = document.createElement("textarea");

    temporaryInput.value = email;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    const copied = document.execCommand("copy");
    document.body.removeChild(temporaryInput);

    showToast(
      copied
        ? "Adresse email copiée"
        : "Sélectionnez l’adresse pour la copier"
    );
  }
}

const copyEmailButton = document.querySelector(".copy-email");

copyEmailButton.addEventListener("click", () => {
  copyEmail(copyEmailButton.dataset.email);
});

const contactForm = document.querySelector("#contact-form");

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card, index) => {
  card.style.setProperty("--card-index", index + 1);

  card.addEventListener("pointerenter", () => {
    card.classList.add("is-hovered");
  });

  card.addEventListener("pointerleave", () => {
    card.classList.remove("is-hovered");
  });
});

const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  navLinks.classList.remove("open");
  menuButton.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");

  if (toast.classList.contains("visible")) {
    toast.classList.remove("visible");
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 650) {
    navLinks.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("a[target='_blank']").forEach((externalLink) => {
  const currentLabel = externalLink.getAttribute("aria-label");

  if (!currentLabel) {
    externalLink.setAttribute(
      "aria-label",
      `${externalLink.textContent.trim()} — ouvre dans un nouvel onglet`
    );
  }
});

const projectDescriptions = {
  arduino: {
    title: "Projet interactif à base de capteurs",
    description:
      "Ce domaine rassemble la lecture de capteurs, le traitement des informations par une carte Arduino et la commande d'une sortie. Ajoutez ici le capteur réellement utilisé, le schéma, le code et les résultats de votre prototype.",
    platform: "Arduino",
  },
  esp32: {
    title: "Prototype embarqué connecté",
    description:
      "Cette piste de travail explore le fonctionnement d'un microcontrôleur ESP32 et ses capacités de communication. Complétez cette fiche avec le protocole, les composants et les essais effectivement réalisés.",
    platform: "ESP32",
  },
  electronique: {
    title: "Montage et mise au point",
    description:
      "Cette fiche décrit une catégorie de travaux d'électronique générale. Pour présenter un vrai projet, ajoutez le besoin, le schéma du circuit, les composants, les mesures et les améliorations apportées.",
    platform: "Électronique F2",
  },
};

class ProjectGalleryController {
  constructor(root = document) {
    this.root = root;
    this.cards = [...root.querySelectorAll(".project-card")];
    this.filterButtons = [
      ...root.querySelectorAll(".filter-button[data-filter]"),
    ];
    this.countOutput = root.querySelector("#visible-project-count");
    this.emptyMessage = root.querySelector("#project-empty-message");
    this.currentFilter = "all";

    this.validateMarkup();
  }

  validateMarkup() {
    if (this.cards.length === 0) {
      throw new Error("La galerie ne contient aucune carte de projet.");
    }

    if (this.filterButtons.length === 0) {
      throw new Error("Les boutons de filtre de projets sont introuvables.");
    }

    if (!this.countOutput) {
      throw new Error("Le compteur de projets est introuvable.");
    }
  }

  initialize() {
    this.bindFilterButtons();
    this.bindProjectActions();
    this.updateCount(this.cards.length);
  }

  bindFilterButtons() {
    this.filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.setFilter(button.dataset.filter);
      });
    });
  }

  bindProjectActions() {
    this.cards.forEach((card) => {
      const openButton = card.querySelector(".project-open");

      if (!openButton) {
        return;
      }

      openButton.addEventListener("click", () => {
        this.openProject(openButton.dataset.project, openButton);
      });
    });
  }

  setFilter(nextFilter) {
    const knownFilters = new Set([
      "all",
      ...this.cards.map((card) => card.dataset.category),
    ]);

    if (!knownFilters.has(nextFilter)) {
      throw new Error(`Le filtre de projet « ${nextFilter} » est inconnu.`);
    }

    this.currentFilter = nextFilter;
    let visibleCount = 0;

    this.cards.forEach((card) => {
      const shouldShow =
        nextFilter === "all" ||
        card.dataset.category === nextFilter;

      this.setCardVisibility(card, shouldShow);

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    this.updateFilterButtons(nextFilter);
    this.updateCount(visibleCount);
    this.setEmptyMessage(visibleCount === 0);
  }

  setCardVisibility(card, isVisible) {
    card.hidden = !isVisible;
    card.classList.toggle("is-filtered", isVisible);

    if (isVisible) {
      window.setTimeout(() => {
        card.classList.remove("is-filtered");
      }, 320);
    }
  }

  updateFilterButtons(activeFilter) {
    this.filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  updateCount(count) {
    this.countOutput.textContent = String(count);
  }

  setEmptyMessage(isEmpty) {
    if (!this.emptyMessage) {
      return;
    }

    this.emptyMessage.hidden = !isEmpty;
  }

  openProject(projectId, trigger) {
    const dialog = this.root.querySelector("#project-dialog");
    const title = this.root.querySelector("#dialog-title");
    const description = this.root.querySelector("#dialog-description");
    const platform = this.root.querySelector("#dialog-platform");
    const project = projectDescriptions[projectId];

    if (!dialog || !title || !description || !platform || !project) {
      throw new Error(
        `Les détails de la fiche « ${projectId} » sont incomplets.`
      );
    }

    title.textContent = project.title;
    description.textContent = project.description;
    platform.textContent = project.platform;
    dialog.dataset.returnFocus = trigger.className;

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      return;
    }

    dialog.setAttribute("open", "");
    dialog.classList.add("dialog-fallback-open");
    dialog.querySelector(".dialog-close")?.focus();
  }
}

class ProjectDialogController {
  constructor(dialog) {
    this.dialog = dialog;
    this.closeButton = dialog?.querySelector(".dialog-close");
    this.lastFocusedElement = null;
  }

  initialize() {
    if (!this.dialog || !this.closeButton) {
      throw new Error("La fenêtre de détail de projet est incomplète.");
    }

    this.dialog.addEventListener("close", () => {
      this.restoreFocus();
    });

    this.closeButton.addEventListener("click", () => {
      this.close();
    });

    this.dialog.addEventListener("click", (event) => {
      this.closeOnBackdrop(event);
    });

    this.dialog.addEventListener("keydown", (event) => {
      this.handleKeyboard(event);
    });

    document.addEventListener("click", (event) => {
      this.rememberOpener(event);
    });
  }

  rememberOpener(event) {
    const opener = event.target.closest(".project-open");

    if (opener) {
      this.lastFocusedElement = opener;
    }
  }

  close() {
    if (typeof this.dialog.close === "function") {
      this.dialog.close();
      return;
    }

    this.dialog.removeAttribute("open");
    this.dialog.classList.remove("dialog-fallback-open");
    this.restoreFocus();
  }

  closeOnBackdrop(event) {
    if (event.target !== this.dialog) {
      return;
    }

    const rect = this.dialog.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) {
      this.close();
    }
  }

  handleKeyboard(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.close();
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    this.keepFocusInside(event);
  }

  keepFocusInside(event) {
    const focusableElements = [
      ...this.dialog.querySelectorAll(
        "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
      ),
    ];

    if (focusableElements.length === 0) {
      event.preventDefault();
      this.dialog.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  restoreFocus() {
    if (this.lastFocusedElement?.isConnected) {
      this.lastFocusedElement.focus();
      this.lastFocusedElement = null;
    }
  }
}

class ThemeController {
  constructor(button, body = document.body) {
    this.button = button;
    this.body = body;
    this.storageKey = "portfolio-theme";
    this.media = window.matchMedia("(prefers-color-scheme: light)");
    this.theme = "dark";
  }

  initialize() {
    if (!this.button) {
      throw new Error("Le bouton de changement de thème est introuvable.");
    }

    this.restoreTheme();
    this.render();
    this.bindEvents();
  }

  restoreTheme() {
    let savedTheme = null;

    try {
      savedTheme = window.localStorage.getItem(this.storageKey);
    } catch (error) {
      showToast("Le navigateur ne permet pas de mémoriser le thème.");
    }

    if (savedTheme === "light" || savedTheme === "dark") {
      this.theme = savedTheme;
      return;
    }

    this.theme = this.media.matches ? "light" : "dark";
  }

  bindEvents() {
    this.button.addEventListener("click", () => {
      this.toggle();
    });

    this.media.addEventListener("change", (event) => {
      this.handleSystemPreference(event);
    });

    window.addEventListener("storage", (event) => {
      this.handleStorageChange(event);
    });
  }

  toggle() {
    this.theme = this.theme === "dark" ? "light" : "dark";
    this.saveTheme();
    this.render();
  }

  saveTheme() {
    try {
      window.localStorage.setItem(this.storageKey, this.theme);
    } catch (error) {
      showToast("Le thème est actif, mais ne peut pas être mémorisé.");
    }
  }


  render() {
    if (this.theme === "light") {
      this.body.dataset.theme = "light";
    } else {
      delete this.body.dataset.theme;
    }

    const isLight = this.theme === "light";
    const label = isLight ? "Activer le thème sombre" : "Activer le thème clair";
    const labelElement = this.button.querySelector(".theme-label");
    const iconElement = this.button.querySelector(".theme-icon");

    this.button.setAttribute("aria-pressed", String(isLight));
    this.button.setAttribute("aria-label", label);

    if (labelElement) {
      labelElement.textContent = isLight ? "Thème sombre" : "Thème clair";
    }

    if (iconElement) {
      iconElement.textContent = isLight ? "☾" : "☼";
    }
  }

  handleSystemPreference(event) {
    let savedTheme = null;

    try {
      savedTheme = window.localStorage.getItem(this.storageKey);
    } catch (error) {
      return;
    }

    if (savedTheme) {
      return;
    }

    this.theme = event.matches ? "light" : "dark";
    this.render();
  }

  handleStorageChange(event) {
    if (event.key !== this.storageKey) {
      return;
    }

    if (event.newValue !== "light" && event.newValue !== "dark") {
      return;
    }

    this.theme = event.newValue;
    this.render();
  }
}

  class ContactFormController {
    constructor(form) {
      this.form = form;
      this.submitButton = form.querySelector(".form-submit");
      this.status = form.querySelector(".form-status");
      this.messageField = form.elements.namedItem("message");
      this.messageCount = document.querySelector("#message-count");
      this.recipient = "tuowannaachille@gmail.com";
      this.subjectPrefix = "Contact depuis mon portfolio";
    }

    initialize() {
      this.validateMarkup();
      this.bindSubmission();
      this.bindCharacterCounter();
      this.bindLiveValidation();
    }

    validateMarkup() {
      const requiredFields = ["name", "email", "subject", "message"];
      const missingFields = requiredFields.filter(
        (fieldName) => !this.form.elements.namedItem(fieldName)
      );

      if (missingFields.length > 0) {
        throw new Error(
          `Champs absents du formulaire : ${missingFields.join(", ")}.`
        );
      }

      if (!this.submitButton || !this.status || !this.messageCount) {
        throw new Error("Les éléments d'état du formulaire sont manquants.");
      }
    }

    bindSubmission() {
      this.form.addEventListener("submit", (event) => {
        this.handleSubmit(event);
      });
    }

    bindCharacterCounter() {
      this.updateCharacterCount();

      this.messageField.addEventListener("input", () => {
        this.updateCharacterCount();
      });
    }

    updateCharacterCount() {
      const currentLength = this.messageField.value.length;
      const limit = Number(this.messageField.maxLength);
      const counter = this.messageCount.parentElement;

      this.messageCount.textContent = String(currentLength);
      counter.classList.toggle(
        "near-limit",
        currentLength >= Math.floor(limit * 0.8) && currentLength < limit
      );
      counter.classList.toggle(
        "at-limit",
        currentLength >= limit
      );
    }

    bindLiveValidation() {
      [...this.form.querySelectorAll("input, textarea")].forEach((field) => {
        field.addEventListener("input", () => {
          field.removeAttribute("aria-invalid");

          if (this.status.dataset.state === "error") {
            this.setStatus("", "");
          }
        });

        field.addEventListener("invalid", () => {
          field.setAttribute("aria-invalid", "true");
        });
      });
    }

    handleSubmit(event) {
      event.preventDefault();

      if (!this.form.reportValidity()) {
        this.setStatus(
          "Vérifiez les champs signalés, puis réessayez.",
          "error"
        );
        return;
      }

      const message = this.readFormValues();

      if (!this.validateMessage(message)) {
        return;
      }

      this.openEmailComposer(message);
    }

    readFormValues() {
      const data = new FormData(this.form);

      return {
        name: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        subject: String(data.get("subject") ?? "").trim(),
        message: String(data.get("message") ?? "").trim(),
      };
    }

    validateMessage(values) {
      if (!values.name || !values.email || !values.subject || !values.message) {
        this.setStatus("Tous les champs sont obligatoires.", "error");
        return false;
      }

      if (values.message.length < 10) {
        this.setStatus(
          "Ajoutez quelques détails à votre message (10 caractères minimum).",
          "error"
        );
        this.messageField.focus();
        return false;
      }

      return true;
    }

    buildBody(values) {
      return [
        "Bonjour,",
        "",
        values.message,
        "",
        `Nom : ${values.name}`,
        `Adresse de réponse : ${values.email}`,
        "",
        "Envoyé depuis le formulaire de mon portfolio.",
      ].join("\n");
    }

    buildSubject(values) {
      return values.subject || this.subjectPrefix;
    }

    buildGmailUrl(values) {
      const parameters = new URLSearchParams({
        view: "cm",
        fs: "1",
        to: this.recipient,
        su: this.buildSubject(values),
        body: this.buildBody(values),
      });

      return `https://mail.google.com/mail/?${parameters.toString()}`;
    }

    buildMailtoUrl(values) {
      const parameters = new URLSearchParams({
        subject: this.buildSubject(values),
        body: this.buildBody(values),
      });

      return `mailto:${this.recipient}?${parameters.toString()}`;
    }

    openEmailComposer(values) {
      const gmailUrl = this.buildGmailUrl(values);

      try {
        const newWindow = window.open(gmailUrl, "_blank");

        if (newWindow) {
          newWindow.opener = null;
          this.setStatus(
            "Gmail est ouvert avec votre message prérempli. Vérifiez-le puis envoyez-le.",
            "success"
          );
          showToast("Message préparé dans Gmail");
          return;
        }
      } catch (error) {
        this.setStatus(
          "Gmail a été bloqué. Ouverture de votre application email...",
          "error"
        );
      }

      window.location.assign(this.buildMailtoUrl(values));
    }

    setStatus(message, state) {
      this.status.textContent = message;

      if (state) {
        this.status.dataset.state = state;
      } else {
        delete this.status.dataset.state;
      }
    }
  }

  class VCardDownloadController {
    constructor(button) {
      this.button = button;
      this.contact = {
        name: "Contact du portfolio",
        email: "tuowannaachille@gmail.com",
        phone: "+225161116564",
        url: window.location.href.split("#")[0],
      };
    }

    initialize() {
      if (!this.button) {
        throw new Error("Le bouton d'enregistrement du contact est absent.");
      }

      this.button.addEventListener("click", () => {
        this.downloadContact();
      });
    }

    escapeValue(value) {
      return String(value)
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    }

    createVCard() {
      const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${this.escapeValue(this.contact.name)}`,
        `EMAIL;TYPE=INTERNET:${this.escapeValue(this.contact.email)}`,
        `TEL;TYPE=CELL:${this.escapeValue(this.contact.phone)}`,
        `URL:${this.escapeValue(this.contact.url)}`,
        "END:VCARD",
      ];

      return `${lines.join("\r\n")}\r\n`;
    }

    downloadContact() {
      const file = new Blob(
        [this.createVCard()],
        { type: "text/vcard;charset=utf-8" }
      );
      const objectUrl = URL.createObjectURL(file);
      const link = document.createElement("a");

      link.href = objectUrl;
      link.download = "contact-portfolio.vcf";
      link.hidden = true;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 1000);

      showToast("Fichier de contact téléchargé");
    }
  }

  class FaqController {
    constructor(root = document) {
      this.items = [...root.querySelectorAll(".faq-item")];
    }

    initialize() {
      this.items.forEach((item) => {
        item.addEventListener("toggle", () => {
          this.handleToggle(item);
        });
      });
    }

    handleToggle(openItem) {
      if (!openItem.open) {
        return;
      }

      this.items.forEach((item) => {
        if (item !== openItem && item.open) {
          item.open = false;
        }
      });
    }
  }

  class PortfolioAudit {
    constructor(root = document) {
      this.root = root;
      this.results = [];
    }

    run() {
      this.checkUniqueIds();
      this.checkInternalLinks();
      this.checkImagesHaveAlternativeText();
      this.checkButtonNames();
      this.checkContactInformation();
      this.printResults();

      return this.results;
    }

    checkUniqueIds() {
      const counts = new Map();

      this.root.querySelectorAll("[id]").forEach((element) => {
        const count = counts.get(element.id) ?? 0;
        counts.set(element.id, count + 1);
      });

      const duplicates = [...counts.entries()]
        .filter(([, count]) => count > 1)
        .map(([id]) => id);

      this.addResult(
        "Identifiants HTML uniques",
        duplicates.length === 0,
        duplicates.join(", ")
      );
    }

    checkInternalLinks() {
      const brokenLinks = [...this.root.querySelectorAll("a[href^='#']")]
        .map((link) => link.getAttribute("href"))
        .filter((href) => href.length > 1)
        .filter((href) => !this.root.getElementById(href.slice(1)));

      this.addResult(
        "Liens internes valides",
        brokenLinks.length === 0,
        brokenLinks.join(", ")
      );
    }

    checkImagesHaveAlternativeText() {
      const missingAlt = [
        ...this.root.querySelectorAll("img:not([alt])"),
      ].length;

      this.addResult(
        "Images avec texte alternatif",
        missingAlt === 0,
        `${missingAlt} image(s) sans attribut alt`
      );
    }

    checkButtonNames() {
      const unnamedButtons = [
        ...this.root.querySelectorAll("button"),
      ].filter((button) => {
        const accessibleName =
          button.getAttribute("aria-label") ||
          button.textContent.trim();

        return accessibleName.length === 0;
      });

      this.addResult(
        "Boutons nommés",
        unnamedButtons.length === 0,
        `${unnamedButtons.length} bouton(s) sans nom accessible`
      );
    }

    checkContactInformation() {
      const emailLink = this.root.querySelector(
        'a[href^="mailto:tuowannaachille@gmail.com"]'
      );
      const whatsappLink = this.root.querySelector(
        'a[href^="https://wa.me/225161116564"]'
      );

      this.addResult(
        "Coordonnées de contact présentes",
        Boolean(emailLink && whatsappLink),
        "Email et WhatsApp"
      );
    }

    addResult(name, passed, details = "") {
      this.results.push({
        contrôle: name,
        résultat: passed ? "OK" : "À corriger",
        détail: details,
      });
    }

    printResults() {
      console.group("Audit local du portfolio");
      console.table(this.results);
      console.groupEnd();
    }
  }

  function initializePortfolioControllers() {
    const projectGallery = new ProjectGalleryController();
    const projectDialog = new ProjectDialogController(
      document.querySelector("#project-dialog")
    );
    const theme = new ThemeController(
      document.querySelector(".theme-toggle")
    );
    const contact = new ContactFormController(contactForm);
    const contactDownload = new VCardDownloadController(
      document.querySelector(".save-contact")
    );
    const faq = new FaqController();

    projectGallery.initialize();
    projectDialog.initialize();
    theme.initialize();
    contact.initialize();
    contactDownload.initialize();
    faq.initialize();

    return {
      projectGallery,
      projectDialog,
      theme,
      contact,
      contactDownload,
      faq,
    };
  }

  const portfolioControllers = initializePortfolioControllers();
  const shouldRunAudit =
    new URLSearchParams(window.location.search).get("audit") === "1";

  if (shouldRunAudit) {
    const audit = new PortfolioAudit();
    audit.run();
  }

  window.addEventListener("online", () => {
    showToast("Connexion rétablie");
  });

  window.addEventListener("offline", () => {
    showToast("Vous êtes hors ligne. Les liens externes peuvent être indisponibles.");
  });
