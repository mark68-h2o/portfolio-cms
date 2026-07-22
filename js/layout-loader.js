
window.LayoutLoader={
  async apply(){
    const cfg=await ComponentLoader.config("config/layout.md");
    const l=cfg.layout||{}, c=cfg.colors||{}, root=document.documentElement;
    const set=(k,v)=>{if(v!==undefined&&v!==null)root.style.setProperty(k,String(v))};
    set("--page-max",l.page_max_width);
    set("--topbar-height",l.top_menu?.height);
    set("--search-width",l.top_menu?.search_width);
    set("--hero-min-height",l.hero?.min_height);
    set("--hero-overlay",l.hero?.overlay_opacity);
    set("--hero-logo-width",l.hero?.logo_width);
    set("--hero-logo-max-width",l.hero?.logo_max_width);
    set("--hero-logo-min-width",l.hero?.logo_min_width);
    set("--search-left",`${l.search_panel?.left_column_ratio||2}fr`);
    set("--search-right",`${l.search_panel?.right_column_ratio||1}fr`);
    set("--filter-cols",l.search_panel?.filter_columns||3);
    set("--navy",c.navy);set("--navy-2",c.navy_2);set("--paper",c.paper);
    set("--ink",c.ink);set("--gold",c.gold);set("--line",c.line);
  }
};
