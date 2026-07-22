
window.ExperienceMap={
  cfg:null,projects:[],activeView:"competencies",
  async render(){
    this.cfg=await ComponentLoader.config("components/experience-map/experience-map.md");
    if(this.cfg.visible===false)return;
    this.projects=await PublicData.projects();
    this.activeView=this.cfg.default_view||"competencies";
    const tabs=(this.cfg.views||[]).map(v=>`<button class="experience-map__tab ${v.id===this.activeView?"active":""}" type="button" data-map-view="${v.id}">${v.label}</button>`).join("");
    document.querySelector("#module-experience-map").innerHTML=`<section class="experience-map"><div class="experience-map__panel"><header class="experience-map__header"><div><h2>${this.cfg.title||""}</h2><p>${this.cfg.subtitle||""}</p></div><div class="experience-map__tabs">${tabs}</div></header><div class="experience-map__body"><div id="experienceMapGroups" class="experience-map__groups"></div></div></div></section>`;
    document.querySelectorAll("[data-map-view]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-map-view]").forEach(x=>x.classList.remove("active"));b.classList.add("active");this.draw(b.dataset.mapView)}));
    this.draw(this.activeView);
  },
  groupBy(field){
    const m=new Map();
    this.projects.forEach(p=>(Array.isArray(p.data[field])?p.data[field]:[]).forEach(v=>{if(!m.has(v))m.set(v,[]);m.get(v).push(p)}));
    return [...m.entries()].sort((a,b)=>(b[1].length-a[1].length)||a[0].localeCompare(b[0],"pl"));
  },
  draw(field){
    const maxG=Number(this.cfg.display?.max_groups||12),maxP=Number(this.cfg.display?.max_projects_per_group||8),show=this.cfg.display?.show_counts!==false;
    const html=this.groupBy(field).slice(0,maxG).map(([name,ps],i)=>`<article class="experience-group ${i===0?"open":""}"><button class="experience-group__toggle" type="button"><span class="experience-group__name">${this.label(name)}</span>${show?`<span class="experience-group__count">${ps.length}</span>`:""}</button><div class="experience-group__projects">${ps.slice(0,maxP).map(p=>`<a class="experience-project" href="#/projekt/${p.data.id}"><span>${p.data.short_title||p.data.title}</span><span class="experience-project__arrow">→</span></a>`).join("")}</div></article>`).join("");
    const target=document.querySelector("#experienceMapGroups");target.innerHTML=html||"<p>Brak danych.</p>";
    target.querySelectorAll(".experience-group__toggle").forEach(b=>b.addEventListener("click",()=>b.closest(".experience-group").classList.toggle("open")));
  },
  label(v){return String(v).replaceAll("_"," ").replace(/(^|\s)\S/g,l=>l.toUpperCase())}
};
