const serviceItems = [
  {
    icon: "globe",
    title: "Applications Web",
    description: "Développement d'applications web modernes et performantes avec React, Next.js et Node.js",
    features: ["Interface responsive", "Performance optimisée", "SEO friendly", "Progressive Web Apps"],
  },
  {
    icon: "smartphone",
    title: "Applications Mobiles",
    description: "Création d'applications mobiles natives et cross-platform pour iOS et Android",
    features: ["Design intuitif", "Performance native", "Push notifications", "Offline-first"],
  },
  {
    icon: "monitor",
    title: "Sites Web",
    description: "Conception de sites web élégants et fonctionnels pour votre présence en ligne",
    features: ["Design moderne", "CMS personnalisé", "E-commerce", "Maintenance"],
  },
];

const photoToolItems = [
  {
    title: "Nikon D3300",
    category: "Appareil photo",
    description: "Boîtier reflex Nikon D3300 avec objectif.",
    photos: [
      { src: "assets/photo-tools/nikon-d3300.png", alt: "Appareil photo reflex Nikon D3300" },
    ],
  },
  {
    title: "Objectifs photo",
    category: "Objectifs",
    description: "Une sélection d'objectifs pour varier les focales et les cadrages.",
    photos: [
      { src: "assets/photo-tools/objectifs-photo.png", alt: "Sélection d'objectifs photo" },
    ],
  },
  {
    title: "Nikon D850",
    category: "Appareil photo",
    description: "Boîtier Nikon D850 équipé d'un objectif NIKKOR 24–70 mm.",
    photos: [
      { src: "assets/photo-tools/nikon-d850.png", alt: "Appareil photo Nikon D850 avec objectif NIKKOR" },
    ],
  },
  {
    title: "Éclairage de studio",
    category: "Éclairage",
    description: "Équipement d'éclairage et modeleurs de lumière pour les séances photo.",
    photos: [
      { src: "assets/photo-tools/eclairage-studio.png", alt: "Équipement d'éclairage de studio Profoto" },
    ],
  },
  {
    title: "Adobe Photoshop",
    category: "Logiciel photo",
    description: "Retouche avancée, détourage et composition d'images.",
    photos: [
      { src: "assets/photo-tools/photoshop.png", alt: "Logo Adobe Photoshop" },
    ],
  },
];

const videoServiceItems = [
  {
    icon: "clapperboard",
    title: "Films publicitaires",
    description: "Création de spots et de films de marque, de la conception au tournage.",
    features: ["Direction créative", "Tournage", "Montage"],
  },
  {
    icon: "music-2",
    title: "Clips musicaux",
    description: "Réalisation de clips avec une identité visuelle adaptée à chaque artiste.",
    features: ["Direction artistique", "Captation", "Post-production"],
  },
  {
    icon: "film",
    title: "Documentaires & films institutionnels",
    description: "Des récits visuels pour présenter une organisation, une activité ou un événement.",
    features: ["Préparation", "Réalisation", "Montage"],
  },
];

const photoServiceItems = [
  {
    icon: "user-round",
    title: "Portraits",
    description: "Portraits professionnels et personal branding pour valoriser votre identité.",
    features: ["Portraits corporate", "Séances en studio", "Direction de pose"],
  },
  {
    icon: "package",
    title: "Photographie de produits",
    description: "Images soignées pour présenter vos produits et votre marque.",
    features: ["Packshots", "Catalogues e-commerce", "Mise en scène"],
  },
  {
    icon: "aperture",
    title: "Reportages & événements",
    description: "Reportages éditoriaux et couverture photographique de vos événements.",
    features: ["Événements de marque", "Reportages éditoriaux", "Retouche et livraison"],
  },
];

const stackItems = [
  ["HTML", "html5"], ["CSS", "css3"], ["JavaScript", "javascript"], ["React", "react"],
  ["Node.js", "nodejs"], ["Laravel", "laravel"], ["PHP", "php"], ["Python", "python"],
];

const videoToolItems = [
  {
    title: "Sony Alpha 7R",
    category: "Matériel",
    description: "Appareil hybride plein format avec objectif FE 24-105 mm.",
    photos: [
      { src: "assets/video-tools/sony-alpha-7-24-105.png", alt: "Appareil photo Sony Alpha 7R avec objectif 24-105 mm" },
    ],
  },
  {
    title: "DJI RS 4",
    category: "Matériel",
    description: "Stabilisateur professionnel pour mouvements fluides.",
    photos: [
      { src: "assets/video-tools/dji-rs4-gimbal.png", alt: "Stabilisateur DJI RS 4" },
    ],
  },
  {
    title: "Drone DJI",
    category: "Matériel",
    description: "Prises de vue aériennes stabilisées.",
    photos: [
      { src: "assets/video-tools/dji-drone-transparent.png", alt: "Drone DJI" },
    ],
  },
  {
    title: "DJI Osmo Mobile SE",
    category: "Matériel",
    description: "Stabilisateur compact pour téléphone.",
    photos: [
      { src: "assets/video-tools/dji-osmo-mobile-se.png", alt: "DJI Osmo Mobile SE avec smartphone" },
    ],
  },
  {
    title: "Microphone cravate sans fil",
    category: "Matériel",
    description: "Capture audio nomade avec récepteur universel.",
    photos: [
      { src: "assets/video-tools/microphone-cravate.png", alt: "Kit de microphones cravate sans fil" },
    ],
  },
  {
    title: "CapCut",
    category: "Logiciel",
    description: "Montage et édition vidéo.",
    photos: [
      { src: "assets/video-tools/capcut.png", alt: "Logo CapCut" },
    ],
  },
  {
    title: "Adobe After Effects",
    category: "Logiciel",
    imageScale: 0.78,
    description: "Animation et effets visuels.",
    photos: [
      { src: "assets/video-tools/after-effects.png", alt: "Logo Adobe After Effects" },
    ],
  },
  {
    title: "Adobe Photoshop",
    category: "Logiciel",
    description: "Retouche photo et création graphique.",
    photos: [
      { src: "assets/video-tools/photoshop.png", alt: "Logo Adobe Photoshop" },
    ],
  },
];

