// Draws a director's page from the information in that director's crew.js.
{
for(const k in COLORS)document.documentElement.style.setProperty('--'+k,`light-dark(${COLORS[k].join(',')})`);
document.title=TITLE;
document.body.innerHTML=`<section>
<div class="hero"><div id="dv"></div><div><h1>${TITLE}</h1><p id="avg"></p></div><a class="back" href="../">Back to All Directors</a></div>
<div class="pick"><label for="role">See the Top:</label><select id="role"><option value="">Choose a Role</option></select></div>
<div id="top" aria-live="polite" hidden></div>
<div class="scroll" tabindex="0" role="region" aria-label="Crew by film"><table id="t"></table></div>
<div class="foot"><p class="note">Underlined names are recurring crew members, with two or more films.</p><p class="note">Hover over or tap a poster to see its Academy Awards.</p><p class="note" id="rumor" hidden>* Rumored</p></div>
</section><div id="awards" role="status" hidden></div>`;
const $=q=>document.querySelector(q);
const crafts=Object.keys(C),raw=(c,i)=>C[c][i].split('|');
// a * after a name in crew.js marks a rumor: at() drops it so the name still matches, star() puts it back on screen
const at=(c,i)=>raw(c,i).map(n=>n.replace('*','')),star=(c,i,n)=>raw(c,i).includes(n+'*')?'*':'';
const ini=n=>n.split(' ').map(w=>w[0]).join('');
// pictures live in pictures/, named after the person or film: 'Dune: Part Two' -> dune-part-two.jpg
const file=k=>'pictures/'+k.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.jpg';
// if there is no picture yet, the image removes itself and the initials or title underneath show
const pic=k=>`<img alt="" src="${file(k)}" decoding="sync" onerror="this.remove()">`;
const slot=(k,cls,txt)=>`<div class="slot ${cls}" data-k="${k}"><div>${txt}</div>${pic(k)}</div>`;
const out=f=>f.filter(i=>F[i][2]!==null);
const count=f=>{const n=out(f).length,u=f.length-n,w=k=>`${k} Film${k===1?'':'s'}`;return w(n)+(u?` (${u} Upcoming)`:'')};
const avg=g=>{const f=out(g);return(Math.round(f.reduce((s,i)=>s+Math.round(F[i][2]*10),0)*10/f.length)/100).toFixed(2)};
const poster=i=>slot(F[i][0],'poster',F[i][0]).replace('<div ',`<div tabindex="0" role="button" aria-label="Academy Awards for ${F[i][0]}" `);
// count films per person in one craft, most first (the director's own credits go in NOTES, not in the ranking)
const rank=c=>{const m={};F.forEach((_,i)=>at(c,i).forEach(n=>{if(n!==DV&&n!=='TBA'&&n!=='NA')(m[n]??=[]).push(i)}));return Object.entries(m).sort((a,b)=>b[1].length-a[1].length)};
$('#role').insertAdjacentHTML('beforeend',crafts.map(c=>`<option>${c}</option>`).join(''));
function table(){
 $('#dv').innerHTML=slot(DV,'face',`${ini(DV)}`);
 $('#t').innerHTML='<colgroup><col style="width:158px">'+'<col>'.repeat(F.length)+'</colgroup><thead><tr><td></td>'+F.map((f,i)=>`<th scope="col">${poster(i)}${f[0]}</th>`).join('')+'</tr></thead><tbody>'+
 `<tr><th scope="row">Release Year (USA)</th>${F.map(f=>`<td>${f[1]}</td>`).join('')}</tr><tr><th scope="row">Letterboxd Rating</th>${F.map(f=>`<td class="r">${f[2]===null?'NA':f[2].toFixed(1)}</td>`).join('')}</tr>`+
 crafts.map(c=>`<tr data-c="${c}"><th scope="row">${c}</th>${F.map((_,i)=>`<td>${at(c,i).map(n=>`<span${rank(c).some(x=>x[0]===n&&x[1].length>1)?' class="rep"':''} data-n="${n}">${n}${star(c,i,n)}</span>`).join('')}</td>`).join('')}</tr>`).join('')+'</tbody>'}
function show(){
 const c=$('#role').value,box=$('#top');box.hidden=true;
 document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));
 if(!crafts.includes(c))return;
 const top=rank(c).filter(x=>x[1].length>1);
 // two or three people sit side by side, four make a two by two; --m is the limit on narrow screens
 box.style.setProperty('--n',top.length===4?2:top.length||1);box.style.setProperty('--m',Math.min(top.length,2)||1);
 box.innerHTML=top.map(([n,f])=>`<article><div class="id">${slot(n,'face',`${ini(n)}`)}<h2>${n}<small>${count(f)}</small><small>Average Letterboxd Rating: ${avg(f)}</small></h2></div><div class="made">${f.map(i=>`<div>${poster(i)}${F[i][0]}${star(c,i,n)}<span>${F[i][1]}</span></div>`).join('')}</div></article>`).join('')+(NOTES[c]?`<p class="note">${NOTES[c]}</p>`:'');
 box.hidden=false;
 // highlight them in the table, only in the chosen role's row
 document.querySelectorAll(`#t [data-c="${c}"] [data-n]`).forEach(e=>e.classList.toggle('hit',top.some(x=>x[0]===e.dataset.n)))}
