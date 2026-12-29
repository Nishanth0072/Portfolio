/**
 * Suwin J — Portfolio Interactivity & Rendering
 * Pure vanilla JS, zero external dependencies, works on file:// and https://.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Icons & Bespoke Theme-Aware SVG Artwork
     ------------------------------------------------------------------------ */
  const FOCUS_ICONS = {
    ml: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><circle cx="8.5" cy="14.5" r="1.5"/><circle cx="13.5" cy="10.5" r="1.5"/><circle cx="18" cy="6.5" r="1.5"/><path d="M8.5 14.5 13.5 10.5 18 6.5"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3"/></svg>`,
    nlp: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>`,
    eng: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
  };

  function getProjectVisualSvg(type) {
    switch (type) {
      case "vision":
        return `
          <svg viewBox="0 0 420 160" fill="none" aria-hidden="true">
            <rect x="26" y="28" width="96" height="104" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <rect x="40" y="42" width="68" height="76" rx="8" fill="var(--accent-soft)"/>
            <circle cx="74" cy="74" r="18" fill="var(--warm)" fill-opacity="0.28"/>
            <circle cx="74" cy="74" r="8" fill="var(--warm)" fill-opacity="0.7"/>
            <path d="M40 100 Q60 80 78 96 T108 86" stroke="var(--accent)" stroke-width="2" fill="none"/>

            <path d="M126 80h26" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 4"/>
            <rect x="156" y="38" width="24" height="84" rx="6" fill="var(--accent)" fill-opacity="0.24" stroke="var(--accent)" stroke-width="1.2"/>
            <rect x="190" y="50" width="20" height="60" rx="6" fill="var(--accent)" fill-opacity="0.4" stroke="var(--accent)" stroke-width="1.2"/>
            <rect x="220" y="60" width="16" height="40" rx="5" fill="var(--accent)" fill-opacity="0.65"/>

            <path d="M242 80h26" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 4"/>
            <rect x="272" y="28" width="122" height="104" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <text x="290" y="54" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ink-subtle)" letter-spacing="0.06em">CONFUSION VIEW</text>
            <g transform="translate(290, 64)">
              <rect x="0" y="0" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.82"/>
              <rect x="30" y="0" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.14"/>
              <rect x="60" y="0" width="26" height="16" rx="3" fill="var(--warm)" fill-opacity="0.22"/>
              <rect x="0" y="20" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.12"/>
              <rect x="30" y="20" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.72"/>
              <rect x="60" y="20" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.15"/>
              <rect x="0" y="40" width="26" height="16" rx="3" fill="var(--warm)" fill-opacity="0.16"/>
              <rect x="30" y="40" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.14"/>
              <rect x="60" y="40" width="26" height="16" rx="3" fill="var(--accent)" fill-opacity="0.9"/>
            </g>
          </svg>`;

      case "tabular":
        return `
          <svg viewBox="0 0 380 160" fill="none" aria-hidden="true">
            <rect x="18" y="24" width="166" height="112" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <text x="34" y="48" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ink-subtle)" letter-spacing="0.06em">CALIBRATION</text>
            <line x1="38" y1="118" x2="164" y2="118" stroke="var(--border-strong)" stroke-width="1.2"/>
            <line x1="38" y1="60" x2="38" y2="118" stroke="var(--border-strong)" stroke-width="1.2"/>
            <line x1="38" y1="118" x2="162" y2="62" stroke="var(--ink-subtle)" stroke-width="1.2" stroke-dasharray="4 4"/>
            <path d="M38 116 C68 106, 94 94, 118 76 C134 65, 148 63, 162 61" stroke="var(--accent)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <circle cx="72" cy="102" r="4" fill="var(--warm)"/>
            <circle cx="114" cy="79" r="4" fill="var(--accent)"/>
            <circle cx="152" cy="63" r="4" fill="var(--accent)"/>

            <rect x="200" y="24" width="162" height="112" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <text x="216" y="48" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ink-subtle)" letter-spacing="0.06em">FEATURE WEIGHT</text>
            <rect x="216" y="62" width="128" height="10" rx="5" fill="var(--surface-soft)"/>
            <rect x="216" y="62" width="106" height="10" rx="5" fill="var(--accent)"/>
            <rect x="216" y="80" width="128" height="10" rx="5" fill="var(--surface-soft)"/>
            <rect x="216" y="80" width="84" height="10" rx="5" fill="var(--accent)" fill-opacity="0.72"/>
            <rect x="216" y="98" width="128" height="10" rx="5" fill="var(--surface-soft)"/>
            <rect x="216" y="98" width="60" height="10" rx="5" fill="var(--warm)"/>
            <rect x="216" y="116" width="128" height="10" rx="5" fill="var(--surface-soft)"/>
            <rect x="216" y="116" width="38" height="10" rx="5" fill="var(--accent)" fill-opacity="0.45"/>
          </svg>`;

      case "rag":
        return `
          <svg viewBox="0 0 380 160" fill="none" aria-hidden="true">
            <rect x="20" y="24" width="90" height="32" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
            <rect x="32" y="35" width="52" height="4" rx="2" fill="var(--accent)" fill-opacity="0.5"/>
            <rect x="32" y="43" width="36" height="4" rx="2" fill="var(--ink-subtle)" fill-opacity="0.35"/>

            <rect x="20" y="64" width="90" height="32" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
            <rect x="32" y="75" width="58" height="4" rx="2" fill="var(--accent)"/>
            <rect x="32" y="83" width="44" height="4" rx="2" fill="var(--warm)" fill-opacity="0.8"/>

            <rect x="20" y="104" width="90" height="32" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/>
            <rect x="32" y="115" width="48" height="4" rx="2" fill="var(--ink-subtle)" fill-opacity="0.4"/>
            <rect x="32" y="123" width="60" height="4" rx="2" fill="var(--ink-subtle)" fill-opacity="0.28"/>

            <path d="M110 40 C140 40, 146 80, 178 80" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="4 4"/>
            <path d="M110 80 H178" stroke="var(--accent)" stroke-width="2"/>
            <path d="M110 120 C140 120, 146 80, 178 80" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="4 4"/>

            <circle cx="198" cy="80" r="22" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
            <circle cx="198" cy="80" r="7" fill="var(--accent)"/>

            <path d="M220 80 H252" stroke="var(--accent)" stroke-width="2"/>
            <rect x="252" y="34" width="108" height="92" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <text x="268" y="56" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--warm)" letter-spacing="0.06em">CITED ANSWER</text>
            <rect x="268" y="68" width="76" height="6" rx="3" fill="var(--ink)" fill-opacity="0.25"/>
            <rect x="268" y="80" width="64" height="6" rx="3" fill="var(--ink)" fill-opacity="0.18"/>
            <rect x="268" y="96" width="38" height="16" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
            <text x="277" y="107" font-family="JetBrains Mono, monospace" font-size="8" fill="var(--accent)">[p.12]</text>
            <rect x="311" y="96" width="34" height="16" rx="8" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1"/>
            <text x="318" y="107" font-family="JetBrains Mono, monospace" font-size="8" fill="var(--warm)">[p.4]</text>
          </svg>`;

      case "workspace":
      default:
        return `
          <svg viewBox="0 0 420 160" fill="none" aria-hidden="true">
            <rect x="22" y="22" width="376" height="116" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <rect x="22" y="22" width="376" height="26" rx="14" fill="var(--surface-soft)"/>
            <rect x="22" y="36" width="376" height="12" fill="var(--surface-soft)"/>
            <circle cx="38" cy="35" r="3.5" fill="var(--warm)" fill-opacity="0.8"/>
            <circle cx="50" cy="35" r="3.5" fill="var(--accent)" fill-opacity="0.65"/>
            <circle cx="62" cy="35" r="3.5" fill="var(--ink-subtle)" fill-opacity="0.4"/>
            <text x="82" y="38" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ink-subtle)">experiment-compare / runs</text>

            <rect x="38" y="62" width="108" height="60" rx="10" fill="var(--bg)" stroke="var(--border)"/>
            <text x="50" y="79" font-family="JetBrains Mono, monospace" font-size="8" fill="var(--ink-subtle)">RUN A · BASELINE</text>
            <path d="M50 110 L70 100 L90 103 L110 92 L134 90" stroke="var(--ink-subtle)" stroke-width="2" fill="none" stroke-linecap="round"/>

            <rect x="156" y="62" width="108" height="60" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
            <text x="168" y="79" font-family="JetBrains Mono, monospace" font-size="8" fill="var(--accent)">RUN B · TUNED</text>
            <path d="M168 112 L188 102 L208 92 L228 84 L252 78" stroke="var(--accent)" stroke-width="2.2" fill="none" stroke-linecap="round"/>

            <rect x="274" y="62" width="108" height="60" rx="10" fill="var(--warm-soft)" stroke="var(--warm)" stroke-opacity="0.45"/>
            <text x="286" y="79" font-family="JetBrains Mono, monospace" font-size="8" fill="var(--warm)">SLICE CHECK</text>
            <rect x="286" y="92" width="84" height="6" rx="3" fill="var(--surface)"/>
            <rect x="286" y="92" width="66" height="6" rx="3" fill="var(--warm)"/>
            <rect x="286" y="104" width="84" height="6" rx="3" fill="var(--surface)"/>
            <rect x="286" y="104" width="48" height="6" rx="3" fill="var(--accent)"/>
          </svg>`;
    }
  }

  /* ------------------------------------------------------------------------
     Populate Content from data.js
     ------------------------------------------------------------------------ */
  function hydrateIdentity() {
    const id = DATA.identity;
    document.title = `${id.name} — ${id.degreeShort} Portfolio`;
    $("#brand-monogram").textContent = id.monogram;
    $("#brand-name").textContent = id.name;
    $("#hero-eyebrow-text").textContent = id.availability
      ? `${id.availability} · ${id.degreeShort}`
      : id.roleEyebrow;
    $("#hero-name").textContent = id.name;
    $("#hero-headline-accent").textContent = id.headlineAccent;
    $("#hero-headline-rest").textContent = id.headlineRest;
    $("#hero-lead").textContent = id.lead;
    $("#hero-email-text").textContent = id.email;

    const portrait = $("#hero-portrait");
    portrait.src = id.portrait;
    portrait.alt = id.portraitAlt;

    $("#meta-discipline").textContent = id.department;
    $("#meta-institution").textContent = id.institution;
    $("#meta-location").textContent = id.location;
    const metaEmail = $("#meta-email");
    metaEmail.textContent = id.email;
    metaEmail.href = `mailto:${id.email}`;

    $("#contact-heading").textContent = DATA.contact.heading;
    $("#contact-sub").textContent = DATA.contact.subcopy;
    const contactEmail = $("#contact-email-link");
    contactEmail.textContent = id.email;
    contactEmail.href = `mailto:${id.email}`;
    $("#contact-mailto-btn").href = `mailto:${id.email}`;

    const year = new Date().getFullYear();
    $("#footer-copy").textContent = `© ${year} ${id.name} · ${id.degreeShort}, ${id.institution}`;
  }

  function renderSocialLinks() {
    const defs = [
      { key: "github", label: "GitHub" },
      { key: "linkedin", label: "LinkedIn" },
      { key: "kaggle", label: "Kaggle" },
      { key: "resume", label: "Resume ↗" }
    ];
    const items = defs.filter((d) => DATA.links && String(DATA.links[d.key] || "").trim().length > 0);
    if (!items.length) return;

    const markup = items
      .map((d) => `<a class="social-link" href="${esc(DATA.links[d.key])}" target="_blank" rel="noopener noreferrer">${esc(d.label)}</a>`)
      .join("");

    [$("#hero-social-links"), $("#contact-social-links")].forEach((container) => {
      container.innerHTML = markup;
      container.hidden = false;
    });
  }

  function renderAbout() {
    $("#about-paragraphs").innerHTML = DATA.about.paragraphs
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");

    $("#about-facts").innerHTML = DATA.about.facts
      .map((fact) => {
        if (fact.isEmail) {
          return `
            <div class="fact-card">
              <span class="fact-label">${esc(fact.label)}</span>
              <button class="fact-email-btn" type="button" data-copy-email="${esc(fact.value)}">${esc(fact.value)}</button>
            </div>`;
        }
        return `
          <div class="fact-card">
            <span class="fact-label">${esc(fact.label)}</span>
            <span class="fact-value">${esc(fact.value)}</span>
          </div>`;
      })
      .join("");
  }

  function renderFocus() {
    $("#focus-grid").innerHTML = DATA.focusAreas
      .map((area) => `
        <article class="focus-card reveal">
          <div class="focus-top">
            <span class="focus-num">${esc(area.index)}</span>
            <span class="focus-icon">${FOCUS_ICONS[area.id] || FOCUS_ICONS.ml}</span>
          </div>
          <h3>${esc(area.title)}</h3>
          <p>${esc(area.summary)}</p>
          <div class="tag-list">
            ${area.topics.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <button class="focus-jump" type="button" data-filter-jump="${esc(area.id)}">
            <span>View matching work</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </button>
        </article>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     Projects, Filters & Case-Study Modal
     ------------------------------------------------------------------------ */
  let activeFilter = "all";
  let lastFocusedEl = null;

  function renderProjectsSection() {
    const projects = DATA.projects || [];
    const hasTemplates = projects.some((p) => p.isTemplate);
    $("#blueprint-notice").hidden = !hasTemplates;
    $("#projects-heading").textContent = hasTemplates
      ? "Projects & Lab Blueprints"
      : "Selected Projects";

    const filterDefs = [
      { key: "all", label: "All" },
      { key: "ml", label: "Machine Learning" },
      { key: "cv", label: "Vision" },
      { key: "nlp", label: "NLP & AI" },
      { key: "eng", label: "Engineering" }
    ].filter((f) => f.key === "all" || projects.some((p) => p.filterKey === f.key));

    const tabsEl = $("#project-filters");
    tabsEl.innerHTML = filterDefs
      .map((f) => `
        <button
          class="filter-tab${f.key === activeFilter ? " active" : ""}"
          type="button"
          role="tab"
          aria-selected="${f.key === activeFilter}"
          data-filter="${esc(f.key)}"
        >${esc(f.label)}</button>`)
      .join("");

    renderProjectCards();
  }

  function renderProjectCards() {
    const projects = DATA.projects || [];
    const filtered = activeFilter === "all"
      ? projects
      : projects.filter((p) => p.filterKey === activeFilter);

    const grid = $("#projects-grid");
    grid.classList.toggle("is-filtered", activeFilter !== "all");

    grid.innerHTML = filtered
      .map((p) => `
        <button
          class="project-card${p.featured && activeFilter === "all" ? " is-featured" : ""} reveal is-visible"
          type="button"
          data-project-id="${esc(p.id)}"
          aria-label="Open details for ${esc(p.title)}"
        >
          <div class="project-visual">
            <div class="project-badges">
              <span class="badge">${esc(p.category)}</span>
              ${p.isTemplate ? `<span class="badge badge-blueprint">Starter Blueprint</span>` : `<span class="badge">${esc(p.year)}</span>`}
            </div>
            ${getProjectVisualSvg(p.visual)}
          </div>
          <div class="project-body">
            <h3 class="project-title">${esc(p.title)}</h3>
            <p class="project-tagline">${esc(p.tagline)}</p>
            <div class="project-footer">
              <div class="project-stack">
                ${p.stack.slice(0, 3).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
              </div>
              <span class="project-open">
                <span>Inspect</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8"></path>
                </svg>
              </span>
            </div>
          </div>
        </button>`)
      .join("");
  }

  function setProjectFilter(key) {
    activeFilter = key;
    $$(".filter-tab").forEach((btn) => {
      const isActive = btn.dataset.filter === key;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderProjectCards();
  }

  function openProjectModal(projectId) {
    const p = (DATA.projects || []).find((item) => item.id === projectId);
    if (!p) return;

    lastFocusedEl = document.activeElement;
    const modal = $("#project-modal");
    const hasRepo = Boolean(p.repoUrl && p.repoUrl.trim());
    const hasDemo = Boolean(p.demoUrl && p.demoUrl.trim());

    $("#modal-content").innerHTML = `
      <div class="modal-meta">
        <span class="badge">${esc(p.category)}</span>
        ${p.isTemplate ? `<span class="badge badge-blueprint">Starter Blueprint</span>` : `<span class="badge">${esc(p.year)}</span>`}
      </div>
      <h3 class="modal-title" id="modal-title">${esc(p.title)}</h3>
      <p class="modal-summary">${esc(p.summary)}</p>

      <div class="modal-visual">${getProjectVisualSvg(p.visual)}</div>

      <div class="modal-block">
        <h4>Problem Statement</h4>
        <p>${esc(p.problem)}</p>
      </div>

      <div class="modal-block">
        <h4>System Pipeline</h4>
        <div class="pipeline-row">
          ${p.pipeline
            .map((step, i) => `
              <span class="pipeline-step">${esc(step)}</span>
              ${i < p.pipeline.length - 1 ? `<span class="pipeline-arrow" aria-hidden="true">→</span>` : ""}`)
            .join("")}
        </div>
      </div>

      <div class="modal-block">
        <h4>Engineering Approach</h4>
        <ol class="modal-list">
          ${p.approach.map((step) => `<li>${esc(step)}</li>`).join("")}
        </ol>
      </div>

      <div class="modal-block">
        <h4>${p.isTemplate ? "Evaluation Metrics to Track" : "Evaluation Metrics"}</h4>
        <div class="metrics-grid">
          ${p.metricsToTrack.map((m) => `<div class="metric-chip">${esc(m)}</div>`).join("")}
        </div>
      </div>

      <div class="modal-block">
        <h4>Stack</h4>
        <div class="tag-list">
          ${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-links">
        ${hasRepo ? `<a class="btn btn-primary" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View Repository ↗</a>` : ""}
        ${hasDemo ? `<a class="btn btn-secondary" href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
        ${!hasRepo && !hasDemo ? `<p class="modal-links-note">Replace this blueprint in <code>data.js</code> and add your <code>repoUrl</code> or <code>demoUrl</code> to enable live links.</p>` : ""}
      </div>
    `;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-dialog").scrollTop = 0;
    $("#modal-close").focus();
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function renderEducation() {
    const ed = DATA.education;
    const pills = [];
    if (DATA.identity.batch) pills.push(`<span class="badge">${esc(DATA.identity.batch)}</span>`);
    if (DATA.identity.cgpa) pills.push(`<span class="badge">CGPA ${esc(DATA.identity.cgpa)}</span>`);

    $("#edu-card").innerHTML = `
      <div class="edu-header">
        <div>
          <h3 class="edu-degree">${esc(ed.degree)}</h3>
          <p class="edu-major">${esc(ed.major)}</p>
        </div>
        ${pills.length ? `<div class="edu-meta-pills">${pills.join("")}</div>` : ""}
      </div>
      <p class="edu-institution">${esc(ed.institution)}</p>
      <p class="edu-location">${esc(ed.location)}</p>
      <p class="edu-summary">${esc(ed.summary)}</p>
      <span class="edu-course-label">Core Foundations &amp; Coursework</span>
      <div class="course-list">
        ${ed.coursework.map((c) => `<span class="course-pill">${esc(c)}</span>`).join("")}
      </div>
    `;

    const milestones = DATA.milestones || [];
    if (milestones.length) {
      $("#milestones-wrap").hidden = false;
      $("#milestones-list").innerHTML = milestones
        .map((m) => `
          <li class="milestone-item">
            <span class="milestone-date">${esc(m.date)}</span>
            <div>
              <h4 class="milestone-title">${esc(m.title)}</h4>
              <p class="milestone-org">${esc(m.org)}${m.type ? ` · ${esc(m.type)}` : ""}</p>
              ${m.detail ? `<p class="milestone-detail">${esc(m.detail)}</p>` : ""}
            </div>
          </li>`)
        .join("");
    }
  }

  function renderContactTopics() {
    $("#sender-topic").innerHTML = (DATA.contact.topics || ["General Hello"])
      .map((t) => `<option value="${esc(t)}">${esc(t)}</option>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     Clipboard & Toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyEmail(address = DATA.identity.email) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(address);
      } else {
        const ta = document.createElement("textarea");
        ta.value = address;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Copied ${address}`);
    } catch {
      showToast(address);
    }
  }

  /* ------------------------------------------------------------------------
     Theme Toggle, Mobile Menu, Header Shadow & Scroll Spy
     ------------------------------------------------------------------------ */
  function setupTheme() {
    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("suwin-portfolio-theme", next); } catch {}
      const meta = $("#meta-theme-color");
      if (meta) meta.setAttribute("content", next === "dark" ? "#0C1518" : "#F6F4EF");
    });
  }

  function setupMobileMenu() {
    const btn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");
    const close = () => {
      drawer.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    };

    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      drawer.hidden = open;
      btn.setAttribute("aria-expanded", String(!open));
    });

    drawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!drawer.hidden) close();
        closeProjectModal();
      }
    });
  }

  function setupScrollBehaviors() {
    const header = $("#site-header");
    const navLinks = $$(".site-nav a");
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      $$(".reveal").forEach((el) => revealObserver.observe(el));

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => spyObserver.observe(s));
    } else {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Subtle Interactive Vector-Field Canvas inside Portrait Stage
     Quietly evokes ML vector spaces without distracting from the portrait.
     ------------------------------------------------------------------------ */
  function setupVectorCanvas() {
    const canvas = $("#vector-canvas");
    const stage = $("#portrait-stage");
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointer = { x: 0.5, y: 0.35, active: false };
    let t = 0;
    let rafId = null;

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function drawFrame() {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const lineStroke = isDark ? "rgba(130, 198, 210, 0.14)" : "rgba(31, 91, 102, 0.14)";
      const ringStroke = isDark ? "rgba(130, 198, 210, 0.12)" : "rgba(31, 91, 102, 0.1)";
      const dotFill = isDark ? "rgba(224, 150, 104, 0.38)" : "rgba(184, 101, 53, 0.32)";

      const cx = width * 0.5;
      const cy = height * 0.4;
      const px = pointer.active ? (pointer.x - 0.5) * 18 : 0;
      const py = pointer.active ? (pointer.y - 0.5) * 14 : 0;

      // Concentric orbital rings framing the portrait
      ctx.strokeStyle = ringStroke;
      ctx.lineWidth = 1;
      [0.34, 0.48, 0.64].forEach((scale, idx) => {
        ctx.beginPath();
        const r = Math.min(width, height) * scale;
        const driftX = Math.sin(t * 0.35 + idx) * 4;
        const driftY = Math.cos(t * 0.28 + idx) * 3;
        ctx.arc(cx + driftX - px * 0.25 * idx, cy + driftY - py * 0.25 * idx, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Flowing gentle contour lines behind the shoulders
      ctx.strokeStyle = lineStroke;
      ctx.lineWidth = 1.1;
      const rows = 9;
      for (let i = 0; i < rows; i++) {
        const baseY = height * (0.1 + (i / (rows - 1)) * 0.8);
        ctx.beginPath();
        for (let x = -10; x <= width + 10; x += 24) {
          const wave = Math.sin(x * 0.014 + t * 0.6 + i * 0.7) * 10;
          const dx = x - pointer.x * width;
          const dy = baseY - pointer.y * height;
          const dist = Math.hypot(dx, dy);
          const pull = pointer.active ? Math.exp(-dist / 130) * 16 : 0;
          const y = baseY + wave + (dy > 0 ? pull : -pull) * 0.4;
          if (x === -10) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Sparse subtle node accents in the upper corners
      const nodes = [
        [0.16, 0.19], [0.28, 0.13], [0.81, 0.28], [0.86, 0.48], [0.14, 0.56]
      ];
      ctx.fillStyle = dotFill;
      nodes.forEach(([nx, ny], idx) => {
        const x = width * nx + Math.sin(t * 0.5 + idx * 1.3) * 5;
        const y = height * ny + Math.cos(t * 0.4 + idx * 1.7) * 5;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function loop() {
      t += 0.014;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.y = (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.active = true;
      if (reduceMotion) drawFrame();
    });

    stage.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    window.addEventListener("resize", resize);
    const themeObserver = new MutationObserver(() => drawFrame());
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    if (!reduceMotion && !rafId) {
      loop();
    }
  }

  /* ------------------------------------------------------------------------
     Event Delegation & Contact Form
     ------------------------------------------------------------------------ */
  function setupInteractions() {
    $("#hero-copy-email").addEventListener("click", () => copyEmail());
    $("#contact-copy-email").addEventListener("click", () => copyEmail());

    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-email]");
      if (copyBtn) {
        copyEmail(copyBtn.dataset.copyEmail);
        return;
      }

      const filterBtn = e.target.closest("[data-filter]");
      if (filterBtn) {
        setProjectFilter(filterBtn.dataset.filter);
        return;
      }

      const jumpBtn = e.target.closest("[data-filter-jump]");
      if (jumpBtn) {
        setProjectFilter(jumpBtn.dataset.filterJump);
        const section = $("#projects");
        if (section) section.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const card = e.target.closest("[data-project-id]");
      if (card) {
        openProjectModal(card.dataset.projectId);
      }
    });

    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target === $("#project-modal")) closeProjectModal();
    });

    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#sender-name").value.trim();
      const email = $("#sender-email").value.trim();
      const topic = $("#sender-topic").value;
      const message = $("#sender-message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and message.");
        return;
      }

      const subject = `[Portfolio · ${topic}] From ${name}`;
      const body = `Hi ${DATA.identity.firstName},\n\n${message}\n\n— ${name}\nReply to: ${email}`;
      const mailto = `mailto:${DATA.identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast("Opening email draft...");
      window.location.href = mailto;
    });
  }

  /* Init */
  hydrateIdentity();
  renderSocialLinks();
  renderAbout();
  renderFocus();
  renderProjectsSection();
  renderEducation();
  renderContactTopics();
  setupTheme();
  setupMobileMenu();
  setupInteractions();
  setupScrollBehaviors();
  setupVectorCanvas();
})();
