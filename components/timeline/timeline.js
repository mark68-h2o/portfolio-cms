window.Timeline={
  async render(){
    const cfg=await ComponentLoader.config("components/timeline/timeline.md");
    if(cfg.visible===false)return;
    document.documentElement.style.setProperty("--timeline-max-width",cfg.layout?.max_width||"1280px");
    document.documentElement.style.setProperty("--timeline-card-width",cfg.layout?.card_width||"300px");
    const items=[...(cfg.items||[])].sort((a,b)=>Number(a.sort_order||a.year||9999)-Number(b.sort_order||b.year||9999));
    const cards=items.map(item=>{
      const verified=item.date_verified!==false;
      const caps=(item.capabilities||[]).map(v=>`<span class="timeline-capability">${v}</span>`).join("");
      return `<article class="timeline-item"><div class="timeline-year ${verified?"":"timeline-year--unverified"}"><span>${item.year}</span>${!verified&&cfg.display?.show_unverified_dates!==false?'<span class="timeline-year__mark">data do sprawdzenia</span>':""}</div><div class="timeline-card"><div class="timeline-phase">${item.phase||""}</div><h3>${item.project_title||""}</h3>${cfg.display?.show_project_description!==false?`<p class="timeline-description">${item.description||""}</p>`:""}${cfg.display?.show_capabilities!==false?`<div class="timeline-capabilities">${caps}</div>`:""}${item.href?`<a class="timeline-link" href="${item.href}">Otwórz projekt →</a>`:""}</div></article>`;
    }).join("");
    document.querySelector("#module-timeline").innerHTML=`<section class="timeline-module"><div class="timeline-panel"><header class="timeline-header"><h2>${cfg.title||""}</h2><p>${cfg.subtitle||""}</p></header><div class="timeline-scroll"><div class="timeline-track">${cards}</div></div><p class="timeline-note">Oś pokazuje wybrane etapy rozwoju kompetencji. Nie jest pełną historią zatrudnienia.</p></div></section>`;
  }
};