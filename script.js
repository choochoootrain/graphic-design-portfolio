const PROJECTS = [
  {
    id: "makabayan-poster",
    title: "Makabayan, Makatao, at Makalikasan",
    category: "editorial",
    categoryLabel: "Editorial & Posters",
    client: "Values & Civic Advocacy Poster",
    tools: "Canva",
    image: "assets/portfolio/1.png",
    pdfUrl: null,
    rationale:
      "Built around a vintage cinema projector motif, radiating typographic beams spotlight core values—Compassion, Integrity, Service, Excellence, and Faith—across textured archival collage. Layered newspaper clippings and warm sepia-gold contrast ground the civic message in timeless editorial storytelling."
  },
  {
    id: "silong-poster",
    title: "SILONG — Umbrellas (1986) Analysis",
    category: "editorial",
    categoryLabel: "Editorial & Posters",
    client: "Filipino Art Criticism Poster",
    tools: "Canva",
    image: "assets/portfolio/12_1_Jeremiah_Ika-limang_Pangkat_Campanilla_Manabat, Chua, Ibe.png",
    pdfUrl: null,
    rationale:
      "Inspired by Benedicto Cabrera’s 1986 work Umbrellas, this poster pairs distressed display lettering with a stark chiaroscuro vignette to evoke collective shelter and resilience. The restrained dark framing allows the muted primary hues of the umbrellas to carry emotional weight."
  },
  {
    id: "scream-capstone-poster",
    title: "The S.C.R.E.A.M. System Research Poster",
    category: "editorial",
    categoryLabel: "Editorial & Posters",
    client: "Research Congress 2026 — Assumpta Technical High School",
    tools: "Canva",
    image: "assets/portfolio/12-1 Group 1 Capstone Poster.png",
    pdfUrl: null,
    rationale:
      "Designed to make an engineering capstone on a solar-powered emergency audio monitor scannable from across a congress hall. Directional chevrons, high-contrast navy cards, and structured data tables guide judges effortlessly from Introduction to Results and Discussion."
  },
  {
    id: "greenfluence-overview",
    title: "Clean, Dry, Segregate — Main Poster",
    category: "social",
    categoryLabel: "Social Media & Campaigns",
    client: "Holy Angel University NSTP — Greenfluence",
    tools: "Canva",
    image: "assets/portfolio/IMG_6463.PNG",
    pdfUrl: null,
    rationale:
      "Created as the anchor visual for an environmental advocacy feed, vibrant color-coded bins immediately distinguish Biodegradable, Recyclable, and Hazardous waste. Playful depth and bold tilted sans-serif typography keep sustainability messaging approachable for students."
  },
  {
    id: "greenfluence-pet-bottles",
    title: "PET Bottles Segregation Guide",
    category: "social",
    categoryLabel: "Social Media & Campaigns",
    client: "Holy Angel University NSTP — Greenfluence",
    tools: "Canva",
    image: "assets/portfolio/IMG_6464.PNG",
    pdfUrl: null,
    rationale:
      "A bilingual three-step visual guide (Clean, Dry, Segregate) structured into circular photo callouts and rounded instruction cards for rapid mobile reading. High-contrast forest green headers anchor each action so followers can skim the process in seconds."
  },
  {
    id: "greenfluence-five-types",
    title: "5-Category Recyclables Infographic",
    category: "social",
    categoryLabel: "Social Media & Campaigns",
    client: "Holy Angel University NSTP — Greenfluence",
    tools: "Canva",
    image: "assets/portfolio/IMG_6465.PNG",
    pdfUrl: null,
    rationale:
      "Organizes five household waste streams—Bote, Papel, Karton, Lata, and Sachet—into distinct color-coded modular cards with dashed-border detailing. A summary banner at the base reinforces why proper sorting matters without crowding the step-by-step instructions."
  },
  {
    id: "athletes-pubmat",
    title: "Goodluck 12-1 Athletes! Pubmat",
    category: "social",
    categoryLabel: "Social Media & Campaigns",
    client: "Section 12-1 Intramurals Campaign",
    tools: "Canva",
    image: "assets/portfolio/pubmat.png",
    pdfUrl: null,
    rationale:
      "Built for high-energy social sharing, bold varsity lettering in gold and crimson pops against a motion-blurred track-and-field backdrop. Diagonal composition and subtle texture add kinetic momentum befitting a competitive sports send-off."
  },
  {
    id: "drrr-presentation",
    title: "DRRR — Disaster Readiness Deck",
    category: "presentations",
    categoryLabel: "Presentations & Print",
    client: "Academic Visual Information Deck",
    tools: "Canva",
    image: "assets/portfolio/drrr-cover.svg",
    pdfUrl: "assets/portfolio/DRRR.pdf",
    driveUrl: "https://drive.google.com/file/d/1KAUqM39BTFO6bC1bRha83e6IVIzYFQUm/view",
    rationale:
      "A comprehensive multi-slide visual deck translating disaster preparedness protocols into clear, scannable layouts. Consistent typographic hierarchy and color-coded callouts keep critical safety steps legible during live presentations."
  },
  {
    id: "macapagal-presentation",
    title: "Diosdado Pangan Macapagal Deck",
    category: "presentations",
    categoryLabel: "Presentations & Print",
    client: "Philippine History Presentation System",
    tools: "Canva",
    image: "assets/portfolio/macapagal-cover.svg",
    pdfUrl: "assets/portfolio/Group2_Name_Diosdado-Pangan-Macapagal_Presentation.pdf",
    driveUrl: "https://drive.google.com/file/d/1_9DZm9nR8dsZUH3wr1kfvifC1GDpY3dp/view",
    rationale:
      "Pairs warm archival tones with structured editorial slide grids to chronicle the life and presidency of Diosdado Pangan Macapagal. Balanced image-to-text ratios ensure historical timelines and policy highlights remain engaging for viewers."
  }
];

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxMediaPane = document.getElementById("lightboxMediaPane");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxPdfWrap = document.getElementById("lightboxPdfWrap");
const lightboxPdfCanvas = document.getElementById("lightboxPdfCanvas");
const lightboxPdfStatus = document.getElementById("lightboxPdfStatus");
const lightboxPdfPrev = document.getElementById("lightboxPdfPrev");
const lightboxPdfNext = document.getElementById("lightboxPdfNext");
const lightboxPdfPageInfo = document.getElementById("lightboxPdfPageInfo");
const lightboxZoomBtn = document.getElementById("lightboxZoomBtn");
const lightboxFullLink = document.getElementById("lightboxFullLink");
const lightboxDriveLink = document.getElementById("lightboxDriveLink");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClient = document.getElementById("lightboxClient");
const lightboxTools = document.getElementById("lightboxTools");
const lightboxRationale = document.getElementById("lightboxRationale");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let visibleProjects = [...PROJECTS];
let currentIndex = 0;
let isZoomed = false;
let currentPdfDoc = null;
let currentPdfPage = 1;

