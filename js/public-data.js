
window.PublicData={
  cache:null,
  async manifest(){
    if(this.cache)return this.cache;
    try{this.cache=await (await fetch("config/content-manifest.json",{cache:"no-store"})).json()}
    catch(e){this.cache={projects:[
      "content/projekty/001-eurocolor.md","content/projekty/002-eurolines.md","content/projekty/003-srodowisko.md","content/projekty/004-knor.md",
      "content/projekty/005-plastic-omnium.md","content/projekty/006-komsta.md","content/projekty/007-modernizacja-danych.md","content/projekty/008-ai-lab.md"
    ],dictionaries:{}}}
    return this.cache;
  },
  async projects(){
    const m=await this.manifest();
    return Promise.all((m.projects||[]).map(async path=>({path,...MDConfig.parse(await ComponentLoader.text(path))}))).then(arr=>arr.filter(p=>p.data.published!==false));
  }
};
