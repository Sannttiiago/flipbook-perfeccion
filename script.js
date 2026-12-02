const flipSound = new Audio("sonidos/pasar-pagina.mp3");
flipSound.preload = "auto";
flipSound.volume = 0.6; // De 0.0 (silencio) a 1.0 (máximo)

function playFlipSound() {
  try {
    const clip = flipSound.cloneNode();
    clip.volume = flipSound.volume;
    clip.play().catch((err) => {
      console.warn("No se pudo reproducir el sonido:", err);
    });
  } catch (err) {
    console.warn("Error al preparar el sonido:", err);
  }
}



// Remplazar por el nombre de las imágenes
const PAGES = [
  "pages/1.webp", "pages/2.webp", "pages/3.webp", "pages/4.webp", "pages/5.webp",
  "pages/6.webp", "pages/7.webp", "pages/8.webp", "pages/9.webp", "pages/10.webp",
  "pages/11.webp", "pages/12.webp", "pages/13.webp", "pages/14.webp", "pages/15.webp",
  "pages/16.webp", "pages/17.webp", "pages/18.webp", "pages/19.webp", "pages/20.webp",
  "pages/21.webp", "pages/22.webp", "pages/23.webp", "pages/24.webp", "pages/25.webp",
  "pages/26.webp", "pages/27.webp", "pages/28.webp", "pages/29.webp", "pages/30.webp",
  "pages/31.webp", "pages/32.webp", "pages/33.webp", "pages/34.webp", "pages/35.webp",
  "pages/36.webp", "pages/37.webp", "pages/38.webp", "pages/39.webp", "pages/40.webp",
  "pages/41.webp", "pages/42.webp", "pages/43.webp", "pages/44.webp", "pages/45.webp",
  "pages/46.webp", "pages/47.webp", "pages/48.webp", "pages/49.webp", "pages/50.webp",
  "pages/51.webp", "pages/52.webp", "pages/53.webp", "pages/54.webp", "pages/55.webp",
  "pages/56.webp", "pages/57.webp", "pages/58.webp", "pages/59.webp", "pages/60.webp",
  "pages/61.webp", "pages/62.webp", "pages/63.webp", "pages/64.webp", "pages/65.webp",
  "pages/66.webp", "pages/67.webp", "pages/68.webp", "pages/69.webp", "pages/70.webp",
  "pages/71.webp", "pages/72.webp", "pages/73.webp", "pages/74.webp", "pages/75.webp",
  "pages/76.webp", "pages/77.webp", "pages/78.webp", "pages/79.webp", "pages/80.webp",
  "pages/81.webp", "pages/82.webp", "pages/83.webp", "pages/84.webp", "pages/85.webp",
  "pages/86.webp", "pages/87.webp", "pages/88.webp", "pages/89.webp", "pages/90.webp",
  "pages/91.webp", "pages/92.webp", "pages/93.webp", "pages/94.webp", "pages/95.webp",
  "pages/96.webp", "pages/97.webp", "pages/98.webp"
];

const bookEl = document.getElementById("book");
const stageEl = document.getElementById("bookStage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const indicatorEl = document.getElementById("pageIndicator");

// Agrupa imágenes en hojas (cada hoja tiene frente y reverso)
const sheets = [];
for (let i = 0; i < PAGES.length; i += 2) {
  sheets.push({
    front: PAGES[i],
    back: PAGES[i + 1] || null
  });
}

let currentSheet = 0; // 0 = cerrado en portada, sheets.length = final del libro

function createFace(src, isBack = false) {
  const face = document.createElement("div");
  face.className = `face ${isBack ? "back" : "front"}`;

  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = isBack ? "Reverso de página" : "Página del libro";
    img.loading = "lazy";
    face.appendChild(img);
  } else {
    face.style.background = "#e9edf2";
  }

  return face;
}

