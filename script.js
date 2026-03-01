const projects = [
  {
    title: "Sistema de Gestion de Turnos medicos",
    description:
      "Sistema web para gestion de turnos medicos en una clinica, con reservas y disponibilidad en tiempo real para pacientes, medicos y administracion.",
    stack: ["Blade", "PHP"],
    repo: "https://github.com/JoaPerusia/clinica-mj-codigo.git",
    images: [
      "assets/proyectos/clinica-1.png",
      "assets/proyectos/clinica-2.png",
      "assets/proyectos/clinica-3.png",
      "assets/proyectos/clinica-4.png",
      "assets/proyectos/clinica-5.png"
    ],
    status: "Finalizado (con mejoras futuras)",
    role: "Individual"
  },
  {
    title: "Maqueta concesionaria Perassi Multimarcas",
    description:
      "Sitio web responsive. Maqueta utilizada para presentar a posible cliente e implementarla como canal de ventas.",
    stack: ["HTML", "CSS", "JS"],
    repo: "https://github.com/JoaPerusia/Maqueta-Perassi-Multimarcas.git",
    live: "https://joaperusia.github.io/Maqueta-Perassi-Multimarcas/index.html",
    images: [
      "assets/proyectos/perassi-maqueta-1.png",
      "assets/proyectos/perassi-maqueta-2.png",
      "assets/proyectos/perassi-maqueta-3.png",
      "assets/proyectos/perassi-maqueta-4.png",
      "assets/proyectos/perassi-maqueta-5.png"
    ],
    status: "Finalizado",
    role: "Individual"
  },
  {
    title: "NBA - Power BI Data Analytics",
    description:
      "Proyecto final de Data Analytics (Coderhouse): recoleccion y limpieza de datasets para analizar si el factor localia mejora el rendimiento en la NBA.",
    stack: ["Power BI", "Excel", "Draw.io"],
    repo: "https://github.com/JoaPerusia/NBA-PowerBI-Coderhouse.git",
    images: [
      "assets/proyectos/nba-1.png",
      "assets/proyectos/nba-2.png",
      "assets/proyectos/nba-3.png",
      "assets/proyectos/nba-4.png",
      "assets/proyectos/nba-5.png"
    ],
    status: "Finalizado",
    role: "Individual"
  }
];

const projectList = document.getElementById("project-list");
const year = document.getElementById("year");
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
const navLinks = nav ? nav.querySelectorAll("a") : [];

let galleryModal = null;
let galleryImage = null;
let galleryCaption = null;
let galleryPrev = null;
let galleryNext = null;
let galleryTitle = null;
let galleryDots = null;
let activeGallery = null;

