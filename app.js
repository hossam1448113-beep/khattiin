const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let script='naskh',current=null,timer=null;
const doneSet=new Set(JSON.parse(localStorage.getItem('khattiin-done')||'[]'));
const arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

function setScript(s){script=s;document.body.classList.toggle('ruqaa',s==='ruqaa');
 $('#btn-naskh').classList.toggle('on',s==='naskh');$('#btn-ruqaa').classList.toggle('on',s==='ruqaa');
 $('#hero-script').textContent=s==='naskh'?'بالنسخ':'بالرقعة';
 if(current)openLesson(current,false);}
$('#btn-naskh').onclick=()=>setScript('naskh');
$('#btn-ruqaa').onclick=()=>setScript('ruqaa');

function renderGrid(){$('#grid').innerHTML=LETTERS.map((l,i)=>
 `<button class="card" data-i="${i}" aria-label="حرف ${l.name}">${doneSet.has(l.slug)?'<span class="star">⭐</span>':''}<div class="glyph">${l.char}</div><div class="name">${l.name}</div></button>`).join('');
 $$('.card').forEach(c=>c.onclick=()=>openLesson(LETTERS[+c.dataset.i],true));
 $('#progress-label').textContent=`أنجزت ${arNum(doneSet.size)} من ${arNum(LETTERS.length)} حرفًا`;
 $('#progress-bar').style.width=(doneSet.size/LETTERS.length*100)+'%';}

function openLesson(l,scroll){current=l;$('#lesson').hidden=false;
 $('#big-letter').textContent=l.char;
 $('#lesson-title').textContent=`حرف ${l.name} — ${script==='naskh'?'خط النسخ':'خط الرقعة'}`;
 $('#lesson-dots').textContent='النقط: '+l.dots+(l.connects?'':' · هذا الحرف لا يتصل بما بعده.');
 const f=l.forms;
 $('#forms').innerHTML=[['منفصل',f.iso],['أول الكلمة',f.ini],['وسط الكلمة',f.med],['آخر الكلمة',f.fin]]
  .map(([t,v])=>`<div class="form"><div class="f">${v}</div><small>${t}</small></div>`).join('');
 $('#steps').innerHTML=l.steps.map(s=>`<li>${s}</li>`).join('');
 $('#trace-glyph').textContent=l.char;
 $('#examples').innerHTML=l.examples.map(e=>`<div class="ex"><div class="word">${e.word}</div><div class="pos">${e.pos}</div><button class="btn" onclick="speak('${e.word}')">🔊 اسمعها</button></div>`).join('');
 const img=$('#watch-img');img.style.display='none';
 if(script==='naskh'){img.src=`assets/naskh/${l.slug}-naskh-poster.png`;img.onload=()=>img.style.display='block';img.onerror=()=>img.style.display='none';}
 playWatch();
 if(scroll)$('#lesson').scrollIntoView({behavior:'smooth'});}

function playWatch(){clearInterval(timer);const items=$$('#steps li'),g=$('#watch-glyph');
 g.textContent=current.char;g.style.clipPath='inset(0 0 0 100%)';g.style.opacity=1;
 items.forEach(li=>li.classList.remove('active'));let i=0;
 const step=()=>{if(i>0)items[i-1].classList.remove('active');
  if(i>=items.length){g.style.clipPath='inset(0 0 0 0)';clearInterval(timer);return;}
  items[i].classList.add('active');
  g.style.clipPath=`inset(0 0 0 ${100-(i+1)/items.length*100}%)`;i++;};
 step();timer=setInterval(step,1600);}
$('#replay').onclick=playWatch;
$('#close-lesson').onclick=()=>{$('#lesson').hidden=true;clearInterval(timer);};
$('#done').onclick=()=>{doneSet.add(current.slug);localStorage.setItem('khattiin-done',JSON.stringify([...doneSet]));renderGrid();speak('أحسنت! أنجزت حرف '+current.name);};

/* صوت واحد موحّد: نفس الصوت والسرعة والنبرة لكل الحروف */
function speak(text){try{speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=.82;u.pitch=1;
 const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('ar'));if(v)u.voice=v;
 speechSynthesis.speak(u);}catch(e){}}
