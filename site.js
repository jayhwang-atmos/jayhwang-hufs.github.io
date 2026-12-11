const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const menu = document.querySelector('.menu');
menu?.addEventListener('click',()=>{const nav=document.querySelector('.nav');const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.nav')?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}});
const members = document.querySelector('#members');
if(members) members.innerHTML=WCS.members.map(m=>`<article class="person"><img src="assets/people/${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy"><h3>${esc(m.name)}</h3><div class="ko" lang="ko">${esc(m.korean)}</div><p class="role">Undergraduate Research Intern</p>${m.interest?`<p>${esc(m.interest)}</p>`:''}</article>`).join('');
const news=document.querySelector('#news');
if(news) news.innerHTML=WCS.news.map(n=>`<article class="news-row"><time>${esc(n.date)}</time><div><h2>${esc(n.title)}</h2><p>${esc(n.text)}</p></div></article>`).join('');
const papers=document.querySelector('#papers');
if(papers){
 const search=document.querySelector('#paper-search'),year=document.querySelector('#paper-year');
 const years=[...new Set(WCS.publications.map(p=>p.year).filter(Boolean))].sort((a,b)=>b-a);
 year.innerHTML='<option value="">All years</option>'+years.map(y=>`<option value="${y}">${y}</option>`).join('')+(WCS.publications.some(p=>!p.year)?'<option value="accepted">Accepted</option>':'');
 function render(){
  const query=search.value.trim().toLowerCase();
  const filtered=WCS.publications.filter(p=>(!year.value||String(p.year??'accepted')===year.value)&&`${p.title} ${p.authors} ${p.journal}`.toLowerCase().includes(query));
  document.querySelector('#result-count').textContent=`${filtered.length} publication${filtered.length===1?'':'s'}`;
  papers.innerHTML=filtered.length?filtered.map(p=>`<article class="paper"><span class="year">${p.year??'Accepted'}</span><h3>${esc(p.title)}</h3><p>${esc(p.authors)}</p><p><em>${esc(p.journal)}</em></p><a class="paper-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View article<span class="sr-only"> (opens in a new tab)</span></a></article>`).join(''):'<p class="empty">No publications match your search.</p>';
 }
 search.addEventListener('input',render);year.addEventListener('change',render);render();
}
