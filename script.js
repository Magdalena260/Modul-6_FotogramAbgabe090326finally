const IMAGE_PATHS = [
  "./img/alpaka.jpg","./img/baeume.jpg","./img/cafe.jpg","./img/esel.jpg",
  "./img/kuehe.jpg","./img/porto 3.jpg","./img/porto bridge.jpg","./img/porto2.jpg",
  "./img/seilbahn.jpg","./img/talsperre.jpg","./img/Teckel 1.jpg","./img/Teckel 2.jpg",
  "./img/wald.jpg","./img/wiese.jpg"
];

const IMAGE_TITLES = [
  "Alpaka","Bäume","Café","Esel","Kühe","Porto 3","Porto Bridge","Porto 2",
  "Seilbahn","Talsperre","Teckel 1","Teckel 2","Wald","Wiese"
];

const MAIN_CONTAINER = document.getElementById("main-container");
const OVERLAY = document.getElementById("overlay");
const OVERLAY_IMAGE = document.getElementById("overlay-image");
const OVERLAY_TITLE = document.getElementById("overlay-title");
const OVERLAY_COUNTER = document.getElementById("overlay-counter");

let currentIndex = 0;

function initGallery() {
  let galleryHTML = "";
  for (let i = 0; i < IMAGE_PATHS.length; i++) {
    galleryHTML += `<figure>
      <img src="${IMAGE_PATHS[i]}" alt="${IMAGE_TITLES[i]}" onclick="openOverlay(${i})">
    </figure>`;
  }
  MAIN_CONTAINER.innerHTML = galleryHTML;
}

function openOverlay(index) {
  currentIndex = index;
  updateOverlay();
  OVERLAY.showModal();
}

function closeOverlay() {
  OVERLAY.close();
 
}

function updateOverlay() {
  OVERLAY_IMAGE.src = IMAGE_PATHS[currentIndex];
  OVERLAY_IMAGE.alt = IMAGE_TITLES[currentIndex];
  OVERLAY_TITLE.textContent = IMAGE_TITLES[currentIndex];
  OVERLAY_COUNTER.textContent = `${currentIndex + 1} / ${IMAGE_PATHS.length}`;
}

function showNextImage() {
  currentIndex = (currentIndex + 1) % IMAGE_PATHS.length;
  updateOverlay();
}

function showPreviousImage() {
  currentIndex = (currentIndex - 1 + IMAGE_PATHS.length) % IMAGE_PATHS.length;
  updateOverlay();
}

document.addEventListener("DOMContentLoaded", initGallery);