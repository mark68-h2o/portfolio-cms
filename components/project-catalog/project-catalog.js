window.ProjectCatalog = {
  cfg: null,
  projects: [],
  filters: {},
  query: "",

  async init() {
    if (this.cfg) return;
    this.cfg = await ComponentLoader.config("components/project-catalog/project-catalog.md");
    this.projects = await PublicData.projects();

    document.documentElement.style.setProperty(
      "--project-columns-desktop",
      this.cfg.layout?.columns_desktop || 3
    );
    document.documentElement.style.setProperty(
      "--project-columns-tablet",
      this.cfg.layout?.columns_tablet || 2
    );
    document.documentElement.style.setProperty(
      "--project-columns-mobile",
      this.cfg.layout?.columns_mobile || 1
    );
  },

  async renderList() {
    await this.init();
    this.readHashQuery();

    const filterOptions = (this.cfg.filters || []).map(filter => {
      const values = this.values(filter.id);
      return `
        <select data-project-filter="${filter.id}" aria-label="${filter.label}">
          <option value="">${filter.label}: wszystkie</option>
          ${values.map(value => `
            <option value="${value}" ${this.filters[filter.id] === value ? "selected" : ""}>
              ${this.label(value)}
            </option>
          `).join("")}
        </select>
      `;
    });

    document.querySelector("#module-content-view").innerHTML = `
      <section class="project-catalog">
        <div class="project-catalog__panel">
          <header class="project-catalog__header">
            <h1>${this.cfg.title || "Projekty"}</h1>
            <p>${this.cfg.subtitle || ""}</p>
          </header>

          <div class="project-catalog__toolbar">
            <input id="projectCatalogSearch" type="search"
                   value="${this.escape(this.query)}"
                   placeholder="${this.cfg.display?.search_placeholder || "Szukaj..."}">
            ${filterOptions.slice(0,2).join("")}
          </div>

          <div class="project-catalog__toolbar project-catalog__toolbar--second">
            ${filterOptions.slice(2).join("")}
          </div>

          <div id="projectCatalogActive" class="project-catalog__active"></div>
          <div id="projectCatalogSummary" class="project-catalog__summary"></div>
          <div id="projectCatalogGrid" class="project-catalog__grid"></div>
        </div>
      </section>
    `;

    this.bindList();
    this.drawList();
    document.querySelector("#module-content-view").scrollIntoView({behavior:"smooth",block:"start"});
  },

  async renderDetail(id) {
    await this.init();
    const project = this.projects.find(item => String(item.data.id) === String(id));

    if (!project) {
      document.querySelector("#module-content-view").innerHTML =
        `<section class="project-detail"><div class="project-detail__panel"><div class="project-detail__body"><h2>Nie znaleziono projektu</h2></div></div></section>`;
      return;
    }

    const meta = [
      project.data.year,
      project.data.client,
      project.data.status,
      project.data.portfolio_rating
    ].filter(Boolean);

    const relatedIds = Array.isArray(project.data.related_projects)
      ? project.data.related_projects
      : [];

    const related = relatedIds
      .map(rid => this.projects.find(item => String(item.data.id) === String(rid)))
      .filter(Boolean);

    document.querySelector("#module-content-view").innerHTML = `
      <article class="project-detail">
        <div class="project-detail__panel">
          <header class="project-detail__head">
            <a class="project-detail__back" href="#/projekty">← ${this.cfg.detail?.back_label || "Wróć"}</a>
            <h1>${project.data.title || project.data.short_title}</h1>
            <p class="project-detail__subtitle">${project.data.subtitle || ""}</p>
            <div class="project-detail__meta">
              ${meta.map(value => `<span>${value}</span>`).join("")}
            </div>
          </header>

          <div class="project-detail__body">
            ${SimpleMarkdown.render(project.body)}
          </div>

          ${related.length ? `
            <section class="project-detail__relations">
              <h2>Projekty powiązane</h2>
              <div class="project-related">
                ${related.map(item => `
                  <a href="#/projekt/${item.data.id}">
                    ${item.data.short_title || item.data.title}
                  </a>
                `).join("")}
              </div>
            </section>
          ` : ""}
        </div>
      </article>
    `;

    document.querySelector("#module-content-view").scrollIntoView({behavior:"smooth",block:"start"});
  },

  bindList() {
    const search = document.querySelector("#projectCatalogSearch");
    search.addEventListener("input", () => {
      this.query = search.value;
      this.drawList();
    });

    document.querySelectorAll("[data-project-filter]").forEach(select => {
      select.addEventListener("change", () => {
        const field = select.dataset.projectFilter;
        if (select.value) this.filters[field] = select.value;
        else delete this.filters[field];
        this.drawList();
      });
    });
  },

  drawList() {
    const q = this.query.trim().toLowerCase();

    const filtered = this.projects.filter(project => {
      const textMatch = !q || [
        project.data.title || "",
        project.data.short_title || "",
        project.data.subtitle || "",
        project.body || "",
        ...(project.data.competencies || []),
        ...(project.data.technologies || []),
        ...(project.data.industries || []),
        ...(project.data.effects || []),
        ...(project.data.roles || [])
      ].join(" ").toLowerCase().includes(q);

      const filtersMatch = Object.entries(this.filters).every(([field, value]) =>
        Array.isArray(project.data[field]) && project.data[field].includes(value)
      );

      return textMatch && filtersMatch;
    });

    document.querySelector("#projectCatalogGrid").innerHTML =
      filtered.map(project => this.card(project)).join("") ||
      `<div class="project-catalog__empty">Brak projektów spełniających wybrane kryteria.</div>`;

    document.querySelector("#projectCatalogSummary").textContent =
      `Wyświetlono ${filtered.length} z ${this.projects.length} projektów.`;

    this.drawActiveFilters();
  },

  card(project) {
    const tags = [
      ...(project.data.competencies || []),
      ...(project.data.industries || [])
    ].slice(0, Number(this.cfg.display?.max_tags || 4));

    return `
      <article class="project-card-v2">
        <div class="project-card-v2__top">
          <span class="project-card-v2__rating">${this.cfg.display?.show_rating !== false ? (project.data.portfolio_rating || "") : ""}</span>
          <span class="project-card-v2__status">${this.cfg.display?.show_status !== false ? this.label(project.data.status || "") : ""}</span>
        </div>
        <h2>${project.data.short_title || project.data.title}</h2>
        ${this.cfg.display?.show_subtitle !== false ? `<p class="project-card-v2__subtitle">${project.data.subtitle || ""}</p>` : ""}
        ${this.cfg.display?.show_tags !== false ? `
          <div class="project-card-v2__tags">
            ${tags.map(tag => `<span class="project-card-v2__tag">${this.label(tag)}</span>`).join("")}
          </div>
        ` : ""}
        <a class="project-card-v2__open" href="#/projekt/${project.data.id}">Otwórz projekt →</a>
      </article>
    `;
  },

  drawActiveFilters() {
    const active = [];

    if (this.query) {
      active.push({key:"query", label:`Tekst: ${this.query}`});
    }

    Object.entries(this.filters).forEach(([field, value]) => {
      active.push({key:field, label:this.label(value)});
    });

    const target = document.querySelector("#projectCatalogActive");
    target.innerHTML = active.map(item => `
      <span class="project-filter-chip">
        ${item.label}
        <button type="button" data-remove-filter="${item.key}" aria-label="Usuń filtr">×</button>
      </span>
    `).join("");

    target.querySelectorAll("[data-remove-filter]").forEach(button => {
      button.addEventListener("click", () => {
        const key = button.dataset.removeFilter;

        if (key === "query") {
          this.query = "";
          document.querySelector("#projectCatalogSearch").value = "";
        } else {
          delete this.filters[key];
          const select = document.querySelector(`[data-project-filter="${key}"]`);
          if (select) select.value = "";
        }

        this.drawList();
      });
    });
  },

  readHashQuery() {
    this.filters = {};
    this.query = "";

    const hash = location.hash.slice(1);
    const question = hash.indexOf("?");
    if (question < 0) return;

    const params = new URLSearchParams(hash.slice(question + 1));

    params.forEach((value, key) => {
      const aliases = {
        competency: "competencies",
        technology: "technologies",
        industry: "industries",
        effect: "effects",
        document: "document_types"
      };
      this.filters[aliases[key] || key] = value;
    });
  },

  values(field) {
    return [...new Set(
      this.projects.flatMap(project =>
        Array.isArray(project.data[field]) ? project.data[field] : []
      )
    )].sort((a,b) => String(a).localeCompare(String(b),"pl"));
  },

  label(value) {
    return String(value || "")
      .replaceAll("_"," ")
      .replace(/(^|\s)\S/g, letter => letter.toUpperCase());
  },

  escape(value) {
    return String(value || "")
      .replaceAll("&","&amp;")
      .replaceAll('"',"&quot;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;");
  }
};