function renderProjects() {
  if (!projectList) return;

  projectList.innerHTML = projects
    .map((project, index) => {
      const tags = project.stack.map((item) => `<span class="tag">${item}</span>`).join("");
      const hasExtraImages = project.images.length > 1;

      return `
        <article class="project-card">
          <img class="project-thumb" src="${project.images[0]}" alt="Captura principal de ${project.title}" loading="lazy" />
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <p class="project-meta"><strong>Estado:</strong> ${project.status} <span aria-hidden="true">|</span> <strong>Rol:</strong> ${project.role}</p>
          <div class="tags">${tags}</div>
          <div class="project-links">
            ${
              hasExtraImages
                ? `<button type="button" class="project-gallery-btn" data-project-index="${index}" aria-label="Ver capturas de ${project.title}">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"></rect>
                      <circle cx="9" cy="10" r="1.3" fill="currentColor"></circle>
                      <path d="M4.5 16l4.2-4.2c.45-.45 1.18-.45 1.63 0L13 14.4c.45.45 1.18.45 1.63 0l1.2-1.2c.45-.45 1.18-.45 1.63 0l2.04 2.04" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                  </button>`
                : ""
            }
            ${
              project.live
                ? `<a class="project-code-link" href="${project.live}" target="_blank" rel="noopener noreferrer" aria-label="Ver la pagina del proyecto: ${project.title}" title="Ver la pagina">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"></circle>
                      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"></path>
                    </svg>
                  </a>`
                : ""
            }
            <a class="project-code-link" href="${project.repo}" target="_blank" rel="noopener noreferrer" aria-label="Ver codigo en GitHub: ${project.title}">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path fill="currentColor" d="M12 .5C5.65.5.5 5.7.5 12.12c0 5.14 3.3 9.5 7.88 11.03.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.71-3.88-1.56-3.88-1.56-.52-1.35-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.09 1.77 1.21 1.77 1.21 1.03 1.8 2.7 1.28 3.36.98.1-.76.4-1.28.73-1.57-2.56-.3-5.25-1.3-5.25-5.8 0-1.28.45-2.33 1.2-3.15-.12-.3-.52-1.52.11-3.17 0 0 .98-.32 3.2 1.2a10.9 10.9 0 0 1 5.82 0c2.2-1.52 3.18-1.2 3.18-1.2.64 1.65.24 2.87.12 3.17.75.82 1.2 1.87 1.2 3.15 0 4.52-2.7 5.5-5.28 5.8.42.37.8 1.08.8 2.18 0 1.58-.02 2.85-.02 3.23 0 .3.2.67.8.56A11.66 11.66 0 0 0 23.5 12.1C23.5 5.7 18.35.5 12 .5Z"/>
              </svg>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  setupProjectGallery();
}

function createGalleryModal() {
  if (galleryModal) return;

  galleryModal = document.createElement("div");
  galleryModal.className = "gallery-modal";
  galleryModal.setAttribute("aria-hidden", "true");
  galleryModal.innerHTML = `
    <div class="gallery-dialog" role="dialog" aria-modal="true" aria-label="Galeria de capturas">
      <button type="button" class="gallery-close" aria-label="Cerrar galeria">&times;</button>
      <p class="gallery-title"></p>
      <div class="gallery-stage">
        <button type="button" class="gallery-arrow gallery-prev" aria-label="Captura anterior">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </button>
        <img class="gallery-image" alt="" />
        <button type="button" class="gallery-arrow gallery-next" aria-label="Siguiente captura">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </button>
      </div>
      <p class="gallery-caption"></p>
      <div class="gallery-dots" role="tablist" aria-label="Navegacion de capturas"></div>
    </div>
  `;

  document.body.appendChild(galleryModal);

  galleryImage = galleryModal.querySelector(".gallery-image");
  galleryCaption = galleryModal.querySelector(".gallery-caption");
  galleryPrev = galleryModal.querySelector(".gallery-prev");
  galleryNext = galleryModal.querySelector(".gallery-next");
  galleryTitle = galleryModal.querySelector(".gallery-title");
  galleryDots = galleryModal.querySelector(".gallery-dots");

  galleryModal.querySelector(".gallery-close")?.addEventListener("click", closeGallery);
  galleryModal.addEventListener("click", (event) => {
    if (event.target === galleryModal) closeGallery();
  });
  galleryPrev?.addEventListener("click", () => moveGallery(-1));
  galleryNext?.addEventListener("click", () => moveGallery(1));

  document.addEventListener("keydown", (event) => {
    if (!activeGallery) return;
    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowLeft") moveGallery(-1);
    if (event.key === "ArrowRight") moveGallery(1);
  });
}

function updateGalleryView() {
  if (!activeGallery || !galleryImage || !galleryCaption || !galleryTitle || !galleryDots) return;
  const { project, index } = activeGallery;
  const imagePath = project.images[index];
  galleryImage.src = imagePath;
  galleryImage.alt = `Captura ${index + 1} de ${project.title}`;
  galleryTitle.textContent = project.title;
  galleryCaption.textContent = `${index + 1} / ${project.images.length}`;
  galleryDots.innerHTML = project.images
    .map(
      (_, dotIndex) =>
        `<button type="button" class="gallery-dot${dotIndex === index ? " is-active" : ""}" data-dot-index="${dotIndex}" aria-label="Ir a captura ${dotIndex + 1}" aria-selected="${dotIndex === index}"></button>`
    )
    .join("");

  galleryDots.querySelectorAll(".gallery-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      if (!activeGallery) return;
      const dotIndex = Number(dot.getAttribute("data-dot-index"));
      activeGallery.index = dotIndex;
      updateGalleryView();
    });
  });
}

function openGallery(projectIndex) {
  const project = projects[projectIndex];
  if (!project || project.images.length < 2) return;

  createGalleryModal();
  activeGallery = { project, index: 0 };
  galleryModal?.classList.add("is-open");
  galleryModal?.setAttribute("aria-hidden", "false");
  updateGalleryView();
}

function closeGallery() {
  activeGallery = null;
  galleryModal?.classList.remove("is-open");
  galleryModal?.setAttribute("aria-hidden", "true");
}

function moveGallery(step) {
  if (!activeGallery) return;
  const total = activeGallery.project.images.length;
  activeGallery.index = (activeGallery.index + step + total) % total;
  updateGalleryView();
}

function setupProjectGallery() {
  if (!projectList) return;

  const buttons = projectList.querySelectorAll(".project-gallery-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const projectIndex = Number(button.getAttribute("data-project-index"));
      openGallery(projectIndex);
    });
  });
}

function setCurrentYear() {
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

function setupMenu() {
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveNavByPage() {
  if (!navLinks.length) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === currentPage;
    link.classList.toggle("is-active", isActive);
  });
}

renderProjects();
setCurrentYear();
setupMenu();
setupActiveNavByPage();
