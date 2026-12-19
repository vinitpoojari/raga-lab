const talaCycles = [
  ["Adi", ["Clap","Little finger","Ring finger","Middle finger","Clap","Wave","Clap","Wave"], "4 + 2 + 2"],
  ["Chatusra Eka", ["Clap","Little finger","Ring finger","Middle finger"], "4"],
  ["Chatusra Rupaka", ["Clap","Wave","Clap","Little finger","Ring finger","Middle finger"], "2 + 4"],
  ["Tisra Triputa", ["Clap","Little finger","Ring finger","Clap","Wave","Clap","Wave"], "3 + 2 + 2"],
  ["Misra Chapu", ["Wave","Wave","Rest","Clap","Rest","Clap","Rest"], "3 + 2 + 2"],
  ["Khanda Chapu", ["Clap","Rest","Clap","Clap","Rest"], "2 + 3"]
];
const divisions = [
  [["Ta"],["beat"]],
  [["Ta","Ka"],["beat","&"]],
  [["Ta","Ki","Ta"],["beat","trip","let"]],
  [["Ta","Ka","Dhi","Mi"],["beat","e","&","a"]]
];
let talaTimer=null, rhythmStep=0;
const rhythmLessons = [
  {title:"One sound, one pulse", tala:1, division:0, bpm:54, cue:"Say Ta on each count. Clap on one, then count three fingers. Repeat without pausing as you return to the clap.", question:"In one four-beat Eka cycle, how many Ta sounds did you say?", choices:["One","Four","Eight"], answer:1},
  {title:"Fit two sounds into a beat", tala:1, division:1, bpm:54, cue:"Keep yesterday’s pulse. Say Ta on the beat and Ka halfway to the next beat. The hand should not double its speed.", question:"Where does Ka land in 1 & 2 &?", choices:["On beat two","On the &","On the next clap"], answer:1},
  {title:"Divide the same space into three", tala:1, division:2, bpm:54, cue:"Say Ta Ki Ta evenly between hand counts. Contrast one beat of this with one beat of Ta Ka; both phrases must finish in the same time.", question:"Over two beats of triplets, how many syllables fit?", choices:["Four","Three","Six"], answer:2},
  {title:"Carry four through Adi", tala:0, division:3, bpm:60, cue:"Speak Ta Ka Dhi Mi to 1 e & a. Keep speaking across the change from finger counts to clap–wave; arrive back on beat one together.", question:"In one eight-beat Adi cycle at four syllables per beat, how many syllables fit?", choices:["Thirty-two","Sixteen","Eight"], answer:0},
  {title:"Hear a grouped meter", tala:4, division:0, bpm:76, cue:"Speak one Ta per pulse. Accent the first pulse of each group in 3 + 2 + 2. During a gesture rest, continue speaking.", question:"Counting from one, which pulses begin the three groups?", choices:["1, 3, 5","1, 4, 6","1, 4, 7"], answer:1}
];
let masteredLessons = 0, currentLesson = 0;
try {
  masteredLessons = Math.max(0, Math.min(rhythmLessons.length, parseInt(localStorage.getItem("ragaLab.rhythmLessons"),10)||0));
  currentLesson = Math.min(masteredLessons,rhythmLessons.length-1);
} catch { /* The course also works without browser storage. */ }
function showRhythmLessons() {
  const lesson=rhythmLessons[currentLesson];
  $("lessonBook").innerHTML=`<small>GUIDED LESSONS · ${masteredLessons} OF ${rhythmLessons.length} COMPLETE</small>
    <label>Lesson <select id="lessonChoice">${rhythmLessons.map((l,i)=>`<option value="${i}" ${i===currentLesson?"selected":""}>${i+1}. ${l.title}${i<masteredLessons?" ✓":""}</option>`).join("")}</select></label>
    <h3>${lesson.title}</h3><p>${lesson.cue}</p>
    <button id="lessonStart">Practise this lesson · ${lesson.bpm} BPM</button>
    <p>${lesson.question}</p><div class="row">${lesson.choices.map((c,i)=>`<button data-answer="${i}">${c}</button>`).join("")}</div>
    <p id="lessonFeedback" role="status"></p>`;
  $("lessonChoice").onchange=e=>{currentLesson=+e.target.value;showRhythmLessons();};
  $("lessonStart").onclick=()=>{
    $("tala").value=lesson.tala; $("division").value=lesson.division; $("rbpm").value=lesson.bpm;
    $("tala").onchange(); $("rplay").click();
    $("gesture").scrollIntoView({block:"center"});
  };
  $("lessonBook").onclick=e=>{
    const answer=e.target.closest("[data-answer]"); if(!answer)return;
    if(+answer.dataset.answer!==lesson.answer){$("lessonFeedback").textContent="Try again. Count one cycle with the hand, then answer.";return;}
    if(currentLesson===masteredLessons){
      masteredLessons++;
      try { localStorage.setItem("ragaLab.rhythmLessons",masteredLessons); } catch {}
    }
    showRhythmLessons();
    $("lessonFeedback").textContent=currentLesson>masteredLessons ? "Correct. Complete the earlier lessons to record this milestone." : "Correct.";
    if(currentLesson<rhythmLessons.length-1){
      const next=document.createElement("button");next.textContent="Next lesson →";
      next.onclick=()=>{currentLesson++;showRhythmLessons();};$("lessonFeedback").append(" ",next);
    }
  };
}
function stopTala() {
  clearTimeout(talaTimer); talaTimer=null;
  if(window.speechSynthesis) speechSynthesis.cancel();
}
function handDrawing() {
  return `<svg class="gestureHand" viewBox="15 0 160 182" role="img" aria-label="Right hand marks the cycle over the open left palm">
  <defs><linearGradient id="skin" x2=".85" y2="1"><stop stop-color="#ffe2b7"/><stop offset=".55" stop-color="#dfa774"/><stop offset="1" stop-color="#a26d49"/></linearGradient></defs>
  <g class="receivingHand" aria-label="Left palm facing up">
  <path class="palm" d="M18 146 L44 139 Q56 126 69 123 L87 116 Q97 113 99 119 Q99 123 85 131 L122 125 Q137 120 139 126 Q139 130 126 135 L146 131 Q156 130 153 136 Q150 141 130 146 L140 145 Q148 146 141 152 Q124 163 97 167 Q73 173 49 160 L19 167 Z"/>
  <path class="crease" d="M57 147 Q76 136 95 139 M89 155 Q111 153 130 146"/></g>
  <g class="hand"><g class="fingers">
  <path d="M66 83 L60 45"/><path d="M80 77 L77 30"/><path d="M94 76 L95 22"/><path d="M108 79 L115 35"/></g>
  <path class="palm" d="M60 76 Q82 65 112 73 Q119 76 116 87 L132 64 Q142 58 144 67 Q144 72 135 85 L118 111 Q110 120 104 124 L105 136 L77 136 L77 123 Q58 111 58 91 Z"/>
  <path class="crease" d="M70 89 Q82 95 96 89 M84 109 Q98 110 109 92"/></g></svg>`;
}
function rhythm() {
  $("rhythm").innerHTML=`<small>RHYTHM STUDY</small><h2>Keep tāḷa.</h2>
  <div class="bar"><label>Cycle <select id="tala">${talaCycles.map(([n],i)=>`<option value="${i}">${n}</option>`).join("")}</select></label>
  <label>Subdivisions <select id="division">${divisions.map(([s],i)=>`<option value="${i}" ${i===3?"selected":""}>${s.length} per beat</option>`).join("")}</select></label>
  <label>BPM <input id="rbpm" type="number" value="64" min="36" max="140"></label><button id="rplay">▶ Start cycle</button><button id="recite">Hear syllables</button></div>
  <div class="rhythmSheet"><div id="gesture">${handDrawing()}<h3 id="action"></h3><p id="motionCue"></p></div><div><h3 id="cycleTitle"></h3><p>Hold the left palm open. With the right hand, clap into it, count on the indicated finger, or turn away for a wave. Read each column down to line up count and syllable.</p><div id="beats" class="row"></div><table id="parallel"></table></div></div><section id="lessonBook"></section>`;
  const reset = () => {stopTala(); rhythmStep=0; $("rplay").textContent="▶ Start cycle"; rhythmFrame(false);};
  $("tala").onchange=$("division").onchange=reset;
  $("rplay").onclick=()=>{
    if(talaTimer){reset();return;}
    rhythmStep=0; $("rplay").textContent="■ Stop cycle";
    const tick=()=>{rhythmFrame(true);rhythmStep++;talaTimer=setTimeout(tick,60000/Math.min(140,Math.max(36,+$("rbpm").value||64))/divisions[+$("division").value][0].length);};
    tick();
  };
  $("recite").disabled=!window.speechSynthesis;
  $("recite").onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(divisions[+$("division").value][0].join(". "));u.rate=.8;speechSynthesis.speak(u);};
  reset();
  showRhythmLessons();
}
function rhythmFrame(playing) {
  const [name,gestures,grouping]=talaCycles[+$("tala").value];
  const [syllables,counts]=divisions[+$("division").value];
  const sub=rhythmStep%counts.length, beat=Math.floor(rhythmStep/counts.length)%gestures.length;
  const action=gestures[beat];
  $("action").textContent=(beat+1)+" · "+action;
  $("motionCue").textContent=action==="Clap"?"Palm down · touch the open left palm, then lift.":action==="Wave"?"Turn the right palm upward and outward without striking.":action==="Rest"?"Keep the pulse without a strike.":"Mark the count with the "+action.toLowerCase()+".";
  $("cycleTitle").textContent=name+" · "+grouping;
  $("beats").innerHTML=gestures.map((_,i)=>`<span class="pulse ${i===beat?"current":""}">${i+1}</span>`).join("");
  $("parallel").innerHTML=[["Western",counts.map(s=>s==="beat"?beat+1:s)],["Konnakol",syllables]].map(([label,cells])=>`<tr><th>${label}</th>${cells.map((s,i)=>`<td class="${i===sub?"current":""}">${s}</td>`).join("")}</tr>`).join("");
  if(sub===0) {
    const hand=$("gesture").querySelector(".hand");
    const finger=["Little finger","Ring finger","Middle finger"].indexOf(action);
    hand.querySelectorAll(".fingers path").forEach((p,i)=>p.classList.toggle("folded",i===finger));
    if(playing){
      const ready="perspective(360px) translateY(-4px) rotateX(23deg) rotateZ(-8deg)";
      const pose=action==="Wave"?"perspective(360px) translate(10px,-8px) rotateY(155deg) rotateX(25deg)":action==="Clap"?"perspective(360px) translateY(13px) rotateX(82deg)":"perspective(360px) rotateX(24deg)";
      if(action==="Clap") $("gesture").querySelector(".receivingHand").animate([{transform:"none"},{transform:"translateY(4px)",offset:.45},{transform:"none"}],Math.min(700,60000/(+$("rbpm").value||64)));
      if(action!=="Rest") hand.animate([{transform:ready},{transform:pose,offset:.45},{transform:pose,offset:.6},{transform:ready}],Math.min(700,60000/(+$("rbpm").value||64)));
      const a=ctx(), o=a.createOscillator(), gain=a.createGain();o.frequency.value=beat===0?950:640;gain.gain.setValueAtTime(.09,a.currentTime);gain.gain.exponentialRampToValueAtTime(.001,a.currentTime+.06);o.connect(gain);gain.connect(a.destination);o.start();o.stop(a.currentTime+.07);
    }
  }
}
