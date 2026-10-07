/* cursor: agulha de cobre que arrasta a linha de costura */
(()=>{
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('has-cursor');
const cur=document.createElement('div');cur.className='cur hide';cur.innerHTML='<span></span>';
const cv=document.createElement('canvas');cv.className='trail';document.body.append(cv,cur);
const ctx=cv.getContext('2d'),lab=cur.firstChild,N=22,m={x:-60,y:-60},pts=Array.from({length:N},()=>({x:-60,y:-60}));
function fit(){const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);ctx.lineCap='round'}
fit();addEventListener('resize',fit);
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;m.x=e.clientX;m.y=e.clientY;
  if(cur.classList.contains('hide')){pts.forEach(p=>{p.x=m.x;p.y=m.y});cur.classList.remove('hide')}
  cur.style.transform=`translate3d(${m.x}px,${m.y}px,0)`;
},{passive:true});
document.addEventListener('pointerover',e=>{
  const l=e.target.closest('[data-cursor]'),h=e.target.closest('a,button,label,summary');
  cur.classList.toggle('lbl',!!l);lab.textContent=l?l.dataset.cursor:'';cur.classList.toggle('hot',!l&&!!h);
});
document.documentElement.addEventListener('mouseleave',()=>cur.classList.add('hide'));
(function tick(){
  pts[0].x+=(m.x-pts[0].x)*.5;pts[0].y+=(m.y-pts[0].y)*.5;
  for(let i=1;i<N;i++){pts[i].x+=(pts[i-1].x-pts[i].x)*.4;pts[i].y+=(pts[i-1].y-pts[i].y)*.4}
  ctx.clearRect(0,0,innerWidth,innerHeight);
  if(!R){ctx.strokeStyle='#e1a878';for(let i=1;i<N;i++){const k=1-i/N;ctx.globalAlpha=k;ctx.lineWidth=2*k+.4;ctx.beginPath();ctx.moveTo(pts[i-1].x,pts[i-1].y);ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke()}}
  requestAnimationFrame(tick);
})();
})();
