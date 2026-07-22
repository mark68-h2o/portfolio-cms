window.Workflow = {
  async render() {
    const cfg = await ComponentLoader.config("components/workflow/workflow.md");
    if (cfg.visible === false) return;

    document.documentElement.style.setProperty(
      "--workflow-overlap",
      cfg.position?.overlap_previous || "22px"
    );
    document.documentElement.style.setProperty(
      "--workflow-max-width",
      cfg.position?.max_width || "1180px"
    );

    const steps = (cfg.steps || []).map((step, index) => {
      const details = (step.details || [])
        .map(item => `<li>${item}</li>`)
        .join("");

      return `
        <article class="workflow-step">
          <button class="workflow-step__button" type="button" aria-expanded="false">
            <span class="workflow-step__number">${String(index + 1).padStart(2, "0")}</span>
            <span class="workflow-step__title">${step.title}</span>
            <span class="workflow-step__short">${step.short || ""}</span>
          </button>
          <div class="workflow-step__details">
            <ul>${details}</ul>
          </div>
        </article>
      `;
    }).join("");

    document.querySelector("#module-workflow").innerHTML = `
      <section class="workflow-module" aria-label="${cfg.title || "Mój sposób pracy"}">
        <div class="workflow-panel">
          <header class="workflow-header">
            <h2>${cfg.title || ""}</h2>
            <p>${cfg.subtitle || ""}</p>
          </header>
          <div class="workflow-steps">${steps}</div>
        </div>
      </section>
    `;

    this.bind();
  },

  bind() {
    document.querySelectorAll(".workflow-step__button").forEach(button => {
      button.addEventListener("click", () => {
        const step = button.closest(".workflow-step");
        const open = step.classList.toggle("open");
        button.setAttribute("aria-expanded", String(open));
      });
    });
  }
};
