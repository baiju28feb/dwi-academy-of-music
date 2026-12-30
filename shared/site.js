// Facts and the trial form shared by the stage, rooms and woven designs.
{
const q=s=>document.querySelector(s), opt=a=>a.map(o=>`<option>${o}</option>`).join('');
const COURSES=[['Guitar','Chords, picking and full songs.'],['Piano','Both hands, reading music and pieces to perform.'],['Vocals','Breath, pitch and confidence.'],['Drums','Timing, grooves and fills on a full kit.']];
if(q('[data-courses]'))q('[data-courses]').innerHTML=COURSES.map(([n,t])=>`<article><h3>${n}</h3><p>${t}</p><dl>${['Teacher','Class length','Fees'].map(k=>`<div><dt>${k}</dt><dd class="ph">To be added</dd></div>`).join('')}</dl></article>`).join('');
if(q('[data-info]'))q('[data-info]').innerHTML=`<div><dt>Visit</dt><dd>19th Bylane, Lakhimi Nagar Rd, Hatigaon, Guwahati, Assam 781006<br><a href="https://www.google.com/maps/search/?api=1&query=Dwi+Academy+Of+Music+Hatigaon+Guwahati">Get directions</a></dd></div>
<div><dt>Call</dt><dd><a href="tel:+917259672680">072596 72680</a></dd></div>
<div><dt>Hours</dt><dd>Tue to Fri, 11 AM to 8 PM<br>Sat and Sun, 10 AM to 7 PM<br>Closed on Monday</dd></div>`;
const f=q('[data-trial]');
if(f){f.innerHTML=`<label>Student’s name<input id="name" autocomplete="name" required></label>
<label>Age group<select id="age">${opt(['Child','Teenager','Adult'])}</select></label>
<label>Instrument<select id="want">${opt(COURSES.map(c=>c[0]))}</select></label>
<label>Experience<select id="lvl">${opt(['Complete beginner','Some experience','Experienced'])}</select></label>
<label class="w">Best day and time<input id="when" placeholder="Saturday morning"></label>
<button class="btn">Write my message</button>
<div class="sent" id="sent" role="status" hidden><p id="msg"></p><p id="copied"></p><a class="btn" href="https://ig.me/m/dwiacademyofmusic" target="_blank" rel="noopener">Open Instagram to send it</a></div>`;
const g=i=>q('#'+i).value.trim();
f.onsubmit=async e=>{e.preventDefault();
  const m=`Hi! I would like to book a free trial class. Name: ${g('name')}. Age group: ${g('age')}. Instrument: ${g('want')}. Experience: ${g('lvl')}.${g('when')?` Best time: ${g('when')}.`:''}`;
  q('#msg').textContent=m;q('#sent').hidden=false;
  try{await navigator.clipboard.writeText(m);q('#copied').textContent='Copied. Paste it into the Instagram chat.'}catch{q('#copied').textContent='Copy the message above, then paste it into the Instagram chat.'}}}
}
// Small synth used by the stage and woven designs. Call it from a click or key press only.
window.tone=(()=>{let ac;return(f,d=1,ty='triangle',v=.3,at=0,bend)=>{const X=window.AudioContext||window.webkitAudioContext;if(!X)return;ac=ac||new X();ac.resume();
const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,t);if(bend)o.frequency.exponentialRampToValueAtTime(bend,t+.15);
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}})();
