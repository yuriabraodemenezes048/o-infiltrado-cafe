/* =============================================================
   O INFILTRADO — INTERAÇÕES
   Pura JS, sem dependências. Lê js/content.js (window.SITE).
   ============================================================= */
(function () {
  "use strict";
  var S = window.SITE || {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* -------- Preencher links e dados de contato -------- */
  function fillData() {
    // Texto simples via [data-site]
    $all("[data-site]").forEach(function (node) {
      var key = node.getAttribute("data-site");
      var val = getPath(S, key);
      if (val != null && val !== "") node.textContent = val;
    });
    // href via [data-href]
    $all("[data-href]").forEach(function (node) {
      var key = node.getAttribute("data-href");
      var val = getPath(S, key);
      if (val) node.setAttribute("href", val);
    });

    // Endereço completo
    var addr = S.address || {};
    $all("[data-addr-line1]").forEach(function (n) { n.textContent = addr.street || ""; });
    $all("[data-addr-line2]").forEach(function (n) { n.textContent = (addr.district || "") + " — " + (addr.city || "") + ", " + (addr.state || ""); });
    $all("[data-addr-zip]").forEach(function (n) { n.textContent = "CEP " + (addr.zip || ""); });

    // Ano automático
    $all("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });

    // WhatsApp: só exibe se houver URL configurada
    var hasWa = S.whatsappUrl && S.whatsappUrl.trim() !== "";
    $all("[data-whatsapp]").forEach(function (n) {
      if (hasWa) { n.setAttribute("href", S.whatsappUrl); n.hidden = false; }
      else { n.hidden = true; n.style.display = "none"; }
    });
  }
  function getPath(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }

  /* -------- Destaques da casa -------- */
  function renderHighlights() {
    var wrap = $("#highlights-grid");
    if (!wrap || !S.highlights) return;
    wrap.innerHTML = "";
    S.highlights.forEach(function (h, i) {
      if (h.image) {
        var f = el("article", "hl-item hl-item--feature reveal");
        var picHtml = responsivePicture(h.image, "Matcha latte com arte em leite sobre uma mesa de madeira.", [480, 800], "(min-width: 980px) 40vw, 100vw", false);
        f.innerHTML = picHtml +
          '<div class="hl-feature__body"><span class="tag tag--mustard tag--tilt">' + esc(h.name) + '</span>' +
          '<h3 style="margin-top:.6rem">' + esc(h.name) + '</h3><p>' + esc(h.note) + '</p></div>';
        wrap.appendChild(f);
      } else {
        var a = el("article", "hl-item reveal");
        a.innerHTML = '<span class="hl-item__num">' + pad(i + 1) + '</span>' +
          '<h3>' + esc(h.name) + '</h3><p>' + esc(h.note) + '</p>';
        wrap.appendChild(a);
      }
    });
    var note = $("#highlights-note");
    if (note && S.highlightsNote) note.textContent = S.highlightsNote;
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function responsivePicture(base, alt, widths, sizes, gray) {
    // base = "assets/images/optimized/matcha-latte"
    var srcset = widths.map(function (w) { return base + "-" + w + ".webp " + w + "w"; }).join(", ");
    var fallback = base + "-" + widths[widths.length - 1] + ".webp";
    return '<img src="' + fallback + '" srcset="' + srcset + '" sizes="' + sizes + '" ' +
      'alt="' + esc(alt) + '" loading="lazy" decoding="async" width="800" height="1000"' +
      (gray ? ' class="gray"' : "") + '>';
  }

  /* -------- Cardápio -------- */
  var activeCat = "todos";
  function renderMenu() {
    var filtersWrap = $("#menu-filters");
    var grid = $("#menu-grid");
    if (!grid || !S.menu) return;
    // Filtros
    if (filtersWrap) {
      filtersWrap.innerHTML = "";
      var cats = [{ id: "todos", label: "Tudo" }].concat(S.menuCategories || []);
      cats.forEach(function (c) {
        var b = el("button", "menu-filter", esc(c.label));
        b.type = "button";
        b.setAttribute("data-cat", c.id);
        b.setAttribute("aria-pressed", c.id === activeCat ? "true" : "false");
        b.addEventListener("click", function () {
          activeCat = c.id;
          $all(".menu-filter", filtersWrap).forEach(function (x) {
            x.setAttribute("aria-pressed", x.getAttribute("data-cat") === activeCat ? "true" : "false");
          });
          paintMenu(grid);
        });
        filtersWrap.appendChild(b);
      });
    }
    paintMenu(grid);
    var note = $("#menu-note");
    if (note && S.menuNote) note.textContent = S.menuNote;
  }
  function paintMenu(grid) {
    grid.innerHTML = "";
    var items = S.menu.filter(function (m) { return activeCat === "todos" || m.category === activeCat; });
    if (!items.length) {
      grid.appendChild(el("p", "menu-empty", "Nenhum item nesta categoria por enquanto."));
      return;
    }
    items.forEach(function (m) {
      var row = el("div", "menu-row");
      var main = el("div", "menu-row__main");
      var nameHtml = (m.featured ? '<span class="featured-dot" aria-hidden="true"></span>' : "") + esc(m.name);
      main.appendChild(el("div", "menu-row__name", nameHtml));
      if (m.desc) main.appendChild(el("div", "menu-row__desc", esc(m.desc)));
      if (m.available) main.appendChild(el("div", "menu-row__avail", esc(m.available)));
      row.appendChild(main);
      if (m.price) row.appendChild(el("div", "menu-row__price", esc(m.price)));
      grid.appendChild(row);
    });
  }

  /* -------- Experiências / eventos -------- */
  function renderEvents() {
    var wrap = $("#happening-content");
    if (!wrap) return;
    wrap.innerHTML = "";
    if (S.eventsEnabled && S.events && S.events.length) {
      var list = el("div", "event-list");
      S.events.forEach(function (ev) {
        var c = el("article", "event-card");
        var d = el("div", "event-card__date", esc(formatEventDate(ev.date)) + (ev.time ? "<br><small>" + esc(ev.time) + "</small>" : ""));
        c.appendChild(d);
        c.appendChild(el("h3", null, esc(ev.title)));
        if (ev.desc) c.appendChild(el("p", null, esc(ev.desc)));
        list.appendChild(c);
      });
      wrap.appendChild(list);
    } else {
      var empty = el("div", "happening__empty");
      empty.innerHTML = '<p class="hand">Sempre tem algo no forno…</p>' +
        '<p style="margin-top:.6rem">' + esc(S.eventsEmptyMessage || "") + '</p>' +
        '<a class="btn btn--ghost-light" style="margin-top:1.2rem" href="' + esc(S.instagram) + '" target="_blank" rel="noopener">Acompanhar no Instagram</a>';
      wrap.appendChild(empty);
    }
  }
  function formatEventDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    return p.length === 3 ? p[2] + "/" + p[1] : iso;
  }

  /* -------- Arbor (oculto por padrão) -------- */
  function renderArbor() {
    var sec = $("#arbor-section");
    if (!sec) return;
    if (S.showArborPartner) sec.hidden = false;
    else sec.parentNode && sec.parentNode.removeChild(sec);
  }

  /* -------- Avaliações -------- */
  function renderReviews() {
    var grid = $("#reviews-grid");
    if (!grid || !S.reviews) return;
    grid.innerHTML = "";
    S.reviews.forEach(function (r) {
      var c = el("article", "review-card reveal");
      c.innerHTML = '<span class="review-card__quote" aria-hidden="true">&ldquo;</span>' +
        '<p>' + esc(r.text) + '</p>' +
        '<span class="review-card__src"><span class="g" aria-hidden="true">★</span>' + esc(r.source) + '</span>';
      grid.appendChild(c);
    });
    var score = $("#rating-score"); if (score) score.textContent = S.rating;
    var count = $("#rating-count"); if (count) count.textContent = S.reviewCount + " avaliações";
  }

  /* -------- Horários + status aberto/fechado -------- */
  function spNow() {
    // Retorna { day: 0-6, minutes: 0-1439 } no fuso America/Sao_Paulo
    var tz = S.timezone || "America/Sao_Paulo";
    var parts;
    try {
      parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
    }
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var wd = 0, hh = 0, mm = 0;
    parts.forEach(function (p) {
      if (p.type === "weekday") wd = map[p.value] != null ? map[p.value] : 0;
      if (p.type === "hour") hh = parseInt(p.value, 10) % 24;
      if (p.type === "minute") mm = parseInt(p.value, 10);
    });
    return { day: wd, minutes: hh * 60 + mm };
  }
  function hoursFor(day) {
    return (S.hours || []).filter(function (h) { return h.day === day; })[0];
  }
  function fmtTime(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return m === 0 ? h + "h" : h + "h" + pad(m);
  }
  function dayLabelLower(day) {
    var h = hoursFor(day);
    return h ? h.label.toLowerCase() : "";
  }
  function computeStatus() {
    var now = spNow();
    var today = hoursFor(now.day);
    var isWeekend = now.day === 0 || now.day === 6;

    if (today && !today.closed && now.minutes >= today.open && now.minutes < today.close) {
      return { open: true, msg: "Aberto agora · fecha às " + fmtTime(today.close) };
    }
    if (today && !today.closed && now.minutes < today.open) {
      return { open: false, msg: "Fechado agora · abre hoje às " + fmtTime(today.open) };
    }
    // Procurar próximo dia aberto (1..7 dias à frente)
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      var sched = hoursFor(d);
      if (sched && !sched.closed) {
        var when = (i === 1) ? "amanhã" : dayLabelLower(d);
        var prefix = isWeekend ? "Fechado no fim de semana" : "Fechado agora";
        return { open: false, msg: prefix + " · abre " + when + " às " + fmtTime(sched.open) };
      }
    }
    return { open: false, msg: "Fechado no momento" };
  }
  function renderStatus() {
    var pill = $("#status-pill");
    if (pill) {
      var st = computeStatus();
      pill.classList.remove("is-open", "is-closed");
      pill.classList.add(st.open ? "is-open" : "is-closed");
      var txt = $(".status-pill__text", pill);
      if (txt) txt.textContent = st.msg;
      pill.setAttribute("aria-label", "Situação: " + st.msg);
    }
    // Tabela de horários
    var tbody = $("#hours-body");
    if (tbody) {
      tbody.innerHTML = "";
      var now = spNow();
      var order = [1, 2, 3, 4, 5, 6, 0];
      order.forEach(function (dnum) {
        var h = hoursFor(dnum);
        if (!h) return;
        var tr = el("tr");
        if (dnum === now.day) tr.className = "today";
        tr.appendChild(el("th", null, esc(h.label)));
        tr.appendChild(el("td", null, h.closed ? "Fechado" : (fmtTime(h.open) + " – " + fmtTime(h.close))));
        tbody.appendChild(tr);
      });
    }
    var hn = $("#hours-note");
    if (hn && S.hoursNote) hn.textContent = S.hoursNote;
  }

  /* -------- Serviços -------- */
  function renderServices() {
    var wrap = $("#services-list");
    if (!wrap || !S.services) return;
    wrap.innerHTML = "";
    S.services.forEach(function (s) {
      wrap.appendChild(el("span", "tag", esc(s)));
    });
  }

  /* -------- Mapa incorporado -------- */
  function renderMap() {
    var frame = $("#map-frame");
    if (frame && S.mapEmbed) frame.setAttribute("src", S.mapEmbed);
  }

  /* -------- Cabeçalho: efeito de scroll -------- */
  function headerScroll() {
    var header = $("#site-header");
    if (!header) return;
    var onScroll = function () {
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* -------- Nav ativa (aria-current) via scroll spy -------- */
  function scrollSpy() {
    var links = $all(".nav-link[data-spy]");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (l) { byId[l.getAttribute("data-spy")] = l; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.removeAttribute("aria-current"); });
          var link = byId[en.target.id];
          if (link) link.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) obs.observe(sec);
    });
  }

  /* -------- Menu mobile -------- */
  function mobileNav() {
    var body = document.body;
    var toggle = $("#nav-toggle");
    var panel = $("#mobile-nav");
    if (!toggle || !panel) return;
    var backdrop = $(".mobile-nav__backdrop", panel);
    var closeBtn = $(".mobile-nav__close", panel);
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      body.classList.add("mobile-open");
      toggle.setAttribute("aria-expanded", "true");
      var first = $(".m-link", panel);
      if (first) first.focus();
      document.addEventListener("keydown", onKey);
    }
    function close() {
      body.classList.remove("mobile-open");
      toggle.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onKey);
      if (lastFocus) lastFocus.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        var focusables = $all("a, button", panel).filter(function (x) { return x.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    toggle.addEventListener("click", function () {
      if (body.classList.contains("mobile-open")) close(); else open();
    });
    if (backdrop) backdrop.addEventListener("click", close);
    if (closeBtn) closeBtn.addEventListener("click", close);
    $all(".m-link", panel).forEach(function (l) { l.addEventListener("click", close); });
  }

  /* -------- Reveal on scroll -------- */
  function reveal() {
    var items = $all(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("in"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (i) { obs.observe(i); });
  }

  /* -------- Voltar ao topo -------- */
  function backToTop() {
    var btn = $("#to-top");
    if (!btn) return;
    var onScroll = function () {
      if (window.scrollY > 600) btn.classList.add("show"); else btn.classList.remove("show");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* -------- Lightbox da galeria -------- */
  function lightbox() {
    var lb = $("#lightbox");
    var items = $all(".gallery__item");
    if (!lb || !items.length) return;
    var imgEl = $("#lb-img"), capEl = $("#lb-cap");
    var closeBtn = $(".lb-close", lb), prevBtn = $(".lb-prev", lb), nextBtn = $(".lb-next", lb);
    var idx = 0, lastFocus = null;

    var data = items.map(function (it) {
      var img = $("img", it);
      return { src: it.getAttribute("data-full") || (img && img.currentSrc) || (img && img.src), alt: img ? img.getAttribute("alt") : "", cap: it.getAttribute("data-cap") || "" };
    });

    function show(i) {
      idx = (i + data.length) % data.length;
      var d = data[idx];
      imgEl.setAttribute("src", d.src);
      imgEl.setAttribute("alt", d.alt);
      capEl.textContent = d.cap;
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
      document.addEventListener("keydown", onKey);
    }
    function close() {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      if (lastFocus) lastFocus.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "Tab") {
        var f = [closeBtn, prevBtn, nextBtn];
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    items.forEach(function (it, i) {
      it.addEventListener("click", function () { open(i); });
      it.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
      });
    });
    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", function () { show(idx - 1); });
    nextBtn.addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  }

  /* -------- Init -------- */
  function init() {
    fillData();
    renderHighlights();
    renderMenu();
    renderEvents();
    renderArbor();
    renderReviews();
    renderServices();
    renderStatus();
    renderMap();
    headerScroll();
    scrollSpy();
    mobileNav();
    backToTop();
    lightbox();
    reveal();
    // Atualiza o status a cada 5 min (caso a aba fique aberta)
    setInterval(renderStatus, 5 * 60 * 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
