
window.ComponentLoader={
  async text(path){const r=await fetch(path,{cache:"no-store"});if(!r.ok)throw new Error(`Nie można wczytać: ${path}`);return r.text()},
  async config(path){return MDConfig.parse(await this.text(path)).data}
};