function renderBook() {
  bookEl.innerHTML = "";

  sheets.forEach((sheet, index) => {
    const pageEl = document.createElement("div");
    pageEl.className = "page";
    pageEl.dataset.index = index;

    if (index < currentSheet) {
      pageEl.classList.add("flipped");
      pageEl.style.zIndex = index + 1;
    } else {
      pageEl.style.zIndex = sheets.length - index;
    }

    pageEl.appendChild(createFace(sheet.front, false));
    pageEl.appendChild(createFace(sheet.back, true));

    pageEl.addEventListener("click", () => {
      if (index < currentSheet) {
        goToSheet(currentSheet - 1);
      } else {
        goToSheet(currentSheet + 1);
      }
    });

    bookEl.appendChild(pageEl);
  });

  updateUI();
}

function goToSheet(target) {
  const nextSheet = Math.max(0, Math.min(target, sheets.length));
  if (nextSheet === currentSheet) return;

  currentSheet = nextSheet;
  playFlipSound();

  const pageEls = bookEl.querySelectorAll(".page");
  pageEls.forEach((pageEl, index) => {
    const isFlipped = index < currentSheet;
    pageEl.classList.toggle("flipped", isFlipped);

    setTimeout(() => {
      pageEl.style.zIndex = isFlipped ? index + 1 : sheets.length - index;
    }, 180);
  });

  updateUI();
}

function updateUI() {
  prevBtn.disabled = currentSheet === 0;
  nextBtn.disabled = currentSheet === sheets.length;
  indicatorEl.textContent = `Hoja ${currentSheet} / ${sheets.length}`;

  const pageEls = bookEl.querySelectorAll(".page");
  pageEls.forEach((pageEl, index) => {
    pageEl.classList.remove("top-right", "top-left");

    // Hoja visible arriba a la derecha (cuando aún no se ha volteado)
    if (index === currentSheet && currentSheet < sheets.length) {
      pageEl.classList.add("top-right");
    }

    // Hoja visible arriba a la izquierda (la última volteada)
    if (index === currentSheet - 1 && currentSheet > 0) {
      pageEl.classList.add("top-left");
    }
  });
}

prevBtn.addEventListener("click", () => goToSheet(currentSheet - 1));
nextBtn.addEventListener("click", () => goToSheet(currentSheet + 1));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") goToSheet(currentSheet + 1);
  if (e.key === "ArrowLeft") goToSheet(currentSheet - 1);
});

// Soporte para deslizar con dedo o mouse
let startX = null;

stageEl.addEventListener("pointerdown", (e) => {
  startX = e.clientX;
});

stageEl.addEventListener("pointerup", (e) => {
  if (startX === null) return;
  const deltaX = e.clientX - startX;
  startX = null;

  if (Math.abs(deltaX) < 45) return;
  if (deltaX < 0) {
    goToSheet(currentSheet + 1);
  } else {
    goToSheet(currentSheet - 1);
  }
});

renderBook();

const MIN_ZOOM = 1;
const MAX_ZOOM = 1.6; // Ajusta hasta dónde quieres que crezca el libro
const ZOOM_STEP = 0.10;

let currentZoom = 1;

function applyZoomTransform() {
  document.documentElement.style.setProperty("--zoom-scale", currentZoom);

  // Al acercar, reduce un poco el hueco entre el libro y la barra de controles
  const viewerEl = document.querySelector(".viewer");
  if (viewerEl) {
    viewerEl.style.gap = currentZoom > 1 ? "6px" : "10px";
  }

  zoomResetBtn.textContent = `${Math.round(currentZoom * 100)}%`;
  zoomOutBtn.disabled = currentZoom <= MIN_ZOOM;
  zoomInBtn.disabled = currentZoom >= MAX_ZOOM;
}

function setZoom(nextZoom) {
  currentZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextZoom.toFixed(2))));
  applyZoomTransform();
}

zoomInBtn.addEventListener("click", () => setZoom(currentZoom + ZOOM_STEP));
zoomOutBtn.addEventListener("click", () => setZoom(currentZoom - ZOOM_STEP));
zoomResetBtn.addEventListener("click", () => setZoom(1));

applyZoomTransform();