if (window.pdfjsLib) {
  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

function renderGallery(filter) {
  visibleProjects =
    filter === "all" ? [...PROJECTS] : PROJECTS.filter((p) => p.category === filter);

  galleryGrid.innerHTML = visibleProjects
    .map(
      (project, index) => `
      <article class="project-card" tabindex="0" data-index="${index}" aria-label="View ${project.title}">
        <div class="project-thumb">
          <img
            src="${project.image}"
            alt="${project.title}"
            loading="lazy"
            decoding="async"
          />
          ${project.pdfUrl ? '<span class="project-overlay-tag">PDF DECK</span>' : ""}
        </div>
        <div class="project-body">
          <span class="project-cat">${project.categoryLabel}</span>
          <h3 class="project-title">${project.title}</h3>
        </div>
      </article>
    `
    )
    .join("");
}

function resetZoom() {
  isZoomed = false;
  lightboxImage.classList.remove("is-zoomed");
  lightboxZoomBtn.textContent = "Zoom In (1.8×)";
}

function toggleZoom() {
  isZoomed = !isZoomed;
  lightboxImage.classList.toggle("is-zoomed", isZoomed);
  lightboxZoomBtn.textContent = isZoomed ? "Reset Zoom (1×)" : "Zoom In (1.8×)";
}

async function renderPdfPage(pageNum) {
  if (!currentPdfDoc) return;
  currentPdfPage = Math.max(1, Math.min(pageNum, currentPdfDoc.numPages));
  lightboxPdfPageInfo.textContent = `Page ${currentPdfPage} / ${currentPdfDoc.numPages}`;
  lightboxPdfPrev.disabled = currentPdfPage <= 1;
  lightboxPdfNext.disabled = currentPdfPage >= currentPdfDoc.numPages;

  const page = await currentPdfDoc.getPage(currentPdfPage);
  const viewport = page.getViewport({ scale: 1.5 });
  const ctx = lightboxPdfCanvas.getContext("2d");
  lightboxPdfCanvas.width = viewport.width;
  lightboxPdfCanvas.height = viewport.height;
  await page.render({ canvasContext: ctx, viewport }).promise;
}

async function loadPdfInLightbox(pdfUrl) {
  currentPdfDoc = null;
  currentPdfPage = 1;
  lightboxPdfStatus.textContent = "Loading presentation slides…";
  lightboxPdfPageInfo.textContent = "Loading…";

  if (!window.pdfjsLib) {
    lightboxPdfStatus.textContent =
      "Use 'Open Full PDF' or 'Open in Drive' below to view the presentation.";
    return;
  }

  try {
    currentPdfDoc = await window.pdfjsLib.getDocument(pdfUrl).promise;
    lightboxPdfStatus.textContent = "";
    await renderPdfPage(1);
  } catch (err) {
    lightboxPdfStatus.textContent =
      "Could not render inline preview. Click 'Open Full PDF' or 'Open in Drive' below.";
  }
}

function openLightbox(index) {
  currentIndex = (index + visibleProjects.length) % visibleProjects.length;
  const project = visibleProjects[currentIndex];
  if (!project) return;

  resetZoom();
  lightboxCategory.textContent = project.categoryLabel;
  lightboxTitle.textContent = project.title;
  lightboxClient.textContent = project.client;
  lightboxTools.textContent = project.tools;
  lightboxRationale.textContent = project.rationale;

  if (project.pdfUrl) {
    lightboxImage.hidden = true;
    lightboxPdfWrap.hidden = false;
    lightboxPdfPrev.hidden = false;
    lightboxPdfNext.hidden = false;
    lightboxPdfPageInfo.hidden = false;
    lightboxZoomBtn.hidden = true;
    lightboxFullLink.href = project.pdfUrl;
    lightboxFullLink.textContent = "Open Full PDF ↗";
    if (project.driveUrl) {
      lightboxDriveLink.hidden = false;
      lightboxDriveLink.href = project.driveUrl;
    } else {
      lightboxDriveLink.hidden = true;
    }
    loadPdfInLightbox(project.pdfUrl);
  } else {
    lightboxPdfWrap.hidden = true;
    lightboxPdfPrev.hidden = true;
    lightboxPdfNext.hidden = true;
    lightboxPdfPageInfo.hidden = true;
    lightboxDriveLink.hidden = true;
    lightboxImage.hidden = false;
    lightboxImage.src = project.image;
    lightboxImage.alt = project.title;
    lightboxZoomBtn.hidden = false;
    lightboxFullLink.href = project.image;
    lightboxFullLink.textContent = "Open Full Resolution ↗";
  }

  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  currentPdfDoc = null;
  resetZoom();
  document.body.style.overflow = "";
}

// Filter interactions
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderGallery(btn.dataset.filter);
  });
});