const devProjects = [
  {
    title: "E-Commerce Platform",
    tech: "React, Node.js, PostgreSQL",
    description: "Plateforme full-stack avec paiement intégré",
    image: "https://images.unsplash.com/photo-1570305109029-a0059a91f8f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    details: "Une plateforme e-commerce complète avec gestion des produits, panier, paiement Stripe, et tableau de bord administrateur. Système d'authentification sécurisé et gestion des commandes en temps réel.",
    features: ["Paiement sécurisé", "Dashboard admin", "Gestion stock", "Notifications email"],
    stack: ["React", "Node.js", "PostgreSQL", "Stripe"],
    link: "#",
  },
  {
    title: "Dashboard Analytics",
    tech: "Next.js, TypeScript, D3.js",
    description: "Visualisation de données en temps réel",
    image: "https://images.unsplash.com/photo-1760536928911-40831dacdbc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    details: "Tableau de bord analytique avec visualisations interactives, graphiques personnalisables et export de données. Interface intuitive pour suivre les KPIs en temps réel.",
    features: ["Graphiques interactifs", "Export PDF/Excel", "Filtres avancés", "Temps réel"],
    stack: ["Next.js", "TypeScript", "D3.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Mobile App",
    tech: "React Native, Firebase",
    description: "Application mobile cross-platform",
    image: "https://images.unsplash.com/photo-1766932103457-2ee3dc766756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    details: "Application mobile sociale permettant le partage de contenu, messagerie instantanée et notifications push. Interface fluide et expérience utilisateur optimale.",
    features: ["Chat en temps réel", "Push notifications", "Partage médias", "Profils users"],
    stack: ["React Native", "Firebase", "Redux", "Expo"],
    link: "#",
  },
  {
    title: "Projet à compléter 04",
    tech: "Technologies à renseigner",
    description: "Remplacez ce contenu par la description de votre projet.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
    details: "Ajoutez ici les détails de votre projet.",
    features: ["Fonctionnalité à renseigner"],
    stack: ["Technologie à renseigner"],
    link: "#",
  },
  {
    title: "Projet à compléter 05",
    tech: "Technologies à renseigner",
    description: "Remplacez ce contenu par la description de votre projet.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    details: "Ajoutez ici les détails de votre projet.",
    features: ["Fonctionnalité à renseigner"],
    stack: ["Technologie à renseigner"],
    link: "#",
  },
  {
    title: "Projet à compléter 06",
    tech: "Technologies à renseigner",
    description: "Remplacez ce contenu par la description de votre projet.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    details: "Ajoutez ici les détails de votre projet.",
    features: ["Fonctionnalité à renseigner"],
    stack: ["Technologie à renseigner"],
    link: "#",
  },
];

const mediaProjects = {
  video: [
    {
      title: "Portrait en pleine nature",
      category: "Portrait",
      description: "Portrait filmé en extérieur, au cœur d'un décor verdoyant.",
      video: "assets/video-projects/project-video-2026-12-04-100134.mp4",
    },
    {
      title: "Portrait en forêt",
      category: "Portrait",
      description: "Séance vidéo de portrait dans un cadre forestier.",
      video: "assets/video-projects/project-video-2026-12-04-100206.mp4",
    },
    {
      title: "Présentation en extérieur",
      category: "Présentation",
      description: "Prise de parole filmée en plein air.",
      video: "assets/video-projects/project-video-2026-12-04-100327.mp4",
    },
    {
      title: "Vue aérienne par drone",
      category: "Prise de vue aérienne",
      description: "Survol urbain capturé au coucher du soleil.",
      video: "assets/video-projects/project-video-2026-12-01-170753.mp4",
    },
  ],
  photo: [
    { title: "Portrait d'anniversaire", category: "Portrait", description: "Portrait en extérieur réalisé à l'occasion d'un anniversaire.", image: "assets/photo-projects/portrait-anniversaire.jpg" },
    { title: "Portrait de fête", category: "Portrait", description: "Portrait festif avec une mise en scène de saison.", image: "assets/photo-projects/portrait-fetes.png" },
    { title: "Portrait corporate", category: "Corporate", description: "Portrait professionnel réalisé en studio.", image: "assets/photo-projects/portrait-corporate.jpeg" },
  ],
};

const content = document.querySelector("#project-content");
const sectionTitle = document.querySelector("#section-title");
const sectionKicker = document.querySelector("#section-kicker");
const devTabs = document.querySelector("#dev-tabs");
const modal = document.querySelector("#project-modal");
const modalContent = document.querySelector("#modal-content");
let activeSection = "dev";
let activeView = "services";
let currentSlide = 0;
let activeStackIndex = 0;
let stackCarouselTimer = null;
let activeVideoToolIndex = 0;
let videoToolCarouselTimer = null;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
})[character]);

