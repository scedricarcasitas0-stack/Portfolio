// Add portfolio entries to the matching array below.

const quizzes = [
  {
    title: "Quiz 1: Emerging technologies",
    date: "October 8, 2026",
    score: "20/20",
    images: [
      { src: "quiz1.png", alt: "Quiz 1: Emerging technologies" }
    ]
  },
  {
    title: "Quiz 2: Requirements Analysis and Unified Modeling Language",
    date: "October 8, 2026",
    score: "19/20",
    images: [
      { src: "quiz2.png", alt: "Quiz 2: Requirements Analysis and Unified Modeling Language" }
    ]
  },
  {
    title: "Quiz 3: The SOLID Principles",
     date: "October 8, 2026",
    score: "19/20",
    images: [
      { src: "quiz3.png", alt: "Quiz 3: The SOLID Principles" }
    ]
  },
  {
    title: "Quiz 4: Software Review and Inspection",
    date: "November 29, 2026",
    score: "18/20",
    images: [
      { src: "quiz4.png", alt: "Quiz 4: Software Review and Inspection" }
    ]
  },
  {
    title: "Quiz 5: Advanced Software Architecture and Design Principles",
    date: "November 29, 2026",
    score: "20/20",
    images: [
      { src: "quiz5.png", alt: "Quiz 5: Advanced Software Architecture and Design Principles" }
    ]
  },
  {
    title:
      "Long Quiz: Emerging Technologies, Requirements Analysis and Unified Modeling Language, The SOLID Principles",
    date: "October 8, 2026",
    score: "41/45",
    images: [
      { src: "LongQuiz.png", alt: "Long Quiz" }
    ]
  }
];

const activities = [
  {
    title: "Emerging Technology Comprehensive Report",
    subject: "",
    date: "September 11, 2026",
    description: "Module: Activity 1.",
    files: [
      {
        name: "Emerging Technology Comprehensive Report.pdf",
        type: "PDF",
        url: "./Emerging%20Technology%20Comprehensive%20Report.pdf"
      }
    ],
    images: []
  },
  {
    title: "Comprehensive Interview Guide for Emerging Technologies",
    subject: "",
    date: "September 11, 2026",
    description: "Module: Activity 2.",
    files: [
      {
        name: "Comprehensive_Interview_Guide _for_Emerging_Technologies.pdf",
        type: "PDF",
        url: "./Comprehensive_Interview_Guide%20_for_Emerging_Technologies.pdf"
      }
    ],
    images: []
  },
  {
    title: "Human-Computer Interaction Fundamentals",
    date: "November 13, 2026",
    description: "Certificate: 1",
    images: [
      { src: "TOPIC1-thumb.png", alt: "Human-Computer Interaction Fundamentals certificate" }
    ]
  },
  {
    title: "Design Thinking: Designing for People",
    date: "November 13, 2026",
    description: "Certificate: 2",
    images: [
      { src: "TOPIC2-thumb.png", alt: "Design Thinking: Designing for People certificate" }
    ]
  },
  {
    title: "Evaluating User Satisfaction Through Usability Testing",
    date: "November 13, 2026",
    description: "Certificate: 3",
    images: [
      { src: "TOPIC3-thumb.png", alt: "Evaluating User Satisfaction Through Usability Testing certificate" }
    ]
  },
  {
    title: "Neurolinguistic HCI in Higher Education",
    date: "November 13, 2026",
    description: "Certificate: 4",
    images: [
      { src: "TOPIC4-thumb.png", alt: "Neurolinguistic HCI in Higher Education certificate" }
    ]
  },
  {
    title: "Common Algorithm Design Strategies",
    date: "November 20, 2026",
    description: "Certificate: 5",
    images: [
      { src: "TOPIC5-thumb.png", alt: "Common Algorithm Design Strategies certificate" }
    ]
  },
  {
    title: "Measuring Algorithm Performance and Efficiency & Optimizing Code for Better Performance",
    date: "November 20, 2026",
    description: "Certificate: 6",
    images: [
      {
        src: "TOPIC6-thumb.png",
        alt: "Measuring Algorithm Performance and Efficiency & Optimizing Code for Better Performance certificate"
      }
    ]
  },
  {
    title: "Performance Real-World Applications of Algorithms in Everyday Technology",
    date: "November 20, 2026",
    description: "Certificate: 7",
    images: [
      { src: "TOPIC7-thumb.png", alt: "Performance Real-World Applications of Algorithms in Everyday Technology certificate" }
    ]
  },
  {
    title: "Graph Algorithms for Network Optimization: Theory and Applications",
    date: "November 20, 2026",
    description: "Certificate: 8",
    images: [
      { src: "TOPIC8-thumb.png", alt: "Graph Algorithms for Network Optimization: Theory and Applications certificate" }
    ]
  }
];