// make every film column wide enough for the longest name, so names stay on one line
function fit(){
 if(F.length>9)$('#t').style.fontSize='14.5px';
 // repeat names are measured highlighted, since that's when they're widest
 const w=Math.max(142,...[...document.querySelectorAll('#t td span')].map(e=>{
  const on=e.classList.contains('hit');if(e.matches('.rep'))e.classList.add('hit');
  const x=e.offsetWidth+5;e.classList.toggle('hit',on);return x}));
 document.querySelectorAll('#t col').forEach((c,i)=>{if(i)c.style.width=w+'px'});
 $('#t').style.minWidth=158+w*F.length+'px';
 // with only a few films, keep the posters about the size they are on the other pages
 $('#t').style.maxWidth=158+Math.max(w,190)*F.length+'px'}
table();fit();document.fonts?.ready.then(fit);
// only show the rumor note while something is marked
$('#rumor').hidden=!crafts.some(c=>F.some((_,i)=>C[c][i].includes('*')));
$('#avg').innerHTML=`<span>${count(F.map((_,i)=>i))}</span><span>Average Letterboxd Rating: ${avg(F.map((_,i)=>i))}</span>`;
$('#role').onchange=show;
// load every dropdown portrait ahead of time, so it's ready the moment a role is picked
const ready=crafts.flatMap(c=>rank(c).filter(x=>x[1].length>1).map(x=>{const im=new Image();im.src=file(x[0]);return im}));
// Academy Awards pop-up: hover or keyboard focus shows it, a tap shows or hides it on a touchscreen
const pop=$('#awards'),many=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const awards=t=>{
 const a=AWARDS[t];if(!a||a==='TBA')return'<p>TBA</p>';
 const [ow,on]=a.other,w=a.wins.length+ow,n=a.wins.length+a.nominated.length+on;
 if(!n)return'<p>No nominations</p>';
 const list=(h,l)=>l.length?`<h4>${h}</h4><ul>${l.map(x=>{const [c,p]=x.split(': ');return`<li>${c}${p?`<span>${p}</span>`:''}</li>`}).join('')}</ul>`:'';
 return`<p>${many(w,'Win')}, ${many(n,'Nomination')}</p>${list('Won',a.wins)}${list('Nominated',a.nominated)}${on?`<h4>Other Categories</h4><ul><li>${many(ow,'Win')}, ${many(on,'Nomination')}</li></ul>`:''}`};
let shown=null;
const hide=()=>{pop.hidden=true;shown=null};
const open=p=>{
 shown=p;pop.innerHTML=`<h3>${p.dataset.k}</h3><small>Academy Awards</small>${awards(p.dataset.k)}`;pop.hidden=false;
 const r=p.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,g=10;
 // beside the poster if there's room, otherwise centered under it, and always inside the window
 const side=r.right+g+w<innerWidth?r.right+g:r.left-g-w>0?r.left-g-w:null;
 pop.style.left=(side??Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)))+'px';
 pop.style.top=Math.max(8,Math.min(innerHeight-h-8,side===null?r.bottom+g:r.top))+'px'};
const posterOf=e=>e.target.closest?.('.poster');
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const p=posterOf(e);if(p){if(p!==shown)open(p)}else hide()});
document.addEventListener('click',e=>{if(e.pointerType==='mouse')return;const p=posterOf(e);if(p&&p!==shown)open(p);else hide()});
document.addEventListener('focusin',e=>{const p=posterOf(e);if(p&&p.matches(':focus-visible'))open(p)});
document.addEventListener('focusout',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
addEventListener('scroll',hide,{passive:true,capture:true});
document.documentElement.addEventListener('pointerleave',hide);
}