function renderServices(services = serviceItems) {
  content.innerHTML = `<div class="service-grid content-enter">${services.map((service) => `
    <article class="service-card reveal">
      <div class="service-icon" aria-hidden="true"><i data-lucide="${service.icon}"></i></div>
      <h3>${service.title}</h3><p>${service.description}</p>
      <ul class="feature-list">${service.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
    </article>`).join("")}</div>`;
}

function renderVideoServices() {
    content.innerHTML = `<div class="service-grid content-enter">${videoServiceItems.map((service) => `
      <article class="service-card reveal">
        <div class="service-icon" aria-hidden="true"><i data-lucide="${service.icon}"></i></div>
        <h3>${service.title}</h3><p>${service.description}</p>
        <ul class="feature-list">${service.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
      </article>`).join("")}</div>`;
}

function renderVideoTools(tools = videoToolItems, label = "Matériel vidéo") {
    content.innerHTML = `<section class="video-tools-carousel content-enter" aria-label="${label}">
      <div class="video-tools-stage" role="group" aria-label="${label}">
        <button class="video-tools-arrow prev" type="button" data-video-tool-step="-1" aria-label="Élément précédent">
          <i data-lucide="chevron-left" aria-hidden="true"></i>
        </button>
        ${tools.map((tool, index) => `
        <article class="video-tool-card" data-video-tool-index="${index}" role="button" tabindex="-1" aria-label="${escapeHtml(tool.title)}">
          <div class="video-tool-image" style="--tool-image-scale: ${tool.imageScale || 1}">
          ${tool.photos ? tool.photos.map((photo) => `
            <img src="${photo.src}" alt="${photo.alt}" loading="lazy" decoding="async">
          `).join("") : `<i data-lucide="${tool.icon}" aria-hidden="true"></i>`}
          </div>
          <span class="video-tool-category">${escapeHtml(tool.category)}</span>
          <h3>${escapeHtml(tool.title)}</h3>
          <p>${escapeHtml(tool.description)}</p>
        </article>`).join("")}
        <button class="video-tools-arrow next" type="button" data-video-tool-step="1" aria-label="Élément suivant">
          <i data-lucide="chevron-right" aria-hidden="true"></i>
        </button>
      </div>
      <div class="video-tools-footer">
        <span class="video-tools-count" id="video-tools-count" aria-live="polite"></span>
        <div class="video-tools-dots" role="group" aria-label="Choisir un élément">
          ${tools.map((tool, index) => `
            <button class="video-tools-dot" type="button" data-video-tool-index="${index}" aria-label="Afficher ${escapeHtml(tool.title)}"></button>
          `).join("")}
        </div>
        <p class="video-tools-hint" aria-hidden="true">Glissez pour parcourir les éléments</p>
      </div>
    </section>`;

    const carousel = content.querySelector(".video-tools-carousel");
    const stage = carousel.querySelector(".video-tools-stage");
    let pointerStartX = null;
    let didSwipe = false;

    updateVideoToolCarousel(activeVideoToolIndex);

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        updateVideoToolCarousel(activeVideoToolIndex + (event.key === "ArrowRight" ? 1 : -1));
      }
    });

    stage.addEventListener("pointerdown", (event) => {
      didSwipe = false;
      pointerStartX = event.clientX;
      if (event.pointerType === "touch") stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener("pointerup", (event) => {
      if (pointerStartX === null) return;
      const distance = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(distance) > 45) {
        didSwipe = true;
        updateVideoToolCarousel(activeVideoToolIndex + (distance < 0 ? 1 : -1));
      }
    });
    stage.addEventListener("pointercancel", () => {
      pointerStartX = null;
    });
    stage.addEventListener("click", (event) => {
      if (didSwipe) {
        event.preventDefault();
        event.stopPropagation();
        didSwipe = false;
      }
    });

    configureVideoToolCarouselTimer();
}

