window.ContentPages = {
  cfg: null,

  async init() {
    if (this.cfg) return;
    this.cfg = await ComponentLoader.config("components/content-pages/content-pages.md");
    document.documentElement.style.setProperty(
      "--content-page-max",
      this.cfg.layout?.max_width || "1080px"
    );
  },

  async render(slug) {
    await this.init();

    const page = (this.cfg.pages || []).find(item => item.slug === slug);
    if (!page) return false;

    const parsed = MDConfig.parse(await ComponentLoader.text(page.source));
    const html = SimpleMarkdown.render(parsed.body);
    const headings = this.extractHeadings(parsed.body);
    const firstParagraph = this.firstParagraph(parsed.body);
    const showToc =
      this.cfg.layout?.show_toc !== false &&
      headings.length >= Number(this.cfg.layout?.toc_min_headings || 3);

    document.querySelector("#module-content-view").innerHTML = `
      <article class="content-page content-page--${page.template || "standard"}">
        <div class="content-page__panel">
          <header class="content-page__hero">
            <p class="content-page__eyebrow">${page.eyebrow || ""}</p>
            <h1>${parsed.data.title || this.firstHeading(parsed.body) || "Strona"}</h1>
            ${this.cfg.layout?.show_lead !== false && firstParagraph
              ? `<p class="content-page__lead">${firstParagraph}</p>`
              : ""}
          </header>

          <div class="content-page__layout">
            <div class="content-page__body">${html}</div>
            ${showToc ? `
              <aside class="content-page__toc">
                <h2>${this.cfg.layout?.toc_title || "Na tej stronie"}</h2>
                ${headings.map(item => `<a href="#${item.id}">${item.text}</a>`).join("")}
              </aside>
            ` : ""}
          </div>
        </div>
      </article>
    `;

    this.applyHeadingIds();
    document.querySelector("#module-content-view")
      .scrollIntoView({behavior:"smooth",block:"start"});

    return true;
  },

  firstHeading(md) {
    const match = md.match(/^#\s+(.+)$/m);
    return match ? match[1].trim() : "";
  },

  firstParagraph(md) {
    const clean = md
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line =>
        line &&
        !line.startsWith("#") &&
        !line.startsWith("-") &&
        !line.startsWith("*") &&
        !line.startsWith(">")
      );
    return clean[0] || "";
  },

  extractHeadings(md) {
    return md
      .split(/\r?\n/)
      .map(line => line.match(/^##\s+(.+)$/))
      .filter(Boolean)
      .map(match => ({
        text: match[1].trim(),
        id: this.slugify(match[1].trim())
      }));
  },

  applyHeadingIds() {
    document.querySelectorAll(".content-page__body h2").forEach(heading => {
      heading.id = this.slugify(heading.textContent);
    });
  },

  slugify(value) {
    return String(value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g,"")
      .replace(/[^a-z0-9]+/g,"-")
      .replace(/^-+|-+$/g,"");
  }
};
