
window.MDConfig={
  scalar(v){v=v.trim();if(v==="true")return true;if(v==="false")return false;if(v==="null")return null;if(/^[-+]?\d+(\.\d+)?$/.test(v))return Number(v);if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'")))return v.slice(1,-1);return v},
  parse(text){
    const result={data:{},body:text};if(!text.startsWith("---"))return result;const end=text.indexOf("\n---",3);if(end<0)return result;
    const lines=text.slice(4,end).split(/\r?\n/);result.body=text.slice(end+4).trim();const root={},stack=[{indent:-1,value:root}];
    for(let i=0;i<lines.length;i++){const raw=lines[i];if(!raw.trim()||raw.trim().startsWith("#"))continue;const indent=raw.match(/^\s*/)[0].length,trimmed=raw.trim();
      while(stack.length>1&&indent<=stack[stack.length-1].indent)stack.pop();const parent=stack[stack.length-1].value;
      if(trimmed.startsWith("- ")){if(!Array.isArray(parent))continue;const t=trimmed.slice(2),m=t.match(/^([^:]+):\s*(.*)$/);if(m){const o={};o[m[1].trim()]=this.scalar(m[2]);parent.push(o);stack.push({indent,value:o})}else parent.push(this.scalar(t));continue}
      const m=trimmed.match(/^([^:]+):\s*(.*)$/);if(!m)continue;const key=m[1].trim(),rest=m[2];if(rest!==""){parent[key]=this.scalar(rest);continue}
      let next="";for(let j=i+1;j<lines.length;j++){if(lines[j].trim()){next=lines[j].trim();break}}parent[key]=next.startsWith("- ")?[]:{};stack.push({indent,value:parent[key]});
    }result.data=root;return result;
  }
};