function renderStack() {
  content.innerHTML = `<section class="stack-carousel content-enter" aria-label="Carrousel des technologies">
    <div class="stack-carousel-stage" role="group" aria-label="Technologies">
      <button class="stack-carousel-arrow prev" type="button" data-stack-step="-1" aria-label="Technologie précédente">
        <i data-lucide="chevron-left" aria-hidden="true"></i>
      </button>
      ${stackItems.map(([name, icon], index) => `
    <button class="stack-card" type="button" data-stack-index="${index}" aria-label="Afficher ${escapeHtml(name)}">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}/${icon}-original.svg" alt="" loading="lazy">
      <strong>${escapeHtml(name)}</strong>
    </button>`).join("")}
      <button class="stack-carousel-arrow next" type="button" data-stack-step="1" aria-label="Technologie suivante">
        <i data-lucide="chevron-right" aria-hidden="true"></i>
      </button>
    </div>
    <div class="stack-carousel-footer">
      <span class="stack-carousel-count" id="stack-carousel-count" aria-live="polite"></span>
      <div class="stack-carousel-dots" role="group" aria-label="Choisir une technologie">
        ${stackItems.map(([name], index) => `
          <button class="stack-carousel-dot" type="button" data-stack-index="${index}" aria-label="Afficher ${escapeHtml(name)}"></button>
        `).join("")}
      </div>
      <p class="stack-carousel-hint" aria-hidden="true">Glissez pour parcourir les technologies</p>
    </div>
  </section>`;

  const carousel = content.querySelector(".stack-carousel");
  const stage = carousel.querySelector(".stack-carousel-stage");
  let pointerStartX = null;
  let didSwipe = false;

  updateStackCarousel(activeStackIndex);
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      updateStackCarousel(activeStackIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  stage.addEventListener("pointerdown", (event) => {
    didSwipe = false;
    pointerStartX = event.clientX;
    if (event.pointerType === "touch") {
      stage.setPointerCapture(event.pointerId);
    }
  });
  stage.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) > 45) {
      didSwipe = true;
      updateStackCarousel(activeStackIndex + (distance < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("pointercancel", () => {
    pointerStartX = null;
  });
  stage.addEventListener("click", (event) => {
    if (didSwipe) {
      event.preventDefault();
      event.stopPropagation();
      didSwipe = false;
    }
  });

  configureStackCarouselTimer();
}

function updateStackCarousel(index) {
  const carousel = document.querySelector(".stack-carousel");
  if (!carousel) return;

  const cards = [...carousel.querySelectorAll(".stack-card")];
  if (!cards.length) return;

  activeStackIndex = (index + cards.length) % cards.length;
  const stageWidth = carousel.querySelector(".stack-carousel-stage").clientWidth;
  const step = Math.min(230, Math.max(78, stageWidth * .28));

  cards.forEach((card, cardIndex) => {
    let offset = cardIndex - activeStackIndex;
    if (offset > cards.length / 2) offset -= cards.length;
    if (offset < -cards.length / 2) offset += cards.length;

    const distance = Math.abs(offset);
    card.style.setProperty("--stack-x", `${offset * step}px`);
    card.style.setProperty("--stack-z", `${-distance * 70}px`);
    card.style.setProperty("--stack-rotation", `${-offset * 24}deg`);
    card.style.setProperty("--stack-scale", String(Math.max(.58, 1.28 - distance * .22)));
    card.style.setProperty("--stack-opacity", String(distance > 2 ? 0 : 1 - distance * .17));
    card.style.setProperty("--stack-brightness", String(Math.max(.48, 1 - distance * .2)));
    card.style.zIndex = String(10 - distance);
    card.setAttribute("aria-hidden", String(distance > 2));
    card.tabIndex = distance > 2 ? -1 : 0;
    card.classList.toggle("is-active", distance === 0);

    if (distance === 0) {
      card.setAttribute("aria-current", "true");
    } else {
      card.removeAttribute("aria-current");
    }
  });

  carousel.querySelector("#stack-carousel-count").textContent =
    `${String(activeStackIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
  carousel.querySelectorAll(".stack-carousel-dot").forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeStackIndex;
    dot.classList.toggle("is-active", isActive);
    if (isActive) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
}

function updateVideoToolCarousel(index) {
  const carousel = document.querySelector(".video-tools-carousel");
  if (!carousel) return;

  const cards = [...carousel.querySelectorAll(".video-tool-card")];
  if (!cards.length) return;

  activeVideoToolIndex = (index + cards.length) % cards.length;
  const stageWidth = carousel.querySelector(".video-tools-stage").clientWidth;
  const isMobile = window.matchMedia("(max-width: 700px)").matches;
  const isDesktop = window.matchMedia("(min-width: 900px)").matches;
  const isLightTheme = document.documentElement.dataset.theme === "light";
  const step = Math.min(320, Math.max(95, stageWidth * .4));

  cards.forEach((card, cardIndex) => {
    let offset = cardIndex - activeVideoToolIndex;
    if (offset > cards.length / 2) offset -= cards.length;
    if (offset < -cards.length / 2) offset += cards.length;

    const distance = Math.abs(offset);
    card.style.setProperty("--tool-x", `${offset * step}px`);
    card.style.setProperty("--tool-z", `${-distance * 90}px`);
    card.style.setProperty("--tool-rotation", `${-offset * 18}deg`);
    card.style.setProperty("--tool-scale", String(Math.max(.5, .96 - distance * .18)));
    card.style.setProperty("--tool-opacity", String(distance > 2 ? 0 : isLightTheme ? 1 : 1 - distance * .18));
    card.style.setProperty("--tool-brightness", String(isLightTheme ? 1 : Math.max(.8, 1 - distance * .1)));
    card.style.setProperty("--tool-blur", `${isLightTheme || isMobile ? 0 : Math.min(distance * .6, 1.2)}px`);
    card.style.setProperty("--tool-image-blur", `${isLightTheme && isDesktop ? Math.min(distance * 1.2, 2.4) : 0}px`);
    card.style.setProperty("--tool-carousel-image-scale", String(Math.max(.58, 1 - distance * .2)));
    card.style.zIndex = String(10 - distance);
    const isHidden = isMobile ? distance > 0 : distance > 2;
    card.setAttribute("aria-hidden", String(isHidden));
    card.tabIndex = isHidden ? -1 : 0;
    card.classList.toggle("is-active", distance === 0);
  });

  carousel.querySelector("#video-tools-count").textContent =
    `${String(activeVideoToolIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
  carousel.querySelectorAll(".video-tools-dot").forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeVideoToolIndex;
    dot.classList.toggle("is-active", isActive);
    if (isActive) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

function configureVideoToolCarouselTimer() {
  const carousel = document.querySelector(".video-tools-carousel");
  const shouldAutoAdvance = carousel
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && !window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;

  if (!shouldAutoAdvance && videoToolCarouselTimer !== null) {
    window.clearInterval(videoToolCarouselTimer);
    videoToolCarouselTimer = null;
  } else if (shouldAutoAdvance && videoToolCarouselTimer === null) {
    videoToolCarouselTimer = window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        updateVideoToolCarousel(activeVideoToolIndex + 1);
      }
    }, 5000);
  }
}

function configureStackCarouselTimer() {
  const carousel = document.querySelector(".stack-carousel");
  const shouldAutoAdvance = carousel
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && !window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;

  if (!shouldAutoAdvance && stackCarouselTimer !== null) {
    window.clearInterval(stackCarouselTimer);
    stackCarouselTimer = null;
  } else if (shouldAutoAdvance && stackCarouselTimer === null) {
    stackCarouselTimer = window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        updateStackCarousel(activeStackIndex + 1);
      }
    }, 4500);
  }
}

window.addEventListener("resize", () => {
  if (document.querySelector(".stack-carousel")) {
    updateStackCarousel(activeStackIndex);
    configureStackCarouselTimer();
  }
  if (document.querySelector(".video-tools-carousel")) {
    updateVideoToolCarousel(activeVideoToolIndex);
    configureVideoToolCarouselTimer();
  }
  if (document.querySelector(".project-carousel")) {
    updateProjectCarousel(currentSlide);
  }
});

