/**
 * Minimal white-theme portfolio script — Suwin J
 */
(function () {
  "use strict";

  const d = window.PORTFOLIO_DATA;
  if (!d) return;

  // Clear any saved dark-mode preference from the earlier version
  try {
    localStorage.removeItem("suwin-theme");
    localStorage.removeItem("suwin-portfolio-theme");
  } catch (e) { }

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
  $("#contact-name").textContent = d.name;
  $("#contact-role").textContent = `B.E. AI & ML · ${d.education.institution}`;
  $("#contact-email").textContent = d.email;
  $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${d.name}`;

  // Phone contact
  const rawPhone = String(d.phone || "").trim();
  const digits = rawPhone.replace(/\D/g, "");
  const telHref = rawPhone
    ? `tel:${rawPhone.startsWith("+") ? "+" + digits : digits.length === 10 ? "+91" + digits : digits}`
    : "";
  const heroPhoneLink = $("#hero-phone-link");
  const contactPhoneRow = $("#contact-phone-row");
  const contactTel = $("#contact-tel");
  if (rawPhone) {
    $("#hero-phone").textContent = rawPhone;
    heroPhoneLink.href = telHref;
    $("#contact-phone").textContent = rawPhone;
    $("#contact-phone").href = telHref;
    contactTel.href = telHref;
    heroPhoneLink.hidden = false;
    contactPhoneRow.hidden = false;
    contactTel.hidden = false;
  } else {
    heroPhoneLink.hidden = true;
    contactPhoneRow.hidden = true;
    contactTel.hidden = true;
  }

  // LinkedIn & GitHub contact rows
  const bindProfileRow = (urlRaw, rowId, linkId, btnId) => {
    const url = String(urlRaw || "").trim();
    const row = $(rowId);
    if (url) {
      const label = url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/+$/, "");
      $(linkId).href = url;
      $(linkId).textContent = label;
      $(btnId).href = url;
      row.hidden = false;
    } else {
      row.hidden = true;
    }
  };
  bindProfileRow(d.links && d.links.linkedin, "#contact-linkedin-row", "#contact-linkedin", "#contact-linkedin-btn");
  bindProfileRow(d.links && d.links.github, "#contact-github-row", "#contact-github", "#contact-github-btn");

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
            ${p.isTemplate ? `<span class="pill">Template</span>` : ""}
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

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Copied ${text}`);
    } catch {
      showToast(text);
    }
  }

  $("#hero-copy").addEventListener("click", () => copyText(d.email));
  $("#contact-copy").addEventListener("click", () => copyText(d.email));
  $("#contact-copy-phone").addEventListener("click", () => copyText(rawPhone));
})();