const others = [
  {
    title: "Midterm Exam: Application Development and Emerging Technologies",
    date: "October 9, 2026 ",
    score: "64+10/70",
    images: [
      { src: "MidtermExamThumbnail.png", fullSrc: "MidtermExam.png", alt: "Midterm Exam" }
    ]
  }
];

// Build entry cards and PDF attachment previews.
function createCard(entry, variant = "") {
  const card = document.createElement("article");
  card.className = variant ? `card card-${variant}` : "card";

  const head = document.createElement("div");
  head.className = "card-head";

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = entry.title;

  const date = document.createElement("span");
  date.className = "card-date";
  date.textContent = entry.date;

  head.appendChild(title);
  head.appendChild(date);
  card.appendChild(head);

  if (entry.score) {
    const score = document.createElement("span");
    score.className = "card-subject";
    score.textContent = `Score: ${entry.score}`;
    card.appendChild(score);
  }

  if (entry.subject) {
    const subject = document.createElement("span");
    subject.className = "card-subject";
    subject.textContent = entry.type ? `${entry.type} · ${entry.subject}` : entry.subject;
    card.appendChild(subject);
  }

  if (entry.description) {
    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = entry.description;
    card.appendChild(desc);
  }

  if (entry.images && entry.images.length) {
    const thumbRow = document.createElement("div");
    thumbRow.className = "thumb-row";
    entry.images.forEach((img) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `View larger image: ${img.alt}`);
      const thumb = document.createElement("img");
      thumb.src = img.src;
      thumb.alt = img.alt;
      if (variant === "quiz" || variant === "exam" || variant === "activity") {
        thumb.className = "record-thumb";
      }
      btn.appendChild(thumb);

      const viewLabel = document.createElement("span");
      viewLabel.className = "thumb-view-label";
      viewLabel.textContent = "View image";
      viewLabel.setAttribute("aria-hidden", "true");
      btn.appendChild(viewLabel);

      btn.addEventListener("click", () => {
        const target = img.fullSrc || img.src;
        if (/\.pdf$/i.test(target)) {
          window.open(target, "_blank", "noopener");
        } else {
          openLightbox(target, img.alt);
        }
      });
      thumbRow.appendChild(btn);
    });
    card.appendChild(thumbRow);
  }

  if (entry.files && entry.files.length) {
    const pdfAttachments = variant === "activity"
      ? entry.files.filter((file) => (file.type || "").toUpperCase() === "PDF")
      : [];
    const otherFiles = entry.files.filter((file) => !pdfAttachments.includes(file));

    if (pdfAttachments.length) {
      const attachmentList = document.createElement("div");
      attachmentList.className = "pdf-attachment-list";
      pdfAttachments.forEach((file) => attachmentList.appendChild(createPdfAttachmentCard(file)));
      card.appendChild(attachmentList);
    }

    if (otherFiles.length) {
      const list = document.createElement("ul");
      list.className = "file-list";
      otherFiles.forEach((file) => {
        const item = document.createElement("li");
        item.className = "file-item";

        const type = document.createElement("span");
        type.className = "file-type";
        type.textContent = file.type;

        const link = document.createElement("a");
        link.href = file.url;
        link.textContent = file.name;
        link.target = "_blank";
        link.rel = "noopener";

        item.appendChild(type);
        item.appendChild(link);
        list.appendChild(item);
      });
      card.appendChild(list);
    }
  }

  return card;
}