function renderCarousel(projects = devProjects, section = "dev") {
  const sectionName = section === "video" ? "vidéo" : section === "photo" ? "photographie" : "développement";
  content.innerHTML = `<section class="project-carousel${section === "photo" ? " project-carousel-photo" : ""} content-enter" aria-label="Carrousel des projets ${sectionName}">
    <div class="project-carousel-stage" role="group" tabindex="0" aria-label="Glissez pour parcourir les projets">
      ${projects.map((project, index) => `
        <article class="project-slide${project.video ? " project-slide-video" : ""}" data-project-slide-index="${index}" role="button" tabindex="-1"
          aria-label="Voir le projet ${escapeHtml(project.title)}" aria-hidden="true">
          <div class="project-slide-media">
            ${section === "video" && project.video
              ? `<video class="project-slide-preview" src="${escapeHtml(project.video)}" ${project.image ? `poster="${escapeHtml(project.image)}"` : ""} controls muted playsinline loop preload="metadata"></video>`
              : `${section === "photo" ? `<img class="project-slide-backdrop" src="${escapeHtml(project.image)}" alt="" loading="lazy" aria-hidden="true">` : ""}<img src="${escapeHtml(project.image)}" alt="" loading="lazy">`}
            <div class="project-slide-shade"></div>
            <div class="project-slide-copy">
              <span class="project-slide-tech">${escapeHtml(section === "dev" ? project.tech : project.category)}</span>
              <h3>${escapeHtml(project.title)}</h3>
              <p>${escapeHtml(project.description)}</p>
            </div>
          </div>
        </article>`).join("")}
    </div>
    ${section === "video" ? `<div class="project-carousel-controls" role="group" aria-label="Navigation des vidéos">
      <button class="project-carousel-control" type="button" data-project-step="-1" aria-label="Vidéo précédente">
        <i data-lucide="chevron-left" aria-hidden="true"></i>
        <span>Précédente</span>
      </button>
      <button class="project-carousel-control" type="button" data-project-step="1" aria-label="Vidéo suivante">
        <span>Suivante</span>
        <i data-lucide="chevron-right" aria-hidden="true"></i>
      </button>
    </div>` : ""}
    <p class="project-carousel-count" aria-live="polite"></p>
    <p class="project-carousel-hint">Glissez pour parcourir les projets</p>
  </section>`;

  const stage = content.querySelector(".project-carousel-stage");
  let pointerStartX = null;
  let pointerStartSlideIndex = null;
  let didSwipe = false;

  updateProjectCarousel(currentSlide);

  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest(".project-slide-preview")) {
      pointerStartX = null;
      pointerStartSlideIndex = null;
      return;
    }
    pointerStartX = event.clientX;
    const slide = event.target.closest(".project-slide");
    pointerStartSlideIndex = slide ? Number(slide.dataset.projectSlideIndex) : null;
    didSwipe = false;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) > 45) {
      didSwipe = true;
      pointerStartSlideIndex = null;
      updateProjectCarousel(currentSlide + (distance < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("pointercancel", () => {
    pointerStartX = null;
    pointerStartSlideIndex = null;
  });
  stage.addEventListener("click", (event) => {
    if (event.target.closest(".project-slide-preview")) return;
    if (didSwipe) {
      event.preventDefault();
      didSwipe = false;
      return;
    }
    const slide = event.target.closest(".project-slide");
    const projectIndex = slide
      ? Number(slide.dataset.projectSlideIndex)
      : pointerStartSlideIndex;
    pointerStartSlideIndex = null;
    if (projectIndex === null) return;
    if (projectIndex === currentSlide) {
      if (section === "video" || section === "photo") {
        openMediaProject(projects[projectIndex]);
      } else {
        openProject(currentSlide);
      }
    } else {
      updateProjectCarousel(projectIndex);
    }
  });
  stage.addEventListener("keydown", (event) => {
    if (event.target.closest(".project-slide-preview")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      updateProjectCarousel(currentSlide + (event.key === "ArrowRight" ? 1 : -1));
      stage.querySelector(`[data-project-slide-index="${currentSlide}"]`)?.focus({ preventScroll: true });
    } else if (event.key === "Enter" || event.key === " ") {
      const slide = event.target.closest(".project-slide");
      if (slide) {
        event.preventDefault();
        const projectIndex = Number(slide.dataset.projectSlideIndex);
        if (section === "video" || section === "photo") {
          openMediaProject(projects[projectIndex]);
        } else {
          openProject(projectIndex);
        }
      }
    }
  });
}

function updateProjectCarousel(index) {
  const carousel = document.querySelector(".project-carousel");
  if (!carousel) return;

  const slides = [...carousel.querySelectorAll(".project-slide")];
  if (!slides.length) return;

  currentSlide = (index + slides.length) % slides.length;
  const stageWidth = carousel.querySelector(".project-carousel-stage").clientWidth;
  const step = Math.min(220, Math.max(100, stageWidth * .24));
  const isMobile = window.matchMedia("(max-width: 700px)").matches;

  slides.forEach((slide, slideIndex) => {
    let offset = slideIndex - currentSlide;
    if (offset > slides.length / 2) offset -= slides.length;
    if (offset < -slides.length / 2) offset += slides.length;

    const distance = Math.abs(offset);
    const isActive = distance === 0;
    const isVisible = isMobile ? isActive : distance <= 2;
    slide.style.setProperty("--project-x", `${isMobile ? 0 : offset * step}px`);
    slide.style.setProperty("--project-z", `${isMobile ? 0 : -distance * 90}px`);
    slide.style.setProperty("--project-rotation", `${isMobile ? 0 : -offset * 12}deg`);
    slide.style.setProperty("--project-scale", String(isMobile ? 1 : Math.max(.58, 1.12 - distance * .18)));
    slide.style.setProperty("--project-opacity", String(isVisible ? 1 - distance * .18 : 0));
    slide.style.zIndex = String(10 - distance);
    slide.setAttribute("aria-hidden", String(!isVisible));
    slide.tabIndex = isActive ? 0 : -1;
    slide.classList.toggle("is-active", isActive);
    const preview = slide.querySelector(".project-slide-preview");
    if (preview) {
      if (isActive && !modal.classList.contains("is-open")) {
        if (preview.paused) {
          if (preview.ended) preview.currentTime = 0;
          preview.play().catch(() => {
            preview.controls = true;
          });
        }
      } else {
        preview.pause();
        preview.currentTime = 0;
      }
    }
    if (isActive) {
      slide.setAttribute("aria-current", "true");
    } else {
      slide.removeAttribute("aria-current");
    }
  });

  carousel.querySelector(".project-carousel-count").textContent =
    `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

function openMediaProject(project) {
  document.querySelectorAll(".project-slide-preview").forEach((preview) => preview.pause());
  const media = project.video
    ? `<video class="modal-video" src="${escapeHtml(project.video)}" ${project.image ? `poster="${escapeHtml(project.image)}"` : ""} controls autoplay muted playsinline loop preload="metadata"></video>`
    : `<img class="modal-image" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">`;
  modalContent.innerHTML = `${media}
    <span class="project-slide-tech">${escapeHtml(project.category)}</span>
    <h2 id="modal-title">${escapeHtml(project.title)}</h2>
    <p>${escapeHtml(project.description)}</p>`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  window.lucide?.createIcons();
  document.querySelector("#modal-close").focus();
}

function observeReveals() {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => observer.observe(element));
}

function render() {
  if (stackCarouselTimer !== null) {
    window.clearInterval(stackCarouselTimer);
    stackCarouselTimer = null;
  }
  if (videoToolCarouselTimer !== null) {
    window.clearInterval(videoToolCarouselTimer);
    videoToolCarouselTimer = null;
  }

  const hasTabbedContent = activeSection === "dev" || activeSection === "video" || activeSection === "photo";
  devTabs.hidden = !hasTabbedContent;
  devTabs.setAttribute("aria-label", activeSection === "video"
    ? "Contenu vidéo"
    : activeSection === "photo" ? "Contenu photographie" : "Contenu développement");
  const tabLabels = activeSection === "video"
    ? { services: "Services", tools: "Outils", projects: "Mes projets" }
    : activeSection === "photo"
      ? { services: "Services", tools: "Matériel", projects: "Réalisations" }
      : { services: "Services", tools: "Mes Stack", projects: "Mes Projets" };
  document.querySelectorAll(".view-tab").forEach((button) => {
    button.textContent = tabLabels[button.dataset.view];
    const active = button.dataset.view === activeView;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });

  document.querySelectorAll("[data-section-switch]").forEach((button) => {
    const active = button.dataset.sectionSwitch === activeSection;
    button.classList.toggle("is-active", active);
    if (button.matches(".role-button")) button.setAttribute("aria-pressed", String(active));
  });

  if (activeSection === "video") {
    sectionTitle.textContent = "Production Vidéo";
    sectionKicker.textContent = "02 / MOVING IMAGE";
    if (activeView === "services") renderVideoServices();
    if (activeView === "tools") renderVideoTools();
    if (activeView === "projects") renderCarousel(mediaProjects.video, "video");
  } else if (activeSection === "photo") {
    sectionTitle.textContent = "Photographie";
    sectionKicker.textContent = "03 / STILL IMAGE";
    if (activeView === "services") renderServices(photoServiceItems);
    if (activeView === "tools") renderVideoTools(photoToolItems, "Matériel photo");
    if (activeView === "projects") renderCarousel(mediaProjects.photo, "photo");
  } else {
    sectionTitle.textContent = "Développement";
    sectionKicker.textContent = "01 / DIGITAL CRAFT";
    if (activeView === "services") renderServices();
    if (activeView === "tools") renderStack();
    if (activeView === "projects") renderCarousel();
  }
  observeReveals();
  window.lucide?.createIcons();
}

function openProject(index) {
  const project = devProjects[index];
  modalContent.innerHTML = `<img class="modal-image" src="${project.image}" alt="${escapeHtml(project.title)}">
    <h2 id="modal-title">${project.title}</h2><p>${project.details}</p>
    <h3>Fonctionnalités</h3><div class="modal-features">${project.features.map((feature) => `<span>• &nbsp;${feature}</span>`).join("")}</div>
    <h3>Technologies utilisées</h3><div class="tech-pills">${project.stack.map((tech) => `<span>${tech}</span>`).join("")}</div>
    <a class="project-link" href="${project.link}">Voir le projet <i data-lucide="arrow-right" aria-hidden="true"></i></a>`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  window.lucide?.createIcons();
  document.querySelector("#modal-close").focus();
}

function closeProject() {
  modalContent.querySelectorAll("video").forEach((video) => video.pause());
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (document.querySelector(".project-carousel")) updateProjectCarousel(currentSlide);
}

document.addEventListener("click", (event) => {
  const sectionButton = event.target.closest("[data-section-switch]");
  if (sectionButton) {
    const nextSection = sectionButton.dataset.sectionSwitch;
    if (nextSection !== activeSection && (nextSection === "dev" || nextSection === "video")) {
      activeView = "services";
    }
    activeSection = nextSection;
    const mobileLinks = document.querySelector("#mobile-links");
    mobileLinks.hidden = true;
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
    render();
  }

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    activeView = viewButton.dataset.view;
    render();
  }

  const projectStepButton = event.target.closest("[data-project-step]");
  if (projectStepButton) {
    updateProjectCarousel(currentSlide + Number(projectStepButton.dataset.projectStep));
  }

  const stackStepButton = event.target.closest("[data-stack-step]");
  if (stackStepButton) {
    updateStackCarousel(activeStackIndex + Number(stackStepButton.dataset.stackStep));
  }

  const stackIndexButton = event.target.closest("[data-stack-index]");
  if (stackIndexButton) {
    updateStackCarousel(Number(stackIndexButton.dataset.stackIndex));
  }

  const videoToolStepButton = event.target.closest("[data-video-tool-step]");
  if (videoToolStepButton) {
    updateVideoToolCarousel(activeVideoToolIndex + Number(videoToolStepButton.dataset.videoToolStep));
  }

  const videoToolIndexButton = event.target.closest("[data-video-tool-index]");
  if (videoToolIndexButton) {
    updateVideoToolCarousel(Number(videoToolIndexButton.dataset.videoToolIndex));
  }

  if (event.target.closest("[data-close-modal]")) closeProject();

  if (event.target.closest("#theme-toggle, #mobile-theme-toggle")) {
    toggleTheme();
  }
});

