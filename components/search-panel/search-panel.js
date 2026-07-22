window.SearchPanel = {
  cfg: null,
  projects: [],
  activeFilter: null,

  async render() {
    this.cfg = await ComponentLoader.config("components/search-panel/search-panel.md");
    if (this.cfg.visible === false) return;

    this.projects = await PublicData.projects();

    const filters = (this.cfg.filters || []).map(filter => `
      <button class="search-panel__filter" type="button" data-filter="${filter.id}">
        ${filter.label}
      </button>
    `).join("");

    const branches = (this.cfg.explorer?.branches || []).map((branch, index) => `
      <section class="explorer-branch ${index === 0 && this.cfg.explorer?.expand_first_branch !== false ? "open" : ""}"
               data-explorer-branch="${branch.id}">
        <button class="explorer-branch__toggle" type="button"
                aria-expanded="${index === 0 && this.cfg.explorer?.expand_first_branch !== false}">
          <span class="explorer-branch__label">
            <span class="explorer-branch__chevron">›</span>
            <span>${branch.label}</span>
          </span>
          <span class="explorer-branch__count" data-explorer-count="${branch.id}">0</span>
        </button>
        <div class="explorer-branch__content" data-explorer-content="${branch.id}"></div>
      </section>
    `).join("");

    document.querySelector("#module-search-panel").innerHTML = `
      <div id="searchBackdrop" class="search-backdrop"></div>
      <section id="searchPanel" class="search-panel" aria-hidden="true">
        <div class="search-panel__inner">
          <div class="search-panel__head">
            <h2>${this.cfg.explorer?.title || "Explorer portfolio"}</h2>
            <button id="searchPanelClose" class="search-panel__close" type="button">
              ${this.cfg.close_label || "Zamknij"}
            </button>
          </div>

          <div class="search-panel__search">
            <input id="searchPanelInput" type="search"
                   placeholder="${this.cfg.search?.placeholder || ""}">
          </div>

          <div class="search-panel__layout">
            <section class="search-panel__left">
              <div class="search-panel__filters">${filters}</div>
              <div id="searchPanelResults" class="search-panel__results"></div>
            </section>

            <aside class="search-panel__explorer">
              <div class="explorer-tree">${branches}</div>
            </aside>
          </div>
        </div>
      </section>
    `;

    this.populateExplorer();
    this.bind();
    this.renderProjectResults(this.projects, "Wszystkie projekty");
  },

  publicProjects() {
    return this.projects.filter(project => project.data.published !== false);
  },

  values(field) {
    return [...new Set(
      this.publicProjects().flatMap(project =>
        Array.isArray(project.data[field]) ? project.data[field] : []
      )
    )].sort((a, b) => String(a).localeCompare(String(b), "pl"));
  },

  populateExplorer() {
    const projectList = this.publicProjects();

    this.putBranch("projects", projectList, project => `
      <a class="explorer-link explorer-link--project" href="#/projekt/${project.data.id}">
        <span>${project.data.short_title || project.data.title}</span>
        <span class="explorer-link__rating">${project.data.portfolio_rating || ""}</span>
      </a>
    `);

    this.putBranch("competencies", this.values("competencies"), value =>
      this.taxonomyLink("competencies", value)
    );
    this.putBranch("technologies", this.values("technologies"), value =>
      this.taxonomyLink("technologies", value)
    );
    this.putBranch("industries", this.values("industries"), value =>
      this.taxonomyLink("industries", value)
    );
    this.putBranch("effects", this.values("effects"), value =>
      this.taxonomyLink("effects", value)
    );
    this.putBranch("documents", this.values("document_types"), value =>
      this.taxonomyLink("document_types", value)
    );
  },

  putBranch(id, items, formatter) {
    const content = document.querySelector(`[data-explorer-content="${id}"]`);
    const count = document.querySelector(`[data-explorer-count="${id}"]`);
    if (content) content.innerHTML = items.map(formatter).join("");
    if (count) count.textContent = items.length;
  },

  taxonomyLink(field, value) {
    return `
      <a class="explorer-link"
         href="#/projekty?${field}=${encodeURIComponent(value)}">
        ${this.label(value)}
      </a>
    `;
  },

  bind() {
    const topInput = document.querySelector("#portfolioSearchInput");
    const panelInput = document.querySelector("#searchPanelInput");
    const panel = document.querySelector("#searchPanel");
    const backdrop = document.querySelector("#searchBackdrop");
    const closeButton = document.querySelector("#searchPanelClose");

    const open = () => {
      panel.classList.add("open");
      backdrop.classList.add("open");
      panel.setAttribute("aria-hidden", "false");
      document.body.classList.add("search-open");
      panelInput.value = topInput.value;
      requestAnimationFrame(() => panelInput.focus());
    };

    const close = () => {
      panel.classList.remove("open");
      backdrop.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
      document.body.classList.remove("search-open");
    };

    topInput.addEventListener("focus", open);
    topInput.addEventListener("click", open);
    topInput.addEventListener("input", () => {
      panelInput.value = topInput.value;
      this.activeFilter = null;
      this.clearActiveFilterButtons();
      this.search(topInput.value);
    });

    panelInput.addEventListener("input", () => {
      topInput.value = panelInput.value;
      this.activeFilter = null;
      this.clearActiveFilterButtons();
      this.search(panelInput.value);
    });

    closeButton.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    addEventListener("keydown", event => {
      if (event.key === "Escape") close();
    });

    document.querySelectorAll(".explorer-branch__toggle").forEach(button => {
      button.addEventListener("click", () => {
        const branch = button.closest(".explorer-branch");
        const isOpen = branch.classList.toggle("open");
        button.setAttribute("aria-expanded", String(isOpen));
      });
    });

    document.querySelectorAll("[data-filter]").forEach(button => {
      button.addEventListener("click", () => {
        const field = button.dataset.filter;
        this.activeFilter = field;
        this.clearActiveFilterButtons();
        button.classList.add("active");
        this.renderTaxonomyResults(field);
      });
    });

    panel.addEventListener("click", event => {
      if (event.target.closest("a")) close();
    });
  },

  clearActiveFilterButtons() {
    document.querySelectorAll("[data-filter]").forEach(button =>
      button.classList.remove("active")
    );
  },

  search(query) {
    const q = String(query || "").trim().toLowerCase();

    const results = !q
      ? this.publicProjects()
      : this.publicProjects().filter(project => {
          const text = [
            project.data.title || "",
            project.data.short_title || "",
            project.data.subtitle || "",
            project.body || "",
            ...(project.data.competencies || []),
            ...(project.data.technologies || []),
            ...(project.data.industries || []),
            ...(project.data.effects || []),
            ...(project.data.roles || [])
          ].join(" ").toLowerCase();

          return text.includes(q);
        });

    this.renderProjectResults(
      results,
      q ? `Wyniki dla „${q}”` : "Wszystkie projekty"
    );
  },

  renderTaxonomyResults(field) {
    const values = this.values(field);
    const titleMap = {
      competencies: "Kompetencje",
      technologies: "Technologie",
      industries: "Branże",
      effects: "Efekty",
      document_types: "Dokumenty",
      roles: "Role"
    };

    const html = values.map(value => {
      const count = this.publicProjects().filter(project =>
        Array.isArray(project.data[field]) && project.data[field].includes(value)
      ).length;

      return `
        <a class="search-result"
           href="#/projekty?${field}=${encodeURIComponent(value)}">
          <span>${this.label(value)}</span>
          <span class="search-result__meta">${count} proj.</span>
        </a>
      `;
    }).join("");

    document.querySelector("#searchPanelResults").innerHTML = `
      <div class="search-panel__results-title">
        <strong>${titleMap[field] || this.label(field)}</strong>
        <span>${values.length} pozycji</span>
      </div>
      ${html || "<span>Brak danych.</span>"}
    `;
  },

  renderProjectResults(projects, title) {
    const html = projects.map(project => `
      <a class="search-result" href="#/projekt/${project.data.id}">
        <span>${project.data.short_title || project.data.title}</span>
        <span class="search-result__meta">${project.data.portfolio_rating || ""}</span>
      </a>
    `).join("");

    document.querySelector("#searchPanelResults").innerHTML = `
      <div class="search-panel__results-title">
        <strong>${title}</strong>
        <span>${projects.length} wyników</span>
      </div>
      ${html || "<span>Brak wyników.</span>"}
    `;
  },

  label(value) {
    return String(value)
      .replaceAll("_", " ")
      .replace(/(^|\s)\S/g, letter => letter.toUpperCase());
  }
};