function createPdfAttachmentCard(file) {
  const attachment = document.createElement("button");
  attachment.type = "button";
  attachment.className = "pdf-attachment-card";
  attachment.setAttribute("aria-label", `Preview PDF: ${file.name}`);
  attachment.title = file.name;

  const preview = document.createElement("span");
  preview.className = "pdf-attachment-preview";

  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 240;
  canvas.setAttribute("aria-hidden", "true");

  const status = document.createElement("span");
  status.className = "pdf-thumbnail-status";
  status.textContent = "Loading preview";
  preview.append(canvas, status);

  const details = document.createElement("span");
  details.className = "pdf-attachment-details";

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-file-pdf pdf-attachment-icon";
  icon.setAttribute("aria-hidden", "true");

  const name = document.createElement("span");
  name.className = "pdf-attachment-name";
  name.textContent = file.name;

  const type = document.createElement("span");
  type.className = "pdf-attachment-type";
  type.textContent = "PDF";

  details.append(icon, name, type);
  attachment.append(preview, details);
  attachment.addEventListener("click", () => openPdfViewer(file));
  renderPdfThumbnail(file.url, canvas, status);

  return attachment;
}

function renderSection(entries, containerId, variant = "") {
  const container = document.getElementById(containerId);
  if (!container) return;
  entries.forEach((entry) => container.appendChild(createCard(entry, variant)));
}

function quizThumb(selector, opts = {}) {
  const o = Object.assign({
    height: 200,
    visibleFraction: 800 / 1200,
    radius: 10,
    blur: 12,
    cardColor: "25,25,25",
    fadeStart: 0.75
  }, opts);

  document.querySelectorAll(selector).forEach((img) => {
    const box = document.createElement("div");
    Object.assign(box.style, {
      position: "relative",
      width: "100%",
      height: `${o.height}px`,
      overflow: "hidden",
      borderRadius: `${o.radius}px`,
      border: "1px solid #2a2a2a"
    });
    img.parentNode.insertBefore(box, img);
    box.appendChild(img);

    Object.assign(img.style, {
      position: "absolute",
      top: "0",
      left: "0",
      width: `${100 / o.visibleFraction}%`,
      height: "auto",
      maxWidth: "none",
      display: "block"
    });

    const blur = document.createElement("div");
    const mask = `linear-gradient(to bottom, transparent 0%, #000 ${o.fadeStart * 100}%)`;
    Object.assign(blur.style, {
      position: "absolute",
      left: "0",
      right: "0",
      bottom: "0",
      top: "42%",
      pointerEvents: "none",
      backdropFilter: `blur(${o.blur}px)`,
      WebkitBackdropFilter: `blur(${o.blur}px)`,
      background: `linear-gradient(to bottom, rgba(${o.cardColor},.35) 0%, rgb(${o.cardColor}) 100%)`,
      WebkitMaskImage: mask,
      maskImage: mask
    });
    box.appendChild(blur);
  });
}

// Reuse loaded documents and thumbnails across attachment cards.
const pdfDocumentCache = new Map();
const pdfThumbnailCache = new Map();
const pdfThumbnailStoragePrefix = "portfolio-pdf-thumbnail-v1:";

function getPdfDocument(url) {
  if (!window.pdfjsLib) {
    return Promise.reject(new Error("PDF.js could not be loaded."));
  }

  if (!pdfDocumentCache.has(url)) {
    const loadingTask = window.pdfjsLib.getDocument(url);
    const documentPromise = loadingTask.promise;
    pdfDocumentCache.set(url, documentPromise);
    documentPromise.catch(() => pdfDocumentCache.delete(url));
  }

  return pdfDocumentCache.get(url);
}