function initTheme() {
  let theme = "light";
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "dark" || saved === "light") {
      theme = saved;
    }
  } catch (e) {}
  applyTheme(theme);
}

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
  document.body.setAttribute("data-theme", isLight ? "light" : "dark");
  try {
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  } catch (e) {}

  const metaTheme = document.querySelector("#meta-theme-color");
  if (metaTheme) {
    metaTheme.setAttribute("content", isLight ? "#e8eaec" : "#000000");
  }

  const label = isLight ? "Passer au mode sombre" : "Passer au mode clair";
  const themeToggle = document.querySelector("#theme-toggle");
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }
  const mobileLabel = document.querySelector(".theme-label-text");
  if (mobileLabel) {
    mobileLabel.textContent = isLight ? "Mode sombre" : "Mode clair";
  }

  updateVideoToolCarousel(activeVideoToolIndex);
  window.lucide?.createIcons();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const nextTheme = current === "light" ? "dark" : "light";
  applyTheme(nextTheme);
}

document.querySelector("#modal-close")?.addEventListener("click", closeProject);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) closeProject();
});

const certificateDialog = document.querySelector("#certificate-dialog");
const certificateDialogImage = document.querySelector("#certificate-dialog-image");
const certificateDialogLabel = document.querySelector("#certificate-dialog-label");
const certificateDialogTitle = document.querySelector("#certificate-dialog-title");
const certificateDialogDetails = document.querySelector("#certificate-dialog-details");

