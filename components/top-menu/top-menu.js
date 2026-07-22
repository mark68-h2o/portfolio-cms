window.TopMenu={
  async render(){
    const c=await ComponentLoader.config("config/menu.md");
    const links=(c.items||[]).map(x=>`<a href="${x.href}">${x.label}</a>`).join("");
    const logo=c.brand?.logo||"images/logo/logo.png";
    const text=c.brand?.text||"";
    document.querySelector("#module-top-menu").innerHTML=`
      <header class="top-menu">
        <button class="top-menu__toggle" id="mobileMenuToggle" type="button" aria-label="Otwórz menu" aria-controls="mobileMenu" aria-expanded="false">☰</button>
        <a class="top-menu__brand" href="#/" aria-label="Marek Strug — strona główna">
          <img src="${logo}" alt="Marek Strug">
          <span>${text}</span>
        </a>
        <nav class="top-menu__nav" aria-label="Menu główne">${links}</nav>
        <nav class="top-menu__mobile" id="mobileMenu" aria-label="Menu mobilne">${links}</nav>
      </header>`;

    const toggle=document.querySelector("#mobileMenuToggle");
    const mobile=document.querySelector("#mobileMenu");
    const close=()=>{mobile.classList.remove("is-open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Otwórz menu");};
    toggle.addEventListener("click",()=>{
      const open=mobile.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded",String(open));
      toggle.setAttribute("aria-label",open?"Zamknij menu":"Otwórz menu");
    });
    mobile.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
    document.addEventListener("click",e=>{if(!e.target.closest(".top-menu"))close()});
    addEventListener("resize",()=>{if(innerWidth>1050)close()});
  }
};
