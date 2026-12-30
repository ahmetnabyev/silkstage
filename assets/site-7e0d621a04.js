(()=>{
const $=i=>document.getElementById(i),b=document.body,app=$('app');
// ескі #сілтемелер жаңа беттерге апарады
const old=location.hash.slice(1),R=["repertoire","afisha","about","history","awards","team","archive","press","partners","theatres","contact","she-is-aiel","zuleikha"],A={shows:'repertoire',events:'afisha'};
if(/^\/((ru|en|tr)\/)?$/.test(location.pathname)&&old){const t=A[old]||old;if(R.includes(t)){location.replace(location.pathname+t+'/');return}}
const edge=()=>b.classList.toggle('down',scrollY>8);addEventListener('scroll',edge,{passive:true});edge();
// өткен көрсетілімдер өзі жоғалады
const td=new Date(Date.now()+5*36e5).toISOString().slice(0,10);document.querySelectorAll('[data-d]').forEach(x=>{if(x.dataset.d<td)x.remove()});
const eb=document.querySelector('.evb');if(eb&&!eb.querySelector('.he')){eb.remove();document.querySelector('.rpb').hidden=false;document.querySelector('.hero').classList.remove('hev')}
const em=document.querySelector('.empty[hidden]');if(em&&!document.querySelector('.ev'))em.hidden=false;
let O=false;const m=$('menu'),mn=$('main'),op=document.querySelector('[data-menu="1"]');
const menu=v=>{O=v;m.classList.toggle('open',v);m.inert=!v;if(mn)mn.inert=v;op.setAttribute('aria-expanded',v);b.classList.toggle('locked',v);m.querySelectorAll('.mg a').forEach((a,n)=>a.style.transitionDelay=v?60+n*35+'ms':'0ms');if(v)setTimeout(()=>m.querySelector('[data-menu="0"]').focus({preventScroll:true}),60);else op.focus()};
addEventListener('keydown',e=>{if(!O)return;if(e.key=='Escape'){menu(false);return}
 if(e.key=='Tab'){const f=[...m.querySelectorAll('a,button')].filter(x=>x.offsetParent),z=f[f.length-1];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();f[0].focus()}}});
addEventListener('pageshow',e=>{if(e.persisted&&O)menu(false)});
const at=t=>{const k=[...t.children],x0=k[0].offsetLeft;if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)return k.length-1;let n=0;k.forEach((s,i)=>{if(Math.abs(s.offsetLeft-x0-t.scrollLeft)<Math.abs(k[n].offsetLeft-x0-t.scrollLeft))n=i});return n};
document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList?.contains('ct'))return;const c=t.parentElement,n=at(t),i=c.querySelector('.ci');if(!i)return;i.textContent=n+1;c.querySelector('[data-cr="-1"]').disabled=t.scrollLeft<4;c.querySelector('[data-cr="1"]').disabled=n==t.children.length-1},true);
const filter=()=>{const q=$('dq').value.trim().toLowerCase(),p=document.querySelector('[data-pane]:not([hidden])');let any=0;
 p.querySelectorAll('.grp').forEach(g=>{const gh=(g.querySelector('h2')?.textContent||'').toLowerCase().includes(q);let n=0;g.querySelectorAll('li').forEach(l=>{const ok=!q||gh||l.textContent.toLowerCase().includes(q);l.hidden=!ok;n+=ok});g.hidden=!n;any+=n});
 p.querySelectorAll('.tl>li').forEach(l=>{const y=l.querySelector('.ty').textContent.includes(q);let n=0;l.querySelectorAll('p').forEach(x=>{const ok=!q||y||x.textContent.toLowerCase().includes(q);x.hidden=!ok;n+=ok});l.hidden=!n;any+=n});
 $('nf').hidden=!!any};
document.addEventListener('input',e=>{if(e.target.id=='dq')filter()});
document.addEventListener('click',e=>{
 const c=s=>e.target.closest(s),mb=c('[data-menu]');if(mb){menu(mb.dataset.menu=='1');return}
 const dt=c('[data-dt]');if(dt){document.querySelectorAll('[data-dt]').forEach(x=>x.setAttribute('aria-pressed',x===dt));document.querySelectorAll('[data-pane]').forEach(x=>x.hidden=x.dataset.pane!=dt.dataset.dt);filter();return}
 const tm=c('[data-tm]');if(tm){document.querySelectorAll('[data-tm]').forEach(x=>{const on=x===tm;x.setAttribute('aria-expanded',on);$('tm-'+x.dataset.tm).hidden=!on});return}
 const cr=c('[data-cr]');if(cr){const t=cr.closest('.cr').querySelector('.ct'),k=t.children,n=Math.max(0,Math.min(k.length-1,at(t)+ +cr.dataset.cr));t.scrollTo({left:k[n].offsetLeft-k[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
});
// Мұрағат картасы: тізім мен карта бірге жанады
let pin=null;const lit=i=>{const s=document.querySelector('.mapv');if(!s)return;s.classList.toggle('hl',i!=null);document.querySelectorAll('.arc [data-c]').forEach(x=>x.classList.toggle('on',x.dataset.c===i))};
document.addEventListener('pointerover',e=>{if(e.pointerType!='mouse'||!document.querySelector('.mapv'))return;lit(e.target.closest?.('.arc [data-c]')?.dataset.c??pin)});
document.addEventListener('click',e=>{if(!document.querySelector('.mapv.an'))return;if(e.target.closest('[data-rp]')){pin=null;lit(null);const s=document.querySelector('.mapv');s.replaceWith(s.cloneNode(true));return}
 const c=e.target.closest('.arc [data-c]')?.dataset.c;pin=c==null||c===pin?null:c;lit(pin);document.querySelectorAll('.tc').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===pin))});
})();
