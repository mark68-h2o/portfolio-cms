
window.Hero={
  async render(){
    const cfg=await ComponentLoader.config("components/hero/hero.md");
    document.querySelector("#module-hero").innerHTML=`
      <section class="hero" style="background-image:url('${cfg.background}')">
        <div class="hero__content">
          <img class="hero__logo" src="${cfg.logo?.src||""}" alt="${cfg.logo?.alt||""}">
        </div>
      </section>`;
  }
};
