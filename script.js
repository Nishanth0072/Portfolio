/**
 * Minimal portfolio script — Suwin J
 */
(function () {
  "use strict";

  const d = window.PORTFOLIO_DATA;
  if (!d) return;

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Populate identity
  document.title = `${d.name} — B.E. AI & ML`;
  $("#brand-name").textContent = d.name;
  $("#hero-name").textContent = d.name;
  $("#hero-subtitle").textContent = d.subtitle;
  $("#hero-intro").textContent = d.intro;
  $("#hero-photo").src = d.portrait;
  $("#hero-photo").alt = `Portrait of ${d.name}`;
  $("#hero-mailto").href = `mailto:${d.email}`;
  $("#contact-mailto").href = `mailto:${d.email}`;
  $("#contact-email").href = `mailto:${d.email}`;
  $("#contact-email").textContent = d.email;
  $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${d.name}`;

  // Optional links
  const linkLabels = [
    ["github", "GitHub"],
    ["linkedin", "LinkedIn"],
    ["resume", "Resume"]
  ];
  const activeLinks = linkLabels.filter(([k]) => d.links && d.links[k]);
  if (activeLinks.length) {
    const row = $("#social-links");
    row.innerHTML = activeLinks
      .map(([k, label]) => `<a href="${esc(d.links[k])}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`)
      .join("");
    row.hidden = false;
  }

  // About & skills
  $("#about-text").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#skills-list").innerHTML = d.skills.map((s) => `<li>${esc(s)}</li>`).join("");

  // Projects
  const hasTemplate = d.projects.some((p) => p.isTemplate);
  $("#template-note").hidden = !hasTemplate;
  $("#project-list").innerHTML = d.projects
    .map((p) => {
      const titleHtml = p.url
        ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)} ↗</a>`
        : esc(p.title);
      return `
        <article class="project-item">
          <div>
            <h3 class="project-title">${titleHtml}</h3>
            <p class="project-desc">${esc(p.description)}</p>
          </div>
          <div class="project-meta">
            ${p.isTemplate ? `<span class="pill">Template</span><br>` : ""}
            <span>${esc(p.stack)}</span>
          </div>
        </article>`;
    })
    .join("");

  // Education
  $("#edu-institution").textContent = d.education.institution;
  $("#edu-degree").textContent = d.education.degree;
  $("#edu-location").textContent = d.education.location;
  const metaParts = [d.batch, d.cgpa ? `CGPA ${d.cgpa}` : ""].filter(Boolean);
  if (metaParts.length) {
    $("#edu-meta").textContent = metaParts.join(" · ");
    $("#edu-meta").hidden = false;
  }

  // Toast & copy email
  let timer;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(d.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = d.email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Copied ${d.email}`);
    } catch {
      showToast(d.email);
    }
  }

  $("#hero-copy").addEventListener("click", copyEmail);
  $("#contact-copy").addEventListener("click", copyEmail);

  // Theme toggle
  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("suwin-theme", next); } catch {}
    const m = $("#meta-theme");
    if (m) m.setAttribute("content", next === "dark" ? "#0E171A" : "#F7F5F0");
  });
})();
