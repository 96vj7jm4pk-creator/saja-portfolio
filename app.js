/* =========================================================================
   APP LOGIC — page switching + rendering project cards from projects.js
   You shouldn't need to edit this file to add/change projects — see
   projects.js instead.
   ========================================================================= */

function goTo(pageId) {
  const target = document.getElementById("page-" + pageId);
  if (!target) return;
  const current = document.querySelector(".page.active");
  if (current === target) return;

  if (current) {
    current.classList.remove("show");
    setTimeout(() => current.classList.remove("active"), 250);
  }

  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  history.replaceState(null, "", "#" + pageId);

  // Force layout so the browser registers the pre-animation state
  // before we add "show" — otherwise it would just snap into place.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => target.classList.add("show"));
  });
}

// Home page nav links: scroll to a section, jumping home first if needed
function goToHomeSection(sectionId) {
  const homePage = document.getElementById("page-home");
  const isHomeActive = homePage.classList.contains("active");
  if (!isHomeActive) {
    goTo("home");
    // wait a tick for the page to render before scrolling
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    });
  } else {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }
}

function scrollCarousel(el, dir) {
  el.scrollBy({ left: dir * 300, behavior: "smooth" });
}

/* ---------- Card builders ---------- */

function projectCardHTML(p) {
  const tags = (p.tags && p.tags.length)
    ? `<div class="tag-row">${p.tags.map(t => `<span class="tag-pill">${t}</span>`).join("")}</div>`
    : "";
  return `
    <div class="project-card" ${p.detail ? `onclick="goTo('${p.detail}')" tabindex="0" role="button"` : ""}>
      <img class="thumb" src="${p.thumb}" alt="${p.title}" loading="lazy">
      <div class="body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        ${tags}
      </div>
    </div>`;
}

function showcaseCardHTML(item) {
  return `
    <div class="carousel-card view-only">
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="cap"><strong>${item.title}</strong></div>
    </div>`;
}

function linkedCarouselCardHTML(p, tagLabel) {
  return `
    <div class="carousel-card" onclick="goTo('${p.detail}')" tabindex="0" role="button">
      <img src="${p.thumb}" alt="${p.title}" loading="lazy">
      <div class="cap"><span class="tag">${tagLabel}</span><strong>${p.title}</strong></div>
    </div>`;
}

/* ---------- Render everything on load ---------- */

function renderAll() {
  // Home skills -> link to category pages
  // (skills cards are static in HTML, just wired with onclick)

  // Home projects carousel (uses the same three categories)
  const homeCarousel = document.getElementById("home-carousel");
  if (homeCarousel) {
    homeCarousel.innerHTML = [
      `<div class="carousel-card" onclick="goTo('uiux')" tabindex="0" role="button">
         <img src="assets/gis-thumb.jpg" alt="UI/UX Design">
         <div class="cap"><span class="tag">Explore digital experiences</span><strong>UI/UX Design</strong></div>
       </div>`,
      `<div class="carousel-card" onclick="goTo('graphic')" tabindex="0" role="button">
         <img src="assets/magazine1.jpg" alt="Graphic Design">
         <div class="cap"><span class="tag">Visual communication</span><strong>Graphic Design</strong></div>
       </div>`,
      `<div class="carousel-card" onclick="goTo('fashion')" tabindex="0" role="button">
         <img src="assets/patterns-thumb.jpg" alt="Fashion Design">
         <div class="cap"><span class="tag">Creative fashion pieces</span><strong>Fashion Design</strong></div>
       </div>`
    ].join("");
  }

  // Graphic Design page
  const graphicGrid = document.getElementById("graphic-grid");
  if (graphicGrid) graphicGrid.innerHTML = graphicProjects.map(projectCardHTML).join("");

  const graphicCarousel = document.getElementById("graphic-carousel");
  if (graphicCarousel) graphicCarousel.innerHTML = graphicShowcase.map(showcaseCardHTML).join("");

  // Fashion Design page
  const fashionGrid = document.getElementById("fashion-grid");
  if (fashionGrid) fashionGrid.innerHTML = fashionProjects.map(projectCardHTML).join("");

  // UIUX page
  const uiuxGroupGrid = document.getElementById("uiux-group-grid");
  if (uiuxGroupGrid) uiuxGroupGrid.innerHTML = uiuxGroupProjects.map(projectCardHTML).join("");

  const uiuxIndivCarousel = document.getElementById("uiux-individual-carousel");
  if (uiuxIndivCarousel) uiuxIndivCarousel.innerHTML = uiuxIndividualShowcase.map(showcaseCardHTML).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  // open the right page if the URL has a hash (so links/refresh work)
  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById("page-" + hash)) {
    goTo(hash);
  } else {
    goTo("home");
  }
});
