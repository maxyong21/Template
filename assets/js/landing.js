/* =========================================================================
   Daffodil Residency: landing page renderer + interactions.
   Content comes from window.PROPERTY (assets/js/property-config.js).
   Text is always written with textContent; only the template's own icon
   markup below is inserted as HTML.
   ========================================================================= */
(() => {
  "use strict";
  const P = window.PROPERTY;
  const $ = id => document.getElementById(id);
  const motionOK = document.documentElement.classList.contains("motion");

  /* ---------- Helpers ---------- */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function setText(id, value) { $(id).textContent = value; }

  /* Responsive <img> from a config image object. */
  function picture(img, {sizes = "100vw", eager = false} = {}) {
    const node = document.createElement("img");
    node.src = img.sm;
    if (img.lg) { node.srcset = `${img.sm} 800w, ${img.lg} 1600w`; node.sizes = sizes; }
    node.width = img.w; node.height = img.h;
    node.alt = img.alt;
    node.decoding = "async";
    if (eager) node.fetchPriority = "high"; else node.loading = "lazy";
    return node;
  }

  /* Template-owned icon set (static markup, not content). */
  const ICON_PATHS = {
    area: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    bed: '<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M3 18v2M21 18v2"/><path d="M6 9V6.5A1.5 1.5 0 0 1 7.5 5h3A1.5 1.5 0 0 1 12 6.5V9"/>',
    bath: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5.5A1.5 1.5 0 0 1 9 5v.5M7 19l-1 2M17 19l1 2"/>',
    car: '<path d="M5 16v-4l2-5h10l2 5v4"/><path d="M3 16h18v3H3zM7 19v1.5M17 19v1.5M7.5 13.5h.01M16.5 13.5h.01"/>',
    building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.7-3.2 8-7.5 9.5-4.3-1.5-7.5-4.8-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
    gym: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
    jacuzzi: '<path d="M3 12h18v2.5A5.5 5.5 0 0 1 15.5 20h-7A5.5 5.5 0 0 1 3 14.5z"/><circle cx="8" cy="7" r="1.4"/><circle cx="12.5" cy="4.5" r="1"/><circle cx="15.5" cy="8" r="1.4"/>',
    hall: '<path d="M3 21h18M4.5 21V9.5L12 4l7.5 5.5V21"/><path d="M9.5 21v-5h5v5M8 11.5h8"/>',
    train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 13h.01M15 13h.01M8 16l-2 5M16 16l2 5M7.2 19h9.6"/>',
    road: '<path d="M8 3L4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3"/>',
    school: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c2.8 2.3 8.2 2.3 11 0V11M21.5 9v5"/>',
    shop: '<path d="M4 9.5L5.5 4h13L20 9.5"/><path d="M4 9.5h16a2.7 2.7 0 0 1-5.3.8 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4 9.5zM5 12.5V20h14v-7.5M10 20v-4.5h4V20"/>',
    pin: '<path d="M12 21s6.5-5.8 6.5-11A6.5 6.5 0 0 0 5.5 10c0 5.2 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    whatsapp: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8.2 19z"/><path d="M9.2 8.6c.2 2.6 2.5 5 5.2 5.3l1.1-1.2 1.8.8c-.2 1.3-1.2 2-2.5 1.9-3.2-.3-6.1-3.2-6.4-6.4-.1-1.3.6-2.3 1.9-2.5l.8 1.8z"/>'
  };
  function icon(name, size = 24) {
    const span = el("span", "icon");
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" focusable="false">${ICON_PATHS[name] || ICON_PATHS.pin}</svg>`;
    return span;
  }

  /* ---------- Lightbox (shared) ---------- */
  /* Wrap the viewer image in a clipping stage so the floor plan can zoom without overflowing. */
  const lbStage = el("div", "lb-stage");
  $("lbImage").before(lbStage); lbStage.append($("lbImage"));

  const lightbox = {
    root: $("lightbox"), img: $("lbImage"), figure: document.querySelector(".lb-figure"),
    list: [], index: 0, returnFocus: null, closeTimer: 0, swapToken: 0,
    open(list, index, trigger) {
      clearTimeout(this.closeTimer);
      this.list = list; this.index = index; this.returnFocus = trigger || document.activeElement;
      this.render(false);
      this.root.hidden = false;
      void this.root.offsetWidth;            // commit the closed state so the open transition runs
      this.root.classList.add("is-open");
      document.body.style.overflow = "hidden";
      $("lbClose").focus();
    },
    close() {
      if (this.root.hidden || !this.root.classList.contains("is-open")) return;
      this.root.classList.remove("is-open");
      this.unzoom();
      document.body.style.overflow = "";
      if (this.returnFocus) this.returnFocus.focus();
      this.closeTimer = setTimeout(() => { this.root.hidden = true; this.img.removeAttribute("src"); }, motionOK ? 340 : 0);
    },
    step(delta) { this.index = (this.index + delta + this.list.length) % this.list.length; this.render(true); },
    render(animate) {
      const item = this.list[this.index];
      const apply = () => {
        this.unzoom();
        this.img.src = item.lg || item.sm;
        this.img.alt = item.alt;
        this.img.classList.toggle("is-zoomable", !!item.zoomable);
        setText("lbCaption", item.caption);
        const multi = this.list.length > 1;
        setText("lbCount", multi ? `${this.index + 1} / ${this.list.length}` : item.zoomable ? "Click or tap to zoom" : "");
        $("lbPrev").hidden = !multi; $("lbNext").hidden = !multi;
      };
      if (!animate || !motionOK) { apply(); return; }
      // Soft cross-fade between photos: fade out, swap source, fade back in once decoded.
      const token = ++this.swapToken;
      this.img.classList.add("is-swapping"); this.figure.classList.add("is-swapping");
      setTimeout(() => {
        if (token !== this.swapToken) return;
        apply();
        const show = () => { if (token === this.swapToken) { this.img.classList.remove("is-swapping"); this.figure.classList.remove("is-swapping"); } };
        if (this.img.complete) requestAnimationFrame(show);
        else { this.img.onload = show; this.img.onerror = show; }
      }, 200);
    },
    unzoom() { this.img.classList.remove("is-zoomed"); this.img.style.transformOrigin = ""; },
    toggleZoom(e) {
      if (!this.img.classList.contains("is-zoomable")) return;
      if (!this.img.classList.contains("is-zoomed")) this.zoomRect = this.img.getBoundingClientRect(); // unscaled box
      const zoomed = this.img.classList.toggle("is-zoomed");
      if (zoomed) this.follow(e);
    },
    follow(e) {
      const r = this.zoomRect;
      const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) * 100;
      const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1) * 100;
      this.img.style.transformOrigin = `${x}% ${y}%`;
    }
  };
  lightbox.img.addEventListener("click", e => lightbox.toggleZoom(e));
  lightbox.img.addEventListener("pointermove", e => { if (lightbox.img.classList.contains("is-zoomed") && e.pointerType === "mouse") lightbox.follow(e); });
  $("lbClose").append(icon("close", 22));
  $("lbPrev").append(icon("prev", 22));
  $("lbNext").append(icon("next", 22));
  $("lbClose").addEventListener("click", () => lightbox.close());
  $("lbPrev").addEventListener("click", () => lightbox.step(-1));
  $("lbNext").addEventListener("click", () => lightbox.step(1));
  lightbox.root.addEventListener("click", e => { if (e.target === lightbox.root) lightbox.close(); });
  document.addEventListener("keydown", e => {
    if (lightbox.root.hidden) return;
    if (e.key === "Escape") lightbox.close();
    else if (e.key === "ArrowLeft" && lightbox.list.length > 1) lightbox.step(-1);
    else if (e.key === "ArrowRight" && lightbox.list.length > 1) lightbox.step(1);
    else if (e.key === "Tab") { // keep focus inside the viewer
      const items = [...lightbox.root.querySelectorAll("button:not([hidden])")];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let touchX = null;
  lightbox.root.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, {passive: true});
  lightbox.root.addEventListener("touchend", e => {
    if (touchX === null || lightbox.list.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) lightbox.step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- WhatsApp (demo mode by default) ---------- */
  const waDialog = $("waDialog");
  setText("waMessage", P.contact.whatsappMessage);
  setText("waNumber", `${P.contact.agentLabel} · ${P.contact.whatsappDisplay}`);
  function openWhatsApp() {
    if (!P.contact.demoMode) {
      window.open(`https://wa.me/${P.contact.whatsappNumber}?text=${encodeURIComponent(P.contact.whatsappMessage)}`, "_blank", "noopener");
      return;
    }
    if (typeof waDialog.showModal === "function") waDialog.showModal();
    else waDialog.setAttribute("open", "");
  }
  /* Animated close for every route out: Close button, Esc, backdrop click. */
  function closeDialog() {
    if (!waDialog.open || waDialog.classList.contains("is-closing")) return;
    if (!motionOK) { waDialog.close(); return; }
    waDialog.classList.add("is-closing");
    setTimeout(() => { waDialog.classList.remove("is-closing"); waDialog.close(); }, 220);
  }
  waDialog.querySelector("form").addEventListener("submit", e => { e.preventDefault(); closeDialog(); });
  waDialog.addEventListener("cancel", e => { e.preventDefault(); closeDialog(); });
  waDialog.addEventListener("click", e => {
    if (e.target !== waDialog) return;
    const r = waDialog.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (outside) closeDialog();
  });
  $("waFab").append(icon("whatsapp", 28));

  /* ---------- A. Navigation ---------- */
  ["wordmark", "footerWordmark"].forEach(id => { $(id).textContent = P.wordmark; $(id).setAttribute("aria-label", `${P.name}, back to all designs`); });
  setText("navCta", P.navCta); setText("mobileNavCta", P.navCta);
  P.nav.forEach(item => {
    [["navList"], ["mobileNavList"], ["footerLinks"]].forEach(([listId]) => {
      const li = el("li"); const a = el("a", "", item.label); a.href = `#${item.target}`; li.append(a); $(listId).append(li);
    });
  });

  const header = $("siteHeader"), toggle = $("menuToggle"), menu = $("mobileMenu");
  let menuTimer = 0, menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    clearTimeout(menuTimer);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
    if (open) {
      menu.hidden = false;
      void menu.offsetWidth;                 // start from the closed state so the transition runs
      menu.classList.add("is-open");
    } else {
      menu.classList.remove("is-open");
      menuTimer = setTimeout(() => { if (!menuOpen) menu.hidden = true; }, motionOK ? 280 : 0);
    }
    updateHeader();
  }
  toggle.addEventListener("click", () => setMenu(!menuOpen));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) { setMenu(false); toggle.focus(); } });
  addEventListener("resize", () => { if (innerWidth > 1024 && menuOpen) setMenu(false); });
  function updateHeader() { header.classList.toggle("is-solid", scrollY > 40 || menuOpen); }
  addEventListener("scroll", updateHeader, {passive: true});
  updateHeader();

  /* ---------- B. Hero ---------- */
  $("heroMedia").append(picture(P.hero.image, {eager: true}));
  setText("heroEyebrow", P.hero.eyebrow);
  const title = $("heroTitle");
  title.append(document.createTextNode(`${P.hero.headline} `), el("em", "", P.hero.headlineAccent));
  setText("heroSub", P.hero.sub);
  P.hero.facts.forEach(f => $("heroFacts").append(el("li", "", f)));
  setText("heroPrimary", P.hero.primaryCta);
  setText("heroSecondary", P.hero.secondaryCta);
  setText("heroCredit", P.hero.image.caption);

  /* ---------- C. Introduction ---------- */
  $("introImage").append(picture(P.intro.image, {sizes: "(max-width: 1024px) 90vw, 45vw"}));
  $("introDetail").append(picture(P.intro.detailImage, {sizes: "(max-width: 1024px) 40vw, 20vw"}));
  setText("introEyebrow", P.intro.eyebrow);
  setText("introTitle", P.intro.headline);
  P.intro.body.forEach(t => $("introBody").append(el("p", "", t)));
  const loc = $("introLocation");
  loc.append(icon("pin", 18), document.createTextNode(P.location.full));

  /* ---------- D. Highlights ---------- */
  setText("highlightsEyebrow", P.highlights.eyebrow);
  setText("highlightsTitle", P.highlights.headline);
  P.highlights.items.forEach(item => {
    const li = el("li", "highlight");
    const iconWrap = icon(item.icon, 28); iconWrap.classList.add("highlight-icon");
    const value = el("p", "highlight-value" + (item.isText ? " is-text" : ""));
    if (/^\d+$/.test(item.value)) {
      // Screen readers get the final figure; the visible digits may count up.
      const count = el("span", "count", item.value);
      count.dataset.target = item.value;
      count.setAttribute("aria-hidden", "true");
      value.append(el("span", "sr-only", item.value), count);
    } else {
      value.textContent = item.value;
    }
    if (item.unit) value.append(el("small", "", item.unit));
    const label = el("p", "highlight-label", item.label);
    if (item.note) label.append(el("span", "", item.note));
    li.append(iconWrap, value, label);
    $("highlightGrid").append(li);
  });

  /* ---------- E. Facilities ---------- */
  setText("facilitiesEyebrow", P.facilities.eyebrow);
  setText("facilitiesTitle", P.facilities.headline);
  setText("facilitiesIntro", P.facilities.intro);
  const facilityImages = P.facilities.featured.map(f => f.image);
  P.facilities.featured.forEach((f, i) => {
    const fig = el("figure", "facility-card");
    const btn = el("button", "zoom"); btn.type = "button";
    btn.setAttribute("aria-label", `View larger: ${f.image.caption}`);
    btn.append(picture(f.image, {sizes: i === 0 ? "(max-width: 760px) 90vw, 55vw" : "(max-width: 760px) 90vw, 38vw"}));
    btn.addEventListener("click", () => lightbox.open(facilityImages, i, btn));
    const cap = el("figcaption");
    cap.append(el("h3", "", f.title), el("span", "facility-credit", f.credit), el("p", "", f.text));
    fig.append(btn, cap);
    $("facilityFeatured").append(fig);
  });
  P.facilities.more.forEach(f => { const li = el("li"); li.append(icon(f.icon, 30), el("span", "", f.title)); $("facilityMore").append(li); });

  /* ---------- F. Gallery ---------- */
  setText("galleryEyebrow", P.gallery.eyebrow);
  setText("galleryTitle", P.gallery.headline);
  setText("galleryIntro", P.gallery.intro);
  setText("galleryNote", P.gallery.note);
  P.gallery.images.forEach((img, i) => {
    const li = el("li", img.layout);
    const btn = el("button", "tile zoom"); btn.type = "button";
    btn.setAttribute("aria-label", `Open image ${i + 1} of ${P.gallery.images.length}: ${img.caption}`);
    btn.append(picture(img, {sizes: img.layout === "feature" || img.layout === "wide" ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"}), el("span", "tile-label", img.caption));
    btn.addEventListener("click", () => lightbox.open(P.gallery.images, i, btn));
    li.append(btn);
    $("galleryGrid").append(li);
  });

  /* ---------- G. Floor plan ---------- */
  const fp = P.floorPlan;
  setText("floorEyebrow", fp.eyebrow);
  setText("floorTitle", fp.headline);
  setText("floorIntro", fp.intro);
  setText("floorDisclaimer", fp.disclaimer);
  setText("pricing", P.pricing);
  const floorBtn = $("floorImageBtn");
  floorBtn.setAttribute("aria-label", "View floor plan full screen");
  floorBtn.classList.add("zoom");
  floorBtn.append(picture(fp.image, {sizes: "(max-width: 1024px) 90vw, 55vw"}));
  const planItem = {...fp.image, zoomable: true};
  const openPlan = trigger => lightbox.open([planItem], 0, trigger);
  floorBtn.addEventListener("click", () => openPlan(floorBtn));
  $("viewFloorPlan").addEventListener("click", e => openPlan(e.currentTarget));
  fp.stats.forEach(s => { const d = el("div"); d.append(el("dt", "", s.label), el("dd", "", s.value)); $("floorStats").append(d); });
  fp.rooms.forEach(r => $("roomList").append(el("li", "", r)));

  /* ---------- H. Location ---------- */
  const L = P.locationSection;
  setText("locationEyebrow", L.eyebrow);
  setText("locationTitle", L.headline);
  setText("locationIntro", L.intro);
  setText("locationNote", L.note);
  L.places.forEach(p => {
    const li = el("li", "place");
    const ic = icon(p.icon, 20); ic.classList.add("place-icon");
    li.append(ic, el("span", "place-tag", p.tag), el("h3", "", p.name), el("p", "", p.detail));
    $("placeList").append(li);
  });
  const q = encodeURIComponent(P.location.mapQuery);
  $("mapFrame").src = `https://maps.google.com/maps?q=${q}&z=14&output=embed`;
  $("mapLink").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  /* ---------- I. Enquiry (demo: nothing is sent or stored) ---------- */
  setText("enquireEyebrow", P.enquiry.eyebrow);
  setText("enquireTitle", P.enquiry.headline);
  setText("enquireBody", P.enquiry.body);
  setText("formSubmit", P.enquiry.cta);
  setText("formSuccessText", P.enquiry.success);
  const form = $("enquiryForm"), success = $("formSuccess");
  const fields = {
    name: {input: $("fName"), error: $("fNameError"), valid: v => v.trim().length >= 2},
    phone: {input: $("fPhone"), error: $("fPhoneError"), valid: v => /^\+?[\d\s-]{9,16}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 9}
  };
  function check(field, show) {
    const ok = field.valid(field.input.value);
    if (show || field.input.getAttribute("aria-invalid") === "true") {
      field.input.setAttribute("aria-invalid", String(!ok));
      field.error.hidden = ok;
    }
    return ok;
  }
  Object.values(fields).forEach(f => {
    f.input.addEventListener("blur", () => { if (f.input.value) check(f, true); });
    f.input.addEventListener("input", () => check(f, false));
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const results = Object.values(fields).map(f => check(f, true));
    const firstInvalid = Object.values(fields).find((f, i) => !results[i]);
    if (firstInvalid) { firstInvalid.input.focus(); return; }
    const submit = $("formSubmit");
    submit.disabled = true;
    setTimeout(() => { // brief pause so the demo feels considered; no data leaves the page
      form.hidden = true; success.hidden = false; success.focus();
      submit.disabled = false;
    }, 450);
  });
  $("formReset").addEventListener("click", () => {
    form.reset();
    Object.values(fields).forEach(f => { f.input.removeAttribute("aria-invalid"); f.error.hidden = true; });
    success.hidden = true; form.hidden = false; $("fName").focus();
  });

  /* ---------- J. Footer ---------- */
  setText("footerLocation", P.location.full);
  setText("footerDisclaimer", P.footer.disclaimer);
  setText("footerCredit", P.footer.imageCredit);

  /* WhatsApp buttons (wired after all markup exists) */
  document.querySelectorAll("[data-whatsapp]").forEach(b => b.addEventListener("click", openWhatsApp));

  /* ---------- Motion setup ---------- */
  // Mark children that should follow their block in sequence (index capped so long lists don't drag).
  function stagger(nodes, {start = 0, settle = false} = {}) {
    [...nodes].forEach((n, i) => {
      n.classList.add("stagger");
      if (settle) n.classList.add("img-settle");
      n.style.setProperty("--i", Math.min(start + i, 9));
    });
  }
  stagger(document.querySelectorAll(".intro-copy > *"));
  $("introImage").classList.add("img-settle");
  $("introDetail").classList.add("img-settle"); $("introDetail").style.setProperty("--i", 4);
  stagger($("highlightGrid").children);
  stagger($("facilityFeatured").children, {settle: true});
  stagger($("facilityMore").children);
  stagger($("galleryGrid").children, {settle: true});
  stagger([...$("floorStats").children, $("roomList"), document.querySelector(".price-line"), document.querySelector(".floor-actions")], {start: 2});
  stagger($("placeList").children);
  stagger([...form.querySelectorAll(".field"), $("formSubmit")]);

  // C. Count-up: runs once, when the highlights are first seen.
  function countUp(node, delay) {
    const target = Number(node.dataset.target);
    node.textContent = String(target);
    node.style.minWidth = `${node.getBoundingClientRect().width}px`; // lock width so units don't shift
    node.textContent = "0";
    const duration = target >= 100 ? 1500 : 900;
    const t0 = performance.now() + delay;
    const tick = now => {
      const t = Math.min(Math.max((now - t0) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 4);
      node.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick); else node.textContent = String(target);
    };
    requestAnimationFrame(tick);
  }

  // B. Gentle hero parallax: desktop with a fine pointer only, and only while the hero is on screen.
  function heroParallax() {
    if (!motionOK || !matchMedia("(min-width: 1025px) and (hover: hover) and (pointer: fine)").matches) return;
    const media = $("heroMedia"), hero = $("top");
    let onScreen = true, queued = false;
    media.classList.add("is-parallax");
    const update = () => {
      queued = false;
      if (!onScreen) return;
      const y = Math.min(scrollY, hero.offsetHeight) * .22;
      media.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, {passive: true});
    if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; if (onScreen) update(); }).observe(hero);
    update();
  }
  heroParallax();

  /* ---------- Scroll behaviour ---------- */
  if ("IntersectionObserver" in window) {
    // Section reveal: block fades up once; its .stagger children follow (CSS).
    const reveals = document.querySelectorAll(".reveal");
    if (motionOK) {
      const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      }), {threshold: .12, rootMargin: "0px 0px -6% 0px"});
      reveals.forEach(r => io.observe(r));

      const counters = document.querySelectorAll(".count");
      counters.forEach(c => { c.textContent = "0"; });
      const countIO = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        counters.forEach((c, i) => countUp(c, 250 + i * 90));
        countIO.disconnect();                 // once only
      }, {threshold: .3});
      countIO.observe($("highlightGrid"));
    }

    // Nav scroll-spy.
    const links = [...document.querySelectorAll("#navList a")];
    const spy = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.setAttribute("aria-current", String(a.hash === `#${en.target.id}`)));
    }), {rootMargin: "-45% 0px -50% 0px"});
    links.forEach(a => { const t = document.querySelector(a.hash); if (t) spy.observe(t); });

    // Mobile bar: hidden on the hero and while the form or footer is on screen.
    const bar = $("mobileBar"), state = {hero: true, enquire: false, footer: false};
    const sync = () => bar.classList.toggle("is-hidden", state.hero || state.enquire || state.footer);
    const watch = new IntersectionObserver(entries => entries.forEach(en => {
      const key = en.target.id === "top" ? "hero" : en.target.id === "enquire" ? "enquire" : "footer";
      state[key] = en.isIntersecting; sync();
    }), {threshold: 0, rootMargin: "0px 0px -35% 0px"});
    ["top", "enquire", "footer"].forEach(id => watch.observe($(id)));
    sync();
  } else {
    document.querySelectorAll(".reveal").forEach(r => r.classList.add("is-in"));
  }

  // Everything rendered: only now may CSS hide content for its entrance animations.
  document.documentElement.classList.add("js-ready");
})();