window.speak=speak;
$('#speak').onclick=()=>speak(`حرف ${current.name}. ${current.dots}. مثال: ${current.examples[0].word}`);

/* تبويبات */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
 ['watch','trace','write','examples','test'].forEach(t=>$('#tab-'+t).hidden=t!==b.dataset.tab);
 $('#test-script').textContent=script==='naskh'?'النسخ':'الرقعة';});

/* فرشاة قابلة للتخصيص بالكامل */
const brush={size:14,color:'#17452b',opacity:1,shape:'round',erase:false};
const COLORS=['#17452b','#14705a','#c9a227','#c1273f','#1d4ed8','#7c3aed','#000000','#8a5a2b','#0e7490','#db2777'];
$('#swatches').innerHTML=COLORS.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="لون ${c}"></button>`).join('');
function brushUI(){$('#brush-size-val').textContent=arNum(brush.size);
 $('#brush-opacity-val').textContent=arNum(Math.round(brush.opacity*100))+'٪';
 $$('#swatches button').forEach(b=>b.classList.toggle('on',b.dataset.c===brush.color&&!brush.erase));
 $('#eraser').classList.toggle('on',brush.erase);
 const d=Math.min(40,Math.max(4,brush.size*.55));
 $('#brush-preview').innerHTML=`<i style="width:${d}px;height:${brush.shape==='flat'?d*.35:d}px;background:${brush.erase?'#fff':brush.color};opacity:${brush.opacity};border:${brush.erase?'2px solid #c1273f':'0'};border-radius:${brush.shape==='round'?'50%':'3px'};transform:rotate(${brush.shape==='flat'?-25:0}deg)"></i>`;}
$('#brush-size').oninput=e=>{brush.size=+e.target.value;brushUI();};
$('#brush-opacity').oninput=e=>{brush.opacity=e.target.value/100;brushUI();};
$('#brush-color').oninput=e=>{brush.color=e.target.value;brush.erase=false;brushUI();};
$('#brush-shape').onchange=e=>{brush.shape=e.target.value;brushUI();};
$$('#swatches button').forEach(b=>b.onclick=()=>{brush.color=b.dataset.c;$('#brush-color').value=b.dataset.c;brush.erase=false;brushUI();});
$('#eraser').onclick=()=>{brush.erase=!brush.erase;brushUI();};
brushUI();

/* رسم + تراجع لكل لوحة */
const history={};let activeCanvas=null;
function drawable(cv){const ctx=cv.getContext('2d');let down=false,last=null;history[cv.id]=[];
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height];};
 const stamp=(x,y)=>{ctx.save();ctx.globalAlpha=brush.erase?1:brush.opacity;
  ctx.globalCompositeOperation=brush.erase?'destination-out':'source-over';
  ctx.fillStyle=brush.color;ctx.translate(x,y);
  if(brush.shape==='round'){ctx.beginPath();ctx.arc(0,0,brush.size/2,0,7);ctx.fill();}
  else if(brush.shape==='square'){ctx.fillRect(-brush.size/2,-brush.size/2,brush.size,brush.size);}
  else{ctx.rotate(-.44);ctx.fillRect(-brush.size/2,-brush.size*.18,brush.size,brush.size*.36);}
  ctx.restore();};
 cv.addEventListener('pointerdown',e=>{down=true;activeCanvas=cv;last=pos(e);
  history[cv.id].push(ctx.getImageData(0,0,cv.width,cv.height));if(history[cv.id].length>25)history[cv.id].shift();
  stamp(...last);cv.setPointerCapture(e.pointerId);});
 cv.addEventListener('pointermove',e=>{if(!down)return;const p=pos(e);
  const d=Math.hypot(p[0]-last[0],p[1]-last[1]),n=Math.max(1,Math.floor(d/3));
  for(let i=1;i<=n;i++)stamp(last[0]+(p[0]-last[0])*i/n,last[1]+(p[1]-last[1])*i/n);last=p;});
 ['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>down=false));}
['trace-canvas','write-canvas','test-canvas'].forEach(id=>drawable(document.getElementById(id)));
$('#undo').onclick=()=>{const cv=activeCanvas||$('#test-canvas'),h=history[cv.id];
 if(h&&h.length)cv.getContext('2d').putImageData(h.pop(),0,0);};

/* تقييم دقيق: مقارنة رسم الطالب بقناع الحرف النموذجي بنفس الخط */
function glyphMask(){const c=document.createElement('canvas');c.width=c.height=900;
 const x=c.getContext('2d');x.fillStyle='#000';x.textAlign='center';x.textBaseline='alphabetic';
 x.font='560px '+(script==='ruqaa'?'"Aref Ruqaa",serif':'Amiri,serif');
 x.fillText(current.char,450,640);
 const d=x.getImageData(0,0,900,900).data,m=new Uint8Array(900*900);
 for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>40?1:0;return m;}
function dilate(m,r){const o=new Uint8Array(m.length);
 for(let y=0;y<900;y++)for(let x=0;x<900;x++){if(!m[y*900+x])continue;
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;
   if(X>=0&&X<900&&Y>=0&&Y<900)o[Y*900+X]=1;}}return o;}
function grade(cvId){const cv=document.getElementById(cvId);
 const d=cv.getContext('2d').getImageData(0,0,900,900).data;
 const ink=new Uint8Array(900*900);let inkN=0;
 for(let i=0;i<ink.length;i++){ink[i]=d[i*4+3]>40?1:0;inkN+=ink[i];}
 const box=$('#grade-result');box.hidden=false;
 if(inkN<300){box.innerHTML='<div class="score">٠ / ١٠٠</div><p>اكتب الحرف أولًا ثم اطلب الدرجة.</p>';
  box.scrollIntoView({behavior:'smooth'});return;}
 const mask=glyphMask(),near=dilate(mask,26); /* سماحية دقيقة حول النموذج */
 let maskN=0,hit=0,inside=0;
 for(let i=0;i<mask.length;i++){maskN+=mask[i];if(mask[i]&&ink[i])hit++;if(near[i]&&ink[i])inside++;}
 const coverage=hit/maskN;                 /* كم غطّيت من جسم الحرف */
 const precision=inside/inkN;              /* كم من حبرك داخل حدود الحرف */
 const score=Math.round(100*(0.55*Math.min(1,coverage*1.6)+0.45*precision));
 const verdict=score>=90?'ممتاز! خطّاط صغير 🏆':score>=75?'جيد جدًا، قريب من النموذج':score>=55?'جيد، ركّز على حدود الحرف وموضع النقط':'حاول مجددًا: شاهد الخطوات ثم تتبّع ثم اختبر';
 box.innerHTML=`<div class="score">${arNum(score)} / ١٠٠</div><p><b>${verdict}</b></p>
  <div class="rows">
  تغطية جسم الحرف: ${arNum(Math.round(Math.min(1,coverage*1.6)*100))}٪<div class="bar2"><i style="width:${Math.min(100,coverage*160)}%"></i></div>
  الدقة داخل الحدود: ${arNum(Math.round(precision*100))}٪<div class="bar2"><i style="width:${precision*100}%"></i></div>
  الخط المُقيَّم: ${script==='naskh'?'النسخ':'الرقعة'} · الحرف: ${current.name} · ${current.dots}</div>`;
 speak(`درجتك ${score} من مئة. ${verdict}`);
 if(score>=75){doneSet.add(current.slug);localStorage.setItem('khattiin-done',JSON.stringify([...doneSet]));renderGrid();}
 box.scrollIntoView({behavior:'smooth'});}
$$('[data-grade]').forEach(b=>b.onclick=()=>grade(b.dataset.grade));
$$('[data-clear]').forEach(b=>b.onclick=()=>{const cv=document.getElementById(b.dataset.clear);
 cv.getContext('2d').clearRect(0,0,cv.width,cv.height);});
$('#show-answer').onclick=()=>{const cv=$('#write-canvas'),ctx=cv.getContext('2d');
 ctx.save();ctx.globalAlpha=.18;ctx.fillStyle='#17452b';ctx.textAlign='center';
 ctx.font='560px '+(script==='ruqaa'?'"Aref Ruqaa"':'Amiri');ctx.fillText(current.char,450,640);ctx.restore();};

renderGrid();
