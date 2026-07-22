window.CategoryBrowser = {
  cfg: null,
  projects: [],

  async init() {
    if (this.cfg) return;
    this.cfg = await ComponentLoader.config("components/category-browser/category-browser.md");
    this.projects = await PublicData.projects();

    document.documentElement.style.setProperty(
      "--category-columns-desktop",
      this.cfg.layout?.columns_desktop || 3
    );
    document.documentElement.style.setProperty(
      "--category-columns-tablet",
      this.cfg.layout?.columns_tablet || 2
    );
    document.documentElement.style.setProperty(
      "--category-columns-mobile",
      this.cfg.layout?.columns_mobile || 1
    );
  },

  async render(slug) {
    await this.init();

    const category = (this.cfg.categories || []).find(item => item.slug === slug);
    if (!category) return false;

    const dictionary = await this.loadDictionary(category.dictionary);
    const entries = this.buildEntries(dictionary, category.field);

    document.querySelector("#module-content-view").innerHTML = `
      <section class="category-browser">
        <div class="category-browser__panel">
          <header class="category-browser__header">
            <h1>${category.title}</h1>
            <p>${category.subtitle || ""}</p>
          </header>

          <div class="category-browser__toolbar">
            <input id="categoryBrowserSearch" type="search"
                   placeholder="Szukaj w kategorii ${category.title.toLowerCase()}...">
            <span id="categoryBrowserSummary" class="category-browser__summary"></span>
          </div>

          <div id="categoryBrowserGrid" class="category-browser__grid"></div>
        </div>
      </section>
    `;

    const input = document.querySelector("#categoryBrowserSearch");
    input.addEventListener("input", () =>
      this.draw(entries, input.value, category)
    );

    this.draw(entries, "", category);
    document.querySelector("#module-content-view")
      .scrollIntoView({behavior:"smooth",block:"start"});

    return true;
  },

  async loadDictionary(path) {
    try {
      const parsed = MDConfig.parse(await ComponentLoader.text(path));
      return Array.isArray(parsed.data.items) ? parsed.data.items : [];
    } catch (error) {
      return [];
    }
  },

  buildEntries(dictionary, field) {
    const byId = new Map(
      dictionary.map(item => [
        item.id,
        {
          id: item.id,
          name: item.name || this.label(item.id),
          description: item.description || "",
          projects: []
        }
      ])
    );

    this.projects.forEach(project => {
      const values = Array.isArray(project.data[field])
        ? project.data[field]
        : [];

      values.forEach(value => {
        if (!byId.has(value)) {
          byId.set(value, {
            id: value,
            name: this.label(value),
            description: "",
            projects: []
          });
        }

        byId.get(value).projects.push(project);
      });
    });

    return [...byId.values()]
      .filter(entry => entry.projects.length > 0)
      .sort((a,b) =>
        (b.projects.length - a.projects.length) ||
        a.name.localeCompare(b.name,"pl")
      );
  },

  draw(entries, query, category) {
    const q = String(query || "").trim().toLowerCase();
    const maxItems = Number(this.cfg.layout?.max_items || 100);

    const filtered = entries
      .filter(entry =>
        !q ||
        `${entry.name} ${entry.description}`.toLowerCase().includes(q)
      )
      .slice(0,maxItems);

    const openFirst = this.cfg.display?.open_first_item !== false;

    document.querySelector("#categoryBrowserGrid").innerHTML =
      filtered.map((entry,index) => `
        <article class="category-item ${index === 0 && openFirst ? "open" : ""}">
          <button class="category-item__toggle" type="button"
                  aria-expanded="${index === 0 && openFirst}">
            <span class="category-item__heading">
              <span class="category-item__name">${entry.name}</span>
              ${entry.description
                ? `<span class="category-item__description">${entry.description}</span>`
                : ""}
            </span>
            ${this.cfg.display?.show_counts !== false
              ? `<span class="category-item__count">${entry.projects.length}</span>`
              : ""}
          </button>

          <div class="category-item__projects">
            ${entry.projects.map(project => `
              <a class="category-project" href="#/projekt/${project.data.id}">
                <span>${project.data.short_title || project.data.title}</span>
                <span class="category-project__arrow">→</span>
              </a>
            `).join("")}
          </div>
        </article>
      `).join("") ||
      `<div class="category-browser__empty">Brak wyników.</div>`;

    document.querySelector("#categoryBrowserSummary").textContent =
      `${filtered.length} pozycji • ${category.title}`;

    document.querySelectorAll(".category-item__toggle").forEach(button => {
      button.addEventListener("click", () => {
        const item = button.closest(".category-item");
        const open = item.classList.toggle("open");
        button.setAttribute("aria-expanded",String(open));
      });
    });
  },

  label(value) {
    return String(value || "")
      .replaceAll("_"," ")
      .replace(/(^|\s)\S/g,letter => letter.toUpperCase());
  }
};