document.querySelectorAll("[data-certificate-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const card = trigger.closest(".about-certificate-card");
    const image = card.querySelector(".about-certificate-media img");
    const label = card.querySelector(".about-certificate-label");
    const title = card.querySelector(".about-certificate-title");
    const details = card.querySelector(".about-certificate-details");

    certificateDialogImage.src = image.src;
    certificateDialogImage.alt = image.alt;
    certificateDialogLabel.textContent = label.textContent;
    certificateDialogTitle.textContent = title.textContent;
    certificateDialogDetails.replaceChildren(...Array.from(details.children, (element) => element.cloneNode(true)));
    certificateDialog.showModal();
    document.querySelector("#certificate-dialog-close").focus();
    window.lucide?.createIcons();
  });
});

document.querySelector("#certificate-dialog-close")?.addEventListener("click", () => {
  certificateDialog.close();
});

certificateDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  certificateDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && certificateDialog?.open) certificateDialog.close();
});

certificateDialog?.addEventListener("click", (event) => {
  if (event.target === certificateDialog) certificateDialog.close();
});

document.querySelector("#menu-toggle")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isOpen));
  button.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  const mobileLinks = document.querySelector("#mobile-links");
  if (mobileLinks) mobileLinks.hidden = isOpen;
});

const nav = document.querySelector("#floating-nav");
const hero = document.querySelector("#hero");
const aboutPage = document.querySelector(".about-page-shell");
const coverSplash = document.querySelector("#cover-splash");

if (nav && !coverSplash) {
  nav.classList.add("nav-always-visible");
}

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const coverH = coverSplash ? coverSplash.offsetHeight : 0;

  if (aboutPage) {
    const progress = Math.min(scrollY / (window.innerHeight * 0.8), 1);
    document.documentElement.style.setProperty("--about-background-blur", `${(progress * 8).toFixed(1)}px`);
  }

  // Nav appears after user scrolls past the cover splash
  if (nav && !nav.classList.contains("nav-always-visible")) {
    nav.classList.toggle("is-visible", scrollY > coverH * 0.6);
  }

  // Parallax fade on hero-content (relative to position within hero)
  if (hero) {
    const heroScroll = Math.max(0, scrollY - coverH);
    const progress = Math.min(heroScroll / (window.innerHeight * 0.72), 1);
    document.documentElement.style.setProperty("--scroll-glass-blur", `${(progress * 12).toFixed(1)}px`);
    document.documentElement.style.setProperty("--hero-content-blur", `${(progress * 5).toFixed(1)}px`);

    const heroContent = hero.querySelector(".hero-content");
    if (heroContent) {
      heroContent.style.opacity = String(1 - progress * 0.8);
      heroContent.style.transform = `scale(${1 - progress * 0.045})`;
    }
  }
}, { passive: true });



initTheme();
function initAboutPhotoCarousel() {
  const carousel = document.querySelector(".about-portrait-media");
  if (!carousel) return;

  const slides = [...carousel.querySelectorAll(".about-portrait-slide")];
  const dots = [...carousel.querySelectorAll(".about-portrait-dot")];
  if (slides.length < 2 || dots.length !== slides.length) return;

  let activeIndex = 0;
  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      dots[slideIndex].classList.toggle("is-active", isActive);
      dots[slideIndex].setAttribute("aria-pressed", String(isActive));
    });
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        showSlide(activeIndex + 1);
      }
    }, 3000);
  }
}
initAboutPhotoCarousel();
function initAboutStatsTicker() {
  const ticker = document.querySelector(".about-stats-strip");
  if (!ticker) return;

  const stats = [...ticker.querySelectorAll(".about-stat-box")];
  if (stats.length < 2) return;

  let activeIndex = 0;
  window.setInterval(() => {
    if (document.hidden) return;

    activeIndex = (activeIndex + 1) % stats.length;
    stats.forEach((stat, index) => {
      const isActive = index === activeIndex;
      stat.classList.toggle("is-active", isActive);
      stat.setAttribute("aria-hidden", String(!isActive));
    });
  }, 4000);
}
initAboutStatsTicker();
function initAboutFeatureCarousel() {
  const carousel = document.querySelector(".about-feature-carousel");
  if (!carousel) return;

  const features = [...carousel.querySelectorAll(".about-feature-box")];
  const dots = [...carousel.querySelectorAll(".about-feature-dots button")];
  if (features.length < 2 || dots.length !== features.length) return;

  let activeIndex = 0;
  const showFeature = (index) => {
    activeIndex = (index + features.length) % features.length;
    features.forEach((feature, featureIndex) => {
      const isActive = featureIndex === activeIndex;
      feature.classList.toggle("is-active", isActive);
      feature.setAttribute("aria-hidden", String(!isActive));
      dots[featureIndex].classList.toggle("is-active", isActive);
      dots[featureIndex].setAttribute("aria-pressed", String(isActive));
    });
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showFeature(index));
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        showFeature(activeIndex + 1);
      }
    }, 4000);
  }
}
initAboutFeatureCarousel();
function initAboutTimelineCarousel() {
  const carousel = document.querySelector(".about-timeline-carousel");
  const timeline = carousel?.querySelector(".about-timeline");
  if (!carousel || !timeline) return;

  const items = [...timeline.querySelectorAll(".timeline-item")];
  const dots = [...carousel.querySelectorAll(".timeline-dots button")];
  if (items.length < 2 || dots.length !== items.length) return;

  let activeIndex = 0;
  const updateTimelineHeight = () => {
    timeline.style.height = `${Math.max(...items.map((item) => item.offsetHeight))}px`;
  };
  const showItem = (index) => {
    activeIndex = (index + items.length) % items.length;
    items.forEach((item, itemIndex) => {
      const isActive = itemIndex === activeIndex;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-hidden", String(!isActive));
      dots[itemIndex].classList.toggle("is-active", isActive);
      dots[itemIndex].setAttribute("aria-pressed", String(isActive));
    });
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showItem(index));
  });
  window.addEventListener("resize", updateTimelineHeight);
  updateTimelineHeight();

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        showItem(activeIndex + 1);
      }
    }, 4000);
  }
}
initAboutTimelineCarousel();
function initAboutValuesCarousel() {
  const carousel = document.querySelector(".about-values-carousel");
  const grid = carousel?.querySelector(".about-values-grid");
  if (!carousel || !grid) return;

  const values = [...grid.querySelectorAll(".about-value-box")];
  if (values.length < 2) return;

  let activeIndex = 0;
  const updateCarousel = () => {
    values.forEach((value, index) => {
      const isActive = index === activeIndex;
      value.classList.toggle("is-active", isActive);
      value.setAttribute("aria-hidden", String(!isActive));
    });

    grid.style.height = `${values[activeIndex].offsetHeight}px`;
  };
  const showValue = (index) => {
    activeIndex = (index + values.length) % values.length;
    updateCarousel();
  };

  window.addEventListener("resize", updateCarousel);
  updateCarousel();

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        showValue(activeIndex + 1);
      }
    }, 4000);
  }
}
initAboutValuesCarousel();
if (content && devTabs) {
  render();
}
observeReveals();

