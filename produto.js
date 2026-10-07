const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA=document.body.dataset.wa,wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const menu=$('#menu'),mb=$('#menuBtn');
function tm(o){menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
mb.onclick=()=>tm(true);$('#menuClose').onclick=()=>tm(false);$$('a',menu).forEach(a=>a.onclick=()=>tm(false));
addEventListener('keydown',e=>{if(e.key==='Escape')tm(false)});
const P=PRODUCTS.find(x=>x.slug===new URLSearchParams(location.search).get('p'));
if(!P){$('#pdp').innerHTML='<div class="empty on" style="padding:120px 0"><b>Peça não encontrada</b><a class="link" href="index.html#catalogo">Voltar ao catálogo</a></div>'}
else{
  document.title=`${P.name} — ROUTH STORE`;$('#crumb').textContent=P.name;
  $('#pcat').textContent=P.catLabel;$('#pname').textContent=P.name;$('#pprice').textContent='R$ '+P.price;$('#pdesc').textContent=P.desc;
  /* galeria: a foto inteira + dois detalhes ampliados */
  const V=[['50% 50%',1],['50% 10%',1.8],['50% 90%',1.8]],img=$('#bigImg');let v=0;
  img.src=P.img;img.alt=P.name;
  const set=i=>{v=i;img.style.transformOrigin=V[i][0];img.style.transform=`scale(${V[i][1]})`;$$('.thumb').forEach((t,k)=>{t.classList.toggle('on',k===i);t.setAttribute('aria-pressed',k===i)})};
  $('#thumbs').innerHTML=V.map((x,i)=>`<button class="thumb" aria-label="Ver imagem ${i+1}"><img src="${P.img}" alt="" style="transform-origin:${x[0]};transform:scale(${x[1]})"></button>`).join('');
  $$('.thumb').forEach((t,i)=>t.onclick=()=>set(i));set(0);
  const big=$('#big');
  big.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=big.getBoundingClientRect();img.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;img.style.transform=`scale(${V[v][1]*1.5})`};
  big.onpointerleave=()=>set(v);
  /* tamanho + pedido */
  let size=P.sizes.length===1?P.sizes[0]:'';
  $('#sizes').innerHTML=P.sizes.map(s=>`<button class="size" type="button" aria-pressed="${s===size}">${s}</button>`).join('');
  $$('.size').forEach(b=>b.onclick=()=>{size=b.textContent;$$('.size').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#msg').textContent=''});
  $('#order').onclick=e=>{
    if(!size){e.preventDefault();$('#msg').textContent='Escolha um tamanho para continuar.';return}
    e.currentTarget.href=wa(`Olá! Quero a peça ${P.name}, tamanho ${size} (R$ ${P.price}).`);e.currentTarget.target='_blank';e.currentTarget.rel='noopener';
  };
  /* favoritos (mesma lista da loja) */
  let f=[];try{f=JSON.parse(localStorage.getItem('routh-favs')||'[]')}catch(e){}
  const fb=$('#favP'),pf=()=>{fb.textContent=f.includes(P.name)?'Nos favoritos':'Salvar nos favoritos';try{localStorage.setItem('routh-favs',JSON.stringify(f))}catch(e){}};
  fb.onclick=()=>{f=f.includes(P.name)?f.filter(x=>x!==P.name):[...f,P.name];pf()};pf();
  /* outras peças */
  $('#rel').innerHTML=PRODUCTS.filter(x=>x.slug!==P.slug).sort((a,b)=>(b.cat===P.cat)-(a.cat===P.cat)).slice(0,3).map(x=>`<article class="card in"><div class="pimg"><a class="plink" href="produto.html?p=${x.slug}" data-cursor="Ver peça" aria-label="Ver ${x.name}"></a><span class="tag">${x.tag}</span><img src="${x.img}" alt="${x.name}" loading="lazy"></div><div class="pinfo"><div><h3><a href="produto.html?p=${x.slug}">${x.name}</a></h3><p>${x.catLabel}</p></div><strong>R$ ${x.price}</strong></div></article>`).join('');
}
