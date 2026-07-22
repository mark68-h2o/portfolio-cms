
window.SimpleMarkdown={
  inline(s){return s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img class="markdown-image" src="$2" alt="$1" loading="lazy" draggable="false">').replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>').replace(/`([^`]+)`/g,"<code>$1</code>")},
  render(md){
    let html="",list=false;
    const close=()=>{if(list){html+="</ul>";list=false}};
    for(const raw of md.split(/\r?\n/)){
      const line=raw.trimEnd();
      if(!line.trim()){close();continue}
      const h=line.match(/^(#{1,4})\s+(.+)$/);
      if(h){close();html+=`<h${h[1].length}>${this.inline(h[2])}</h${h[1].length}>`;continue}
      const li=line.match(/^\s*[-*]\s+(.+)$/);
      if(li){if(!list){html+="<ul>";list=true}html+=`<li>${this.inline(li[1])}</li>`;continue}
      close();html+=`<p>${this.inline(line)}</p>`;
    }
    close();return html;
  }
};