/* ── About Page: Interactive Skill Filter ── */
(function initSkillFilters() {
  const filterButtons = document.querySelectorAll("[data-skill-filter]");
  const carousel = document.querySelector(".about-skills-carousel");
  const grid = carousel?.querySelector(".about-skills-grid");
  const skillCards = [...(grid?.querySelectorAll("[data-skill-cat]") || [])];
  const previousButton = carousel?.querySelector(".about-skills-previous");
  const nextButton = carousel?.querySelector(".about-skills-next");
  const count = carousel?.querySelector(".about-skills-count");
  if (!filterButtons.length || !skillCards.length || !grid || !previousButton || !nextButton || !count) return;

  let visibleCards = skillCards;
  let activeIndex = 0;

  const updateCarousel = () => {
    skillCards.forEach((card) => {
      const isVisible = visibleCards.includes(card);
      card.style.display = isVisible ? "flex" : "none";
      card.classList.toggle("is-active", isVisible && visibleCards[activeIndex] === card);
      card.setAttribute("aria-hidden", String(!isVisible || visibleCards[activeIndex] !== card));
    });

    const activeCard = visibleCards[activeIndex];
    grid.style.height = `${activeCard.offsetHeight}px`;
    count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;
    previousButton.disabled = visibleCards.length < 2;
    nextButton.disabled = visibleCards.length < 2;
  };

  const showCard = (index) => {
    activeIndex = (index + visibleCards.length) % visibleCards.length;
    updateCarousel();
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.skillFilter;
      visibleCards = skillCards.filter((card) => filter === "all" || card.dataset.skillCat === filter);
      if (!visibleCards.length) return;

      activeIndex = 0;
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-selected", String(isActive));
      });
      updateCarousel();
    });
  });

  previousButton.addEventListener("click", () => showCard(activeIndex - 1));
  nextButton.addEventListener("click", () => showCard(activeIndex + 1));
  window.addEventListener("resize", updateCarousel);
  updateCarousel();

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
      if (!document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        showCard(activeIndex + 1);
      }
    }, 4000);
  }
})();

/* ── Copy Email Helper ── */
document.querySelectorAll("[data-copy-email]").forEach(btn => {
  btn.addEventListener("click", async (e) => {
    e.preventDefault();
    const email = "andytshuta01@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      const originalText = btn.innerHTML;
      btn.innerHTML = `<i data-lucide="check" aria-hidden="true"></i> Copié !`;
      window.lucide?.createIcons();
      setTimeout(() => {
        btn.innerHTML = originalText;
        window.lucide?.createIcons();
      }, 2200);
    } catch(err) {}
  });
});

/* ── Electronic Scoreboard ── */
(function initScoreboard() {
  const stats = [
    { value: "8+",  label: "Ans d'expérience" },
    { value: "50+", label: "Clients satisfaits" },
    { value: "12",  label: "Récompenses"       },
  ];

  const sbValue  = document.getElementById("sb-value");
  const sbLabel  = document.getElementById("sb-label");
  const dots     = document.querySelectorAll(".sb-dot");
  const screen   = document.querySelector(".scoreboard-screen");

  if (!sbValue || !sbLabel) return;

  let current = 0;
  let timer   = null;

  function flipTo(idx) {
    if (idx === current) return;
    current = idx;

    // Update dots
    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));

    // Flip value out → update → flip in
    sbValue.classList.remove("flip-in");
    sbValue.classList.add("flip-out");
    sbLabel.classList.remove("flip-in");
    sbLabel.classList.add("flip-out");

    setTimeout(() => {
      sbValue.textContent = stats[idx].value;
      sbLabel.textContent = stats[idx].label;
      sbValue.classList.remove("flip-out");
      sbValue.classList.add("flip-in");
      sbLabel.classList.remove("flip-out");
      sbLabel.classList.add("flip-in");
    }, 350);
  }

  function next() {
    flipTo((current + 1) % stats.length);
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  // Dot click navigation
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.dataset.idx, 10);
      flipTo(idx);
      startTimer(); // reset timer on manual click
    });
  });

  // Pause on hover
  screen.addEventListener("mouseenter", () => clearInterval(timer));
  screen.addEventListener("mouseleave", () => startTimer());

  startTimer();
})();

/* ── Cover Splash Scroll Blur Effect ── */
(function initCoverScrollBlur() {
  const coverSplash = document.getElementById("cover-splash");
  if (!coverSplash) return;

  let ticking = false;

  function updateBlur() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 800;
    // La progression va de 0 (haut de page) à 1 (quand on atteint 70% de la hauteur de la cover)
    const progress = Math.min(1, Math.max(0, scrollY / (vh * 0.7)));
    // Le flou passe de 0px (photo claire et nette) à 24px (flou artistique)
    const blurAmount = (progress * 24).toFixed(1);

    coverSplash.style.setProperty("--cover-scroll", progress.toFixed(3));
    coverSplash.style.setProperty("--cover-blur", `${blurAmount}px`);

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateBlur);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateBlur, { passive: true });
  document.addEventListener("DOMContentLoaded", updateBlur);

  // Exécution immédiate : au départ la photo est 100% nette (0px flou)
  updateBlur();
})();
