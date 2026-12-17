const $=s=>document.querySelector(s), app=$('#app');
const CATS={Technical:['#2447b3'],Cultural:['#a8326e'],Sports:['#1d7a4c'],Workshop:['#b45309'],Seminar:['#5b3fa8']};
const mem={},unsaved=new Set();
function load(k,d){if(unsaved.has(k))return mem[k];try{const v=localStorage.getItem('cems_'+k);if(v){const j=JSON.parse(v);if(Array.isArray(j))return j}}catch(e){}return mem[k]??d}
function save(k,v){mem[k]=v;try{localStorage.setItem('cems_'+k,JSON.stringify(v));unsaved.delete(k)}catch(e){unsaved.add(k);toast('Storage is full or unavailable. This change lasts only until you close the page.')}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3500)}
const nice=d=>new Date(d+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const today=()=>new Date().toLocaleDateString('en-CA');
const isOpen=e=>e.open&&e.date>=today();
const stats=(a)=>`<div class="grid">${a.map(([n,l])=>`<div class="card stat"><b>${n}</b>${l}</div>`).join('')}</div>`;
const field=(n,l,type='text',v='')=>`<label>${l}<input name="${n}" type="${type}" value="${esc(v)}" required></label>`;
const data=f=>Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,v.trim()]));
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const pages={
home(){const ev=getEvents(),up=ev.filter(e=>e.date>=today()).sort((a,b)=>a.date.localeCompare(b.date));
const n=up[0];app.innerHTML=`<section class="hero"><div><h1>College Event Management System</h1><p>Hackathons, fests, matches and workshops on campus. Pick one and register in a minute.</p><a class="btn" href="#events">Explore Events</a></div>${n?`<aside><p>Next on campus</p><h2>${esc(n.name)}</h2><p>${nice(n.date)}, ${n.time}<br>${esc(n.venue)}</p><button class="btn" data-detail="${n.id}">View details</button></aside>`:''}</section>${stats([[ev.length,'Total events'],[up.length,'Upcoming events'],[Object.keys(CATS).length,'Categories'],[load('regs',[]).length,'Registrations']])}<h2>Featured upcoming events</h2><div class="grid">${up.slice(0,3).map(card).join('')||'<p>No upcoming events.</p>'}</div>`},
about(){app.innerHTML=`<h1>About Us</h1><p>The College Event Management System brings event announcements and registrations into one website, replacing notice boards and paper forms.</p><div class="grid">${[['Objectives','Publish events clearly, simplify registration and keep records organised.'],['Key features','Search and filters, validated registration with reference numbers, and an admin dashboard.'],['For students','See dates and venues together and register without queues.'],['For administrators','Add, edit and remove events and view registrations in one place.']].map(([h,p])=>`<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`},
contact(){app.innerHTML=`<h1>Contact Us</h1><form class="card" novalidate>${field('name','Name')}${field('email','Email','email')}${field('subject','Subject')}<label>Message<textarea name="message" rows="4"></textarea></label><p class="err"></p><button class="btn">Send message</button></form>`;
const f=app.querySelector('form');f.onsubmit=x=>{x.preventDefault();const d=data(f),er=Object.values(d).some(v=>!v)?'Fill in all fields.':!emailOk(d.email)?'Enter a valid email address.':'';f.querySelector('.err').textContent=er;if(er)return;save('msgs',[...load('msgs',[]),{...d,at:today()}]);f.reset();toast('Message saved. Thank you.')}}
};
function route(){const [p,arg]=location.hash.slice(1).split('-');const n=Object.hasOwn(pages,p)?p:'home';document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+n));$('#dlg').close();pages[n](arg);scrollTo(0,0)}
addEventListener('hashchange',route);
