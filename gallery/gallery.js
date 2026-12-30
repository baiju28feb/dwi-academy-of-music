{const $$=s=>[...document.querySelectorAll(s)],items=$$('.wall li'),box=document.getElementById('box'),img=box.querySelector('img'),cap=box.querySelector('b'),num=box.querySelector('figcaption span');let at=0,from=null;
const shown=()=>items.filter(l=>!l.hidden);
const show=i=>{const s=shown();at=(i+s.length)%s.length;const b=s[at].querySelector('button'),t=b.querySelector('img');img.src=b.dataset.full;img.alt=t.alt;cap.textContent=b.innerText.trim()||b.textContent.trim();num.textContent=`${at+1} of ${s.length}`};
const go=d=>show(at+d);
items.forEach(l=>l.firstElementChild.onclick=e=>{from=e.currentTarget;show(shown().indexOf(l));box.showModal()});
$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));box.querySelector('[data-close]').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box||e.target.tagName==='FIGURE')box.close()};
box.onkeydown=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
box.onclose=()=>(shown()[at]?.firstElementChild||from)?.focus();
let x=null;box.addEventListener('touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});box.addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(d<0?1:-1);x=null});
const f=$$('[data-f]');f.forEach(b=>b.onclick=()=>{const run=()=>{f.forEach(o=>o.setAttribute('aria-pressed',o===b));items.forEach(l=>l.hidden=b.dataset.f!=='all'&&l.dataset.kind!==b.dataset.f);document.getElementById('count').textContent=`${shown().length} photos`};
document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(run):run()});
$$('[data-want]').forEach(a=>a.addEventListener('click',()=>{const s=document.getElementById('want');if(s)s.value=a.dataset.want}))}