function readPdfThumbnailCache(url) {
  if (pdfThumbnailCache.has(url)) return pdfThumbnailCache.get(url);

  try {
    const cached = sessionStorage.getItem(pdfThumbnailStoragePrefix + url);
    if (cached) pdfThumbnailCache.set(url, cached);
    return cached;
  } catch (error) {
    console.warn("PDF thumbnail cache could not be read.", error);
    return null;
  }
}

function writePdfThumbnailCache(url, dataUrl) {
  pdfThumbnailCache.set(url, dataUrl);

  try {
    sessionStorage.setItem(pdfThumbnailStoragePrefix + url, dataUrl);
  } catch (error) {
    console.warn("PDF thumbnail could not be saved to the session cache.", error);
  }
}

function drawThumbnailDataUrl(canvas, dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const context = canvas.getContext("2d");
      if (!context) {
        reject(new Error("Canvas is unavailable for the PDF thumbnail."));
        return;
      }

      const scale = Math.min(canvas.width / image.width, canvas.height / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      resolve();
    };
    image.onerror = () => reject(new Error("Cached PDF thumbnail could not be decoded."));
    image.src = dataUrl;
  });
}

async function renderPdfThumbnail(url, canvas, status) {
  const cached = readPdfThumbnailCache(url);
  if (cached) {
    try {
      await drawThumbnailDataUrl(canvas, cached);
      status.hidden = true;
      return;
    } catch (error) {
      console.warn("Cached PDF thumbnail is invalid; rendering a new preview.", error);
      pdfThumbnailCache.delete(url);
      try {
        sessionStorage.removeItem(pdfThumbnailStoragePrefix + url);
      } catch (storageError) {
        console.warn("Invalid PDF thumbnail could not be removed from the session cache.", storageError);
      }
    }
  }

  try {
    const pdf = await getPdfDocument(url);
    const page = await pdf.getPage(1);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(canvas.width / baseViewport.width, canvas.height / baseViewport.height);
    const viewport = page.getViewport({ scale });
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is unavailable for the PDF thumbnail.");

    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    const renderTask = page.render({
      canvasContext: context,
      viewport,
      transform: [1, 0, 0, 1, (canvas.width - viewport.width) / 2, (canvas.height - viewport.height) / 2],
      background: "#fff"
    });
    await renderTask.promise;
    writePdfThumbnailCache(url, canvas.toDataURL("image/png"));
    status.hidden = true;
  } catch (error) {
    console.error(`Couldn't render the first-page preview for ${url}.`, error);
    status.textContent = "Preview unavailable";
  }
}

// Render each section, then apply the wide preview treatment where needed.
renderSection(quizzes, "quizzesGrid", "quiz");
quizThumb(".card-quiz .record-thumb", { height: 200 });

renderSection(activities, "activitiesGrid", "activity");
quizThumb(".card-activity .record-thumb", { height: 200 });

renderSection(others, "othersGrid", "exam");
quizThumb(".card-exam .record-thumb", { height: 200 });

// Image and PDF viewer state and interactions.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const pdfViewer = document.getElementById("pdfViewer");
const pdfViewerTitle = document.getElementById("pdfViewerTitle");
const pdfDownload = document.getElementById("pdfDownload");
const pdfOpenNewTab = document.getElementById("pdfOpenNewTab");
const pdfViewerClose = document.getElementById("pdfViewerClose");
const pdfZoomOut = document.getElementById("pdfZoomOut");
const pdfZoomIn = document.getElementById("pdfZoomIn");
const pdfZoomLevel = document.getElementById("pdfZoomLevel");
const pdfPageIndicator = document.getElementById("pdfPageIndicator");
const pdfViewerLoading = document.getElementById("pdfViewerLoading");
const pdfViewerError = document.getElementById("pdfViewerError");
const pdfFallbackDownload = document.getElementById("pdfFallbackDownload");
const pdfPageContainer = document.getElementById("pdfPageContainer");
let activePdfDocument = null;
let activePdfUrl = "";
let activePdfRenderTasks = [];
let pdfRenderGeneration = 0;
let pdfViewerZoom = 1;
let pdfViewerBaseScale = 1;
let pdfCurrentPage = 1;
let pdfScrollbarHideTimer = 0;

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

function showPdfViewerLoading(message = "Loading PDF...", hidePages = true) {
  pdfViewerLoading.querySelector("span:last-child").textContent = message;
  pdfViewerLoading.hidden = false;
  pdfViewerError.hidden = true;
  pdfPageContainer.hidden = hidePages;
}

function showPdfViewerError(error) {
  console.error("PDF preview failed.", error);
  pdfViewerLoading.hidden = true;
  pdfViewerError.hidden = false;
  pdfPageContainer.hidden = true;
  pdfZoomOut.disabled = true;
  pdfZoomIn.disabled = true;
  pdfPageIndicator.textContent = "Preview unavailable";
}

function cancelActivePdfRenderTasks() {
  activePdfRenderTasks.forEach((task) => task.cancel());
  activePdfRenderTasks = [];
}

function getVisiblePdfPageNumber() {
  const pages = pdfPageContainer.querySelectorAll(".pdf-page");
  if (!pages.length) return 1;

  const containerRect = pdfPageContainer.getBoundingClientRect();
  const targetY = containerRect.top + Math.min(100, containerRect.height / 3);
  let visiblePage = 1;
  pages.forEach((page) => {
    if (page.getBoundingClientRect().top <= targetY) {
      visiblePage = Number(page.dataset.pageNumber);
    }
  });
  return visiblePage;
}

function updatePdfPageIndicator() {
  if (!activePdfDocument) return;
  pdfCurrentPage = getVisiblePdfPageNumber();
  pdfPageIndicator.textContent = `Page ${pdfCurrentPage} of ${activePdfDocument.numPages}`;
}

async function renderPdfPages(pdf) {
  cancelActivePdfRenderTasks();
  // Ignore stale work when the viewer closes or a newer zoom render starts.
  const generation = ++pdfRenderGeneration;
  const pageToRestore = getVisiblePdfPageNumber();
  pdfPageContainer.replaceChildren();
  pdfViewerError.hidden = true;
  showPdfViewerLoading("Rendering PDF pages...", false);

  const firstPage = await pdf.getPage(1);
  if (generation !== pdfRenderGeneration) return;

  const baseViewport = firstPage.getViewport({ scale: 1 });
  const availableWidth = Math.max(pdfPageContainer.clientWidth - 48, 240);
  pdfViewerBaseScale = Math.min(1.5, availableWidth / baseViewport.width);

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    if (generation !== pdfRenderGeneration) return;

    const page = pageNumber === 1 ? firstPage : await pdf.getPage(pageNumber);
    if (generation !== pdfRenderGeneration) return;

    const viewport = page.getViewport({ scale: pdfViewerBaseScale * pdfViewerZoom });
    const outputScale = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width * outputScale);
    canvas.height = Math.ceil(viewport.height * outputScale);
    canvas.style.width = `${viewport.width}px`;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `Page ${pageNumber}`);

    const pageElement = document.createElement("div");
    pageElement.className = "pdf-page";
    pageElement.dataset.pageNumber = String(pageNumber);
    pageElement.appendChild(canvas);
    pdfPageContainer.appendChild(pageElement);

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Canvas is unavailable for rendering PDF pages.");

    const renderTask = page.render({
      canvasContext: context,
      viewport,
      transform: outputScale === 1 ? null : [outputScale, 0, 0, outputScale],
      background: "#fff"
    });
    activePdfRenderTasks.push(renderTask);

    try {
      await renderTask.promise;
    } catch (error) {
      if (generation !== pdfRenderGeneration || error.name === "RenderingCancelledException") return;
      throw error;
    } finally {
      activePdfRenderTasks = activePdfRenderTasks.filter((task) => task !== renderTask);
    }
  }

  if (generation !== pdfRenderGeneration) return;
  pdfViewerLoading.hidden = true;
  pdfPageContainer.hidden = false;
  pdfZoomOut.disabled = pdfViewerZoom <= 0.5;
  pdfZoomIn.disabled = pdfViewerZoom >= 2.5;
  pdfZoomLevel.textContent = `${Math.round(pdfViewerZoom * 100)}%`;
  pdfPageIndicator.textContent = `Page ${pageToRestore} of ${pdf.numPages}`;
  pdfCurrentPage = pageToRestore;

  const pageToScrollTo = pdfPageContainer.querySelector(`[data-page-number="${pageToRestore}"]`);
  if (pageToScrollTo) pageToScrollTo.scrollIntoView({ block: "start" });
}

