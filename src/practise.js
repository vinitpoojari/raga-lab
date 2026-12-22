// Practise tab: drill generation and mic scoring.
// ---------- PRACTISE ----------
let drills=[],sel=0,run=null;
function intervalDrill(r) {
 const tones=[...new Map([...r.aro,...r.ava].map(t=>[P(t),t])).values()];
 const notes=["S"];
 for(let i=0;i<8;i++){
   const choices=tones.filter(t=>P(t)!==P(notes[notes.length-1]));
   notes.push(choices[Math.floor(Math.random()*choices.length)]);
 }
 return toSeq(notes.concat("S"));
}
function mkDrills(r){const up=[...new Map(r.aro.map(t=>[P(t),t])).values()],core=up.slice(0,-1),sa=toSeq(["S"])[0];const T=(a)=>a.map(t=>({p:P(t),nm:B(t),b:1}));
 const d=[];const fifth=r.ps.has(7)?"P":r.ps.has(5)?"M1":"S'";
 d.push({n:"Ascent",w:"Sing the raga's own arohana, even and clear.",s:toSeq(r.aro,1,2)});
 d.push({n:"Descent",w:"The avarohana can differ from the ascent; train it separately.",s:toSeq(r.ava,1,2)});
 d.push({n:"Shruti anchor",w:"Lock S and the strongest consonant note before moving. Every other swara is judged against these.",s:[{p:0,nm:"S",b:4},{p:P(fifth),nm:B(fifth),b:4},{p:0,nm:"S",b:4}]});
 d.push({n:"Hold each swara",w:"Long notes build steadiness; the raga's feel lives in how a note sits and settles.",s:core.slice(1).flatMap(t=>[{p:0,nm:"S",b:2},{p:P(t),nm:B(t),b:4}])});
 d.push({n:"Climb and return",w:"Sarali-style: S to each next swara and back, widening one note at a time.",s:core.slice(1).flatMap((_,i)=>[...T(core.slice(0,i+2)),...T(core.slice(0,i+1).reverse())])});
 d.push({n:"Jantai (doubled notes)",w:"Each swara twice for crisp, accurate onset.",s:core.flatMap(t=>[{p:P(t),nm:B(t),b:.5},{p:P(t),nm:B(t),b:.5}])});
 d.push({n:"Three-note windows",w:"Moves between neighbours; the intervals unique to this raga.",s:core.slice(0,-2).flatMap((_,i)=>[...T(core.slice(i,i+3)),{p:P(core[i+1]),nm:B(core[i+1]),b:1}])});
 d.push({n:"Dhattu-style skips",w:"Skip a scale degree, then return to the one in between.",s:up.slice(0,-2).flatMap((_,i)=>T([up[i],up[i+2],up[i+1]]))});
 d.push({n:"Interval ear training",w:"Sing back these targets. These drills use the raga’s notes, not necessarily its characteristic phrases.",s:intervalDrill(r),random:true});
 const gk=Object.keys(r.gm);if(gk.length)d.push({n:"Gamaka drill",w:"Anchor on S, then sustain the gamaka note and shake it. Matching allows wider swing.",s:gk.flatMap(k=>[{p:0,nm:"S",b:1},{p:P(r.aro.concat(r.ava).find(t=>B(t)==k)),nm:k,b:4}])});return d}
function practise(){const r=cur;drills=mkDrills(r);if(sel>=drills.length)sel=0;
 $("practise").innerHTML=`<h2>${r.name}: practise</h2><div class=meta>Tempo and drills follow the raga's feel${Object.keys(r.gm).length>=2?" (gamaka-heavy: slower, more sustain)":""}.</div>
 <div class=row><label>Tempo <input type=range id=pb min=36 max=120 value=${tempo(r)}> <span id=pbv>${tempo(r)}</span> bpm</label>
 <label>Mode <select id=pm><option value=cr>Listen, then sing it back</option><option value=free>Just show my pitch</option></select></label></div>
 <div class="drill-tabs" role="tablist" aria-label="Practice drills">
 ${drills.map((drill,i)=>`<button role="tab" id="drill-tab-${i}" aria-controls="drill-panel" aria-selected="${i===sel}" tabindex="${i===sel?0:-1}" data-pick="${i}">${drill.n}</button>`).join("")}</div>
 <section id="drill-panel" role="tabpanel" aria-labelledby="drill-tab-${sel}">
 ${sel>=3 && sel<=7?"<div class=meta>Gnanamrutha Bodhini · Foundation studies</div>":""}
 <h3>${drills[sel].n}</h3><p>${drills[sel].w}</p><div class=steps id=steps></div>${drills[sel].random?"<button id=shuffle>New interval pattern</button>":""}
 <div class=row><button class=pri id=go>Start</button><button id=stop>Stop</button><button id=hear>Hear drill only</button></div>
 <div class=live id=lv>–</div><div class=meter><i id=mk></i></div><div id=cents style="color:var(--mu);font-size:13px">Use headphones so the mic doesn't hear the reference. Needle in the centre = in tune.</div>
 <div id=res></div></section>`;
 $("practise").insertAdjacentHTML("afterbegin", `<label>Practice raga <select id="practiceRaga">${ragaOptions()}</select></label>`);
 searchableRaga("practiceRaga");
 $("practiceRaga").onchange = e => {cur = ragas[+e.target.value]; render();};
 $("pb").oninput=()=>$("pbv").textContent=$("pb").value;steps()}
