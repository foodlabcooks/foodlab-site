// Builds index.html from src/template.html + content/home.json (no dependencies)
const fs=require('fs');
const c=JSON.parse(fs.readFileSync('content/home.json','utf8'));
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const img=p=>esc(String(p||'').replace(/^\//,''));
const gallery=(c.gallery||[]).map(g=>{const first=`<img src="${img(g.image)}" alt="${esc(g.alt)}">`;const second=String(g.image_2||'').trim()?`<img src="${img(g.image_2)}" alt="${esc(g.alt_2)}">`:'';const photos=second?`<div class="gallery-pair">${first}${second}</div>`:first;return `\n    <figure>${photos}<figcaption>${esc(g.caption)}</figcaption></figure>`}).join('');
const action=item=>String(item.link_text??'').trim()?(String(item.link_url||'').trim()?`<a href="${esc(item.link_url)}">${esc(item.link_text)}</a>`:esc(item.link_text)):'';
const note=item=>String(item.note??'').trim()?`<p class="note">${esc(item.note)}</p>`:'';
const classes='\n    <ul class="class-list">'+ (c.classes||[]).map(item=>`\n      <li class="class-card"><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p>${note(item)}${action(item)}</li>`).join('') +'\n    </ul>\n    <div class="classes-tickets"><p>'+esc(c.classes_tickets_note)+'</p><a class="tickets" href="'+esc(c.classes_tickets_url)+'">'+esc(c.classes_tickets_text)+'</a></div>';
const about='\n    <ul class="class-list">'+ (c.about||[]).map(person=>`\n      <li class="class-card"><h3>${esc(person.name)}</h3><p>${esc(person.bio)}</p></li>`).join('') +'\n    </ul>';
let t=fs.readFileSync('src/template.html','utf8');
const v={...c,bear_image:img(c.bear_image)};
t=t.replace('{{gallery}}',gallery).replace('{{classes}}',classes).replace('{{about}}',about).replace(/\{\{(\w+)\}\}/g,(m,k)=>k==='bear_image'?v[k]:esc(v[k]));
fs.writeFileSync('index.html',t);console.log('Built index.html');
