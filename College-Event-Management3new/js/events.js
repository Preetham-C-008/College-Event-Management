const SEED=[['CodeSprint Hackathon','Technical','2027-01-22','09:00','CSE Lab Block','A 12-hour team challenge to build a working prototype.'],
['Robo Race','Technical','2027-02-05','10:30','Mechanical Workshop','Race your line-following or manual robot on an obstacle track.'],
['Rangotsav Cultural Fest','Cultural','2027-02-19','16:00','Open Air Theatre','Music, dance and drama performances by student teams.'],
['Battle of Bands','Cultural','2027-03-05','17:30','Main Auditorium','College bands compete with a 15-minute live set.'],
['Inter-Department Cricket','Sports','2027-01-29','08:00','College Ground','Knockout tournament between department teams.'],
['Badminton Open','Sports','2027-02-12','09:30','Indoor Stadium','Singles and doubles matches for all semesters.'],
['Web Development Workshop','Workshop','2027-01-16','10:00','Seminar Hall 2','Hands-on session on HTML, CSS and JavaScript.'],
['AI in Engineering Seminar','Seminar','2027-01-09','11:00','Main Auditorium','Talks on how AI is used across engineering branches.']]
.map(([name,cat,date,time,venue,desc],i)=>({id:i+1,name,cat,date,time,venue,desc,open:true}));
const getEvents=()=>load('events',SEED);
const R=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const SCENES={
Technical:R(90,35,140,90,'#fff',8)+R(98,43,124,74,'#16233f')+R(110,56,50,7,'#ffc43d')+R(122,72,80,7,'#7dd3fc')+R(122,88,60,7,'#86efac')+P('M70 130H250L238 143H82Z','#dbe4ff'),
Cultural:P('M50 0L20 145H130Z','#ffffff33')+P('M270 0L190 145H300Z','#ffffff33')+O(135,72,13,'#fff')+P('M120 90h30l12 55h-54Z','#ffc43d')+O(190,62,13,'#fff')+P('M176 80h28l8 65h-44Z','#7dd3fc')+R(0,145,320,35,'#3b1230',0),
Sports:P('M125 30h70v30a35 35 0 0 1-70 0Z','#ffc43d')+P('M125 40H105q0 35 30 35v-10q-18 0-18-15h8ZM195 40h20q0 35-30 35v-10q18 0 18-15h-8Z','#ffc43d')+R(152,93,16,28,'#ffc43d',0)+R(130,121,60,16,'#fff')+R(0,145,320,35,'#14532d',0),
Workshop:R(45,30,230,115,'#fff',8)+R(45,30,230,20,'#16233f')+O(58,40,4,'#ffc43d')+R(62,64,80,66,'#fed7aa')+R(156,66,100,9,'#2447b3')+R(156,86,85,7,'#d9e0ee')+R(156,102,95,7,'#d9e0ee'),
Seminar:R(70,22,180,80,'#fff')+R(95,70,20,20,'#c4b5fd',0)+R(125,55,20,35,'#8b5cf6',0)+R(155,40,20,50,'#ffc43d',0)+O(215,92,13,'#fde68a')+R(195,107,40,45,'#16233f',10)+[40,90,140,190,240,290].map(x=>O(x,162,15,'#2e1f55')).join('')};
function art(c){return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">${R(0,0,320,180,CATS[c][0],0)}${SCENES[c]}</svg>`)}
const pic=e=>e.photo||art(e.cat);
function card(e){return `<article class="card event"><img src="${esc(pic(e))}" alt="${esc(e.name)}"><div><h3>${esc(e.name)}</h3><p>${esc(e.desc)}</p><p class="mut">${nice(e.date)}, ${e.time}<br>${esc(e.venue)}<br>${e.cat}. <b>Registration ${isOpen(e)?'open':'closed'}</b></p><button class="btn alt" data-detail="${e.id}">Details</button> <button class="btn" data-reg="${e.id}" ${isOpen(e)?'':'disabled'}>Register Now</button></div></article>`}
pages.events=()=>{app.innerHTML=`<h1>Events</h1><div class="bar"><input id="q" placeholder="Search by name, venue or description" aria-label="Search events"><select id="c" aria-label="Category"><option value="">All categories</option>${Object.keys(CATS).map(c=>`<option>${c}</option>`).join('')}</select></div><div class="grid" id="list"></div>`;
const draw=()=>{const q=$('#q').value.toLowerCase(),c=$('#c').value;$('#list').innerHTML=getEvents().sort((a,b)=>a.date.localeCompare(b.date)).filter(e=>(!c||e.cat===c)&&(e.name+e.venue+e.desc).toLowerCase().includes(q)).map(card).join('')||'<p>No events match. Try another search or category.</p>'};$('#q').oninput=$('#c').onchange=draw;draw()};
document.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;const d=$('#dlg');
if(b.dataset.reg){d.close();location.hash='register-'+b.dataset.reg}
if(b.dataset.detail){const e=getEvents().find(e=>e.id==b.dataset.detail);d.innerHTML=`<img src="${esc(pic(e))}" alt=""><h2>${esc(e.name)}</h2><p>${esc(e.desc)}</p><p>${nice(e.date)}, ${e.time}<br>${esc(e.venue)}<br>${e.cat}. Registration ${isOpen(e)?'open':'closed'}.</p><form method="dialog"><button class="btn alt">Close</button></form>`;d.showModal()}});