// Card click & keyboard open
galleryGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  openLightbox(Number(card.dataset.index));
});

galleryGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".project-card");
    if (!card) return;
    e.preventDefault();
    openLightbox(Number(card.dataset.index));
  }
});

// Lightbox controls & zoom
lightboxPdfPrev.addEventListener("click", () => renderPdfPage(currentPdfPage - 1));
lightboxPdfNext.addEventListener("click", () => renderPdfPage(currentPdfPage + 1));
lightboxZoomBtn.addEventListener("click", toggleZoom);
lightboxImage.addEventListener("click", toggleZoom);
lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => openLightbox(currentIndex - 1));
lightboxNext.addEventListener("click", () => openLightbox(currentIndex + 1));

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
  if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
});

// Theme toggle (light #FAFAFA default, #121212 dark mode)
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  if (nextTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  localStorage.setItem("portfolio-theme", nextTheme);
});

// Mobile menu drawer
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = !mobileDrawer.hidden;
  mobileDrawer.hidden = isOpen;
  mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});

mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Contact form handling
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const details = document.getElementById("contactDetails").value.trim();

  if (!name || !email || !details) {
    formStatus.textContent = "Please fill in your name, email, and project details.";
    return;
  }

  formStatus.textContent = `Thank you, ${name}! Your message is ready — reach out anytime at shobechua50@gmail.com.`;
  contactForm.reset();
});

// Initialize footer year and gallery
document.getElementById("currentYear").textContent = new Date().getFullYear();
renderGallery("all");
