const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA=document.body.dataset.wa;
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

/* filtro + busca unificados */
const cards=$$('.card'),state={cat:'todos',q:''};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function apply(){
  let n=0;
  cards.forEach(c=>{
    const ok=(state.cat==='todos'||c.dataset.category===state.cat)&&(!state.q||norm(c.textContent+c.dataset.category).includes(state.q));
    c.classList.toggle('hidden',!ok);if(ok){n++;c.classList.add('in')}
  });
  $('#empty').classList.toggle('on',!n);
  $$('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===state.cat));
}
$$('.filter').forEach(b=>b.onclick=()=>{state.cat=b.dataset.filter;apply()});
$$('.cat').forEach(a=>a.addEventListener('click',()=>{state.cat=a.dataset.filter;state.q='';apply()}));

/* revelar cards ao entrar na tela */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),(cards.indexOf(e.target)%3)*110);io.unobserve(e.target)}}),{threshold:.12});
cards.forEach(c=>io.observe(c));

/* imagem quebrada: mostra o fundo em cobre em vez do ícone de erro */
$$('.pimg img,.cat img').forEach(i=>i.addEventListener('error',()=>i.style.display='none'));

/* favoritos (guardados no navegador) + envio por WhatsApp */
let favs=[];try{favs=JSON.parse(localStorage.getItem('routh-favs')||'[]')}catch(e){}
const count=$('#favCount');
function paint(){
  cards.forEach(c=>{const on=favs.includes(c.dataset.name),h=$('.heart',c);h.classList.toggle('active',on);h.setAttribute('aria-pressed',on)});
  count.textContent=favs.length;count.classList.toggle('on',favs.length>0);
  try{localStorage.setItem('routh-favs',JSON.stringify(favs))}catch(e){}
}
$$('.heart').forEach(h=>h.onclick=()=>{const n=h.closest('.card').dataset.name;favs=favs.includes(n)?favs.filter(x=>x!==n):[...favs,n];paint()});
$('#favBtn').onclick=()=>{
  if(!favs.length){$('#catalogo').scrollIntoView();return}
  open(wa('Olá! Gostei destas peças: '+favs.join(', ')+'.'),'_blank','noopener');
};
paint();

/* busca */
const modal=$('#modal'),q=$('#q');let last;
function openSearch(){last=document.activeElement;modal.classList.add('open');modal.setAttribute('aria-hidden','false');setTimeout(()=>q.focus(),60)}
function closeSearch(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');last&&last.focus();if(state.q)$('#catalogo').scrollIntoView()}
$('#searchBtn').onclick=openSearch;$('#closeSearch').onclick=closeSearch;
modal.onclick=e=>{if(e.target===modal)closeSearch()};
q.oninput=()=>{state.q=norm(q.value.trim());state.cat='todos';apply()};
q.onkeydown=e=>{if(e.key==='Enter')closeSearch()};

/* menu mobile */
const menu=$('#menu'),mb=$('#menuBtn');
function toggleMenu(o){menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('#menuClose').focus()}
mb.onclick=()=>toggleMenu(true);$('#menuClose').onclick=()=>toggleMenu(false);
$$('a',menu).forEach(a=>a.onclick=()=>toggleMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();toggleMenu(false)}});

/* newsletter com validação */
$('#nlForm').onsubmit=e=>{
  e.preventDefault();const i=$('#nlEmail'),s=$('#nlStatus');
  if(!i.checkValidity()||!i.value.trim()){s.textContent='Digite um e-mail válido, como nome@email.com.';i.focus();return}
  s.textContent='Pronto! Você entrou para a lista ROUTH.';i.value='';
};

/* linha de costura: a agulha acompanha a rolagem */
const path=$('#threadPath'),needle=$('#needle'),len=path.getTotalLength();
path.style.strokeDasharray=len;
function stitch(){
  const max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(scrollY/max,1):0;
  path.style.strokeDashoffset=len*(1-p);
  const pt=path.getPointAtLength(len*p);
  needle.style.transform=`translate(${pt.x/44*44}px,${pt.y/1000*innerHeight}px)`;
}
addEventListener('scroll',stitch,{passive:true});addEventListener('resize',stitch);stitch();

