(()=>{
const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const h=$('.hdr'),onS=()=>h.classList.toggle('stuck',scrollY>8);onS();addEventListener('scroll',onS,{passive:true});
const bg=$('.burger'),nv=$('#nav');
if(bg)bg.addEventListener('click',()=>{const o=bg.getAttribute('aria-expanded')==='true';bg.setAttribute('aria-expanded',String(!o));nv.classList.toggle('open',!o)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -4% 0px'});
$$('.rv,.steps').filter(e=>!e.closest('.hero')).forEach(e=>io.observe(e));
const ba=$('.ba');
if(ba){
const inp=$('input',ba),hint=$('.hint',ba);let live=true;
const set=v=>{ba.style.setProperty('--p',v+'%');inp.value=v};
inp.addEventListener('input',()=>{live=false;set(inp.value);if(hint)hint.style.opacity=0});
inp.addEventListener('pointerdown',()=>{live=false;ba.classList.add('drag')});
addEventListener('pointerup',()=>ba.classList.remove('drag'));
if(!rm){let t0;const from=98,to=50,dur=1900;set(from);
const tick=t=>{if(!live)return;t0=t0||t;const k=Math.min((t-t0)/dur,1),e=1-Math.pow(1-k,4);set(from+(to-from)*e);if(k<1)requestAnimationFrame(tick)};
setTimeout(()=>requestAnimationFrame(tick),650)}
if(fine&&!rm){const ls=$$('[data-z]');let raf=0;
addEventListener('pointermove',e=>{if(raf||scrollY>innerHeight)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
raf=requestAnimationFrame(()=>{raf=0;ba.style.setProperty('--ry',(x*7).toFixed(2)+'deg');ba.style.setProperty('--rx',(-y*6).toFixed(2)+'deg');
ls.forEach(l=>{const z=+l.dataset.z;l.style.transform='translate3d('+(-x*z).toFixed(1)+'px,'+(-y*z*.35).toFixed(1)+'px,0)'})})},{passive:true})}
}
$$('.acc').forEach(a=>{const ps=$$('.pn',a),on=p=>ps.forEach(q=>q.classList.toggle('on',q===p));
ps.forEach(p=>{if(fine)p.addEventListener('mouseenter',()=>on(p));p.addEventListener('focus',()=>on(p));p.addEventListener('click',()=>on(p))})});
const c=$('.calc');
if(c){const g=n=>+$('[name='+n+']',c).value,f=()=>{const dr=g('doors'),hr=g('hrs'),rt=g('rate'),t=dr*hr;
$('#o-doors').textContent=dr;$('#o-hrs').textContent=hr;$('#o-rate').textContent='$'+rt;
$('#c-h').textContent=t;$('#c-v').textContent='$'+(t*rt).toLocaleString('en-US')};c.addEventListener('input',f);f()}
const xw=$('.xwrap');
if(xw&&!rm){let r=0;const up=()=>{r=0;const b=xw.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.75-b.top)/(b.height*.8)));xw.style.setProperty('--ex',p.toFixed(3))};
addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(up)},{passive:true});up()}
const APP=d.documentElement.dataset.app;
$$('form[data-lead]').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();
if(f.elements.website&&f.elements.website.value)return;
const btn=$('button[type=submit]',f);btn.disabled=true;
const fd=Object.fromEntries(new FormData(f));delete fd.website;
const rec={name:fd.name||'',phone:fd.phone||'',email:fd.email||'',topic:f.dataset.lead,page:location.pathname,
details:Object.keys(fd).filter(k=>!['name','phone','email'].includes(k)&&fd[k]).map(k=>k+': '+fd[k]).join('\n')};
if(APP&&APP!=='__APP__'){try{await fetch('https://nest-properties-demo-v2-e7558464.base44.app/api/apps/'+APP+'/entities/Lead',{method:'POST',headers:{'Content-Type':'application/json','X-App-Id':APP},body:JSON.stringify(rec)})}catch(_){}}
f.closest('.formcard').classList.add('done')}));
})();