function steps(sc){const s=drills[sel].s;$("steps").innerHTML=s.map((x,i)=>{const v=sc?sc[i]:null;return`<span class=st id=s${i} style="${v!=null?`background:${v>.6?"var(--ok)":v>.3?"var(--ac2)":"var(--bad)"};color:#fff`:""}">${x.nm}${x.p>=12?"′":""}</span>`}).join("")}
function selectDrill(index) {
 const bpm=$("pb").value, mode=$("pm").value;
 stopCheck();
 sel=index;
 practise();
 $("pb").value=bpm;
 $("pbv").textContent=bpm;
 $("pm").value=mode;
 $("drill-tab-"+sel).focus({preventScroll:true});
 $("drill-tab-"+sel).scrollIntoView({block:"nearest",inline:"nearest"});
}
$("practise").onkeydown=e=>{
 if(!e.target.matches("[data-pick]")) return;
 const count=drills.length;
 const targets={ArrowRight:(sel+1)%count,ArrowLeft:(sel+count-1)%count,Home:0,End:count-1};
 if(!(e.key in targets)) return;
 e.preventDefault();
 selectDrill(targets[e.key]);
};
$("practise").onclick=e=>{const p=e.target.closest("[data-pick]");if(p){selectDrill(+p.dataset.pick);return}
 if(e.target.id=="shuffle"){stopCheck();drills[sel].s=intervalDrill(cur);steps();$("res").textContent="";return}
 if(e.target.id=="go")startCheck();if(e.target.id=="stop")stopCheck();if(e.target.id=="hear"){stopCheck();previewDrill()}};
let previewFrame=0, previewNotes=[];
function previewDrill(){
 const a=ctx(),seq=drills[sel].s,beat=60/+$("pb").value,start=a.currentTime+.1;
 let elapsed=0,previous=null;
 const ends=seq.map(step=>{
   previewNotes.push(note(step.p,start+elapsed,step.b*beat*.97,$("gm").checked&&cur.gm[step.nm],previous,step.nm));
   previous=step.p;elapsed+=step.b*beat;return elapsed;
 });
 const chips=Array.from($("steps").children);
 function frame(){
   const t=a.currentTime-start,index=t<0?-1:ends.findIndex(end=>end>t);
   chips.forEach((chip,i)=>chip.classList.toggle("cur",i===index));
   if(t<elapsed)previewFrame=requestAnimationFrame(frame);
   else previewNotes=[];
 }
 frame();return elapsed+.1;
}
function stopCheck(){cancelAnimationFrame(previewFrame);previewNotes.forEach(o=>o.stop());previewNotes=[];document.querySelectorAll("#steps .cur").forEach(x=>x.classList.remove("cur"));if(run){run.stop=1;run=null}}
async function startCheck(){stopCheck();const R=run={stop:0};try{await startMic()}catch(e){if(R.stop)return;$("res").innerHTML="<div class='box w'>Microphone blocked. Allow mic access for this page to use pitch matching.</div>";return}
 if(R.stop)return;const bpm=+$("pb").value,bt=60/bpm,seq=drills[sel].s,mode=$("pm").value,tot=seq.reduce((x,s)=>x+s.b,0)*bt;$("res").innerHTML="";
 let wait=0;if(mode=="cr"){wait=previewDrill()+.8;$("lv").textContent="Listen…"}
 const t0=performance.now()+wait*1000,hits=seq.map(()=>[0,0]);let starts=[],acc=0;seq.forEach(s=>{starts.push(acc);acc+=s.b*bt});
 const loop=()=>{if(R.stop)return;const now=(performance.now()-t0)/1000,f=detect();
 if(f){const m=12*Math.log2(f/saHz()),pc=((m%12)+12)%12;let best=null;r_=cur.ps.forEach(p=>{const d=(((pc-p+6)%12)+12)%12-6;if(best==null||Math.abs(d)<Math.abs(best.d))best={p,d}});
  if(best){$("lv").textContent=pname(cur,best.p);$("mk").style.left=(50+Math.max(-50,Math.min(50,best.d*100))/2)+"%";$("cents").textContent=(best.d>=0?"+":"")+Math.round(best.d*100)+" cents from "+pname(cur,best.p)}}
 else $("lv").textContent="…";
 if(mode=="cr"&&now>=0&&now<tot){let i=starts.findIndex((s,k)=>now>=s&&now<s+seq[k].b*bt);if(i>=0){document.querySelectorAll(".st").forEach((x,k)=>x.classList.toggle("cur",k==i));const into=(now-starts[i])/(seq[i].b*bt);if(into>.2){hits[i][1]++;const tol=cur.gm[seq[i].nm]?65:35;if(f&&Math.abs(errTo(f,seq[i].p))<=tol)hits[i][0]++}}}
 if(mode=="cr"&&now>=tot){finish(hits);return}
 requestAnimationFrame(loop)};requestAnimationFrame(loop)}
var r_;
function finish(h){run=null;const sc=h.map(([a,b])=>b?Math.min(1,a/b/.8):0),tot=Math.round(100*sc.reduce((x,y)=>x+y,0)/sc.length);steps(sc);
 const lab=tot>=85?"Excellent: tuned and steady":tot>=65?"Good: a few notes drifting":tot>=40?"Getting there: repeat slowly":"Slow it down and hold each note longer";
 const weak=sc.map((v,i)=>[v,drills[sel].s[i].nm]).filter(x=>x[0]<.5).map(x=>x[1]);
 $("res").innerHTML=`<div class=score>${tot}%</div><div>${lab}.${weak.length?` Work on: <b>${[...new Set(weak)].join(", ")}</b>.`:""}</div><div class=meta>Green = matched, amber = close, red = missed. Scoring ignores the octave you sing in.</div>`;$("lv").textContent="–"}
