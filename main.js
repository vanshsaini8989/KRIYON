// KRIYON config: set your real public email here. Leave empty until confirmed.
const KRIYON_EMAIL="";
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hide=()=>{const l=document.getElementById('loader');l.style.opacity=0;setTimeout(()=>l.remove(),600)};
addEventListener('load',()=>setTimeout(hide,reduce?0:700));
const nav=document.getElementById('nav'),b=document.getElementById('burger');
b.onclick=()=>{const o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)};
if(window.gsap&&!reduce){gsap.registerPlugin(ScrollTrigger);
 gsap.utils.toArray('.r').forEach(el=>gsap.from(el,{opacity:0,y:30,duration:.7,scrollTrigger:{trigger:el,start:'top 90%'}}));
 gsap.from('.hero h1,.tag,.cta',{opacity:0,y:40,duration:1,stagger:.15,delay:.9});
 document.querySelectorAll('.mag').forEach(m=>{m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();gsap.to(m,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.3})});m.addEventListener('mouseleave',()=>gsap.to(m,{x:0,y:0,duration:.4}))});
 document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(a.target||e.metaKey||e.ctrlKey)return;e.preventDefault();gsap.to('main',{opacity:0,duration:.25,onComplete:()=>location.href=a.href})}));
}
const f=document.getElementById('form');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),n=document.getElementById('fnote');
 const body=`Name: ${d.get('n')}\nEmail: ${d.get('e')}\nType: ${d.get('t')}\n\n${d.get('m')}`;
 if(KRIYON_EMAIL){location.href=`mailto:${KRIYON_EMAIL}?subject=${encodeURIComponent('KRIYON enquiry: '+d.get('t'))}&body=${encodeURIComponent(body)}`;n.textContent='Opening your email app.'}
 else{location.href='https://wa.me/918449908885?text='+encodeURIComponent(body);n.textContent='Opening WhatsApp with your enquiry.'}};