async function openPdfViewer(file) {
  activePdfUrl = file.url;
  activePdfDocument = null;
  pdfViewerTitle.textContent = file.name;
  pdfDownload.href = file.url;
  pdfDownload.download = file.name;
  pdfOpenNewTab.href = file.url;
  pdfFallbackDownload.href = file.url;
  pdfFallbackDownload.download = file.name;
  pdfViewerZoom = 1;
  pdfZoomLevel.textContent = "100%";
  pdfPageIndicator.textContent = "Page 0 of 0";
  pdfZoomOut.disabled = true;
  pdfZoomIn.disabled = true;
  pdfPageContainer.replaceChildren();
  cancelActivePdfRenderTasks();
  pdfRenderGeneration += 1;
  showPdfViewerLoading();
  if (!pdfViewer.open) pdfViewer.showModal();

  try {
    const pdf = await getPdfDocument(file.url);
    if (!pdfViewer.open || activePdfUrl !== file.url) return;
    activePdfDocument = pdf;
    pdfPageIndicator.textContent = `Page 1 of ${pdf.numPages}`;
    await renderPdfPages(pdf);
  } catch (error) {
    if (pdfViewer.open && activePdfUrl === file.url) showPdfViewerError(error);
  }
}

function changePdfZoom(change) {
  if (!activePdfDocument) return;

  pdfViewerZoom = Math.min(2.5, Math.max(0.5, pdfViewerZoom + change));
  pdfZoomLevel.textContent = `${Math.round(pdfViewerZoom * 100)}%`;
  renderPdfPages(activePdfDocument).catch(showPdfViewerError);
}

function closePdfViewer() {
  if (pdfViewer.open) pdfViewer.close();
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
pdfViewerClose.addEventListener("click", closePdfViewer);
pdfViewer.addEventListener("click", (event) => {
  if (event.target === pdfViewer) closePdfViewer();
});
pdfViewer.addEventListener("close", () => {
  pdfRenderGeneration += 1;
  cancelActivePdfRenderTasks();
  activePdfDocument = null;
  activePdfUrl = "";
  pdfPageContainer.replaceChildren();
});
pdfZoomOut.addEventListener("click", () => changePdfZoom(-0.25));
pdfZoomIn.addEventListener("click", () => changePdfZoom(0.25));
pdfPageContainer.addEventListener("scroll", () => {
  pdfPageContainer.classList.add("is-scrolling");
  window.clearTimeout(pdfScrollbarHideTimer);
  pdfScrollbarHideTimer = window.setTimeout(() => {
    pdfPageContainer.classList.remove("is-scrolling");
  }, 700);
  window.requestAnimationFrame(updatePdfPageIndicator);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Mobile navigation menu.
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Keep the navigation highlight in sync with the current page section.
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

function setActiveLink() {
  let currentId = sections[0] ? sections[0].id : "";
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120) currentId = section.id;
  });
  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();