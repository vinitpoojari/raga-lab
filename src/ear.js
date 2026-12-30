// Keep the sound syllable-free: the learner, not the sample, supplies the name.
const ear = (() => {
  const panel = $("ear"), storage = "raga-lab.ear.v1";
  const lessons = [
    ["Home & fifth", "S P S'", "Hum Sa comfortably. Jump to Pa, then come home. Upper Sa has the same name but sounds higher."],
    ["Ri or Ga?", "S R2 G3", "Sing Sa–Ri–Ga, then Sa–Ga. Hear Ri silently on the second pass. Ri is also called Re."],
    ["Ga or Ma?", "S R2 G3 M1", "Walk to Ga. Move just one semitone higher to Ma, then back to Ga. Try the same motion on ‘aa’."],
    ["Meet Pa again", "S R2 G3 M1 P", "Sing up to Pa. From Pa, step down to Ma, then Ga. Now try finding Ga directly from Sa."],
    ["Above Pa", "S P D2 N3 S'", "Use Pa as a second anchor. Sing Pa–Dha–Ni–upper Sa, then reverse it."],
    ["Full octave", "S R2 G3 M1 P D2 N3 S'", "Imagine the steps before you sing. Alternate between walking from Sa and jumping straight to the note."],
    ["Your atlas raga", "", "Practise the individual pitches of the raga last selected in the atlas. This pitch ladder is not a prescribed raga phrase."]
  ];
  const names = {S:"Sa",R:"Ri",G:"Ga",M:"Ma",P:"Pa",D:"Dha",N:"Ni"};
  const label = t => t==="S'" ? "Upper Sa" : names[t[0]]+(t[1]||"");
  const path = a => a.map(label).join(" → ");
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storage)) || {}; } catch {}
  let level = lessons[saved.level] ? saved.level : 0, focus = "P", mode = "learn";
  let pool, scope, stats, count = 1, round, sources = [], timers = [], capture;
  const save = () => { try {localStorage.setItem(storage,JSON.stringify(saved));} catch {} };
  const pick = list => list[Math.floor(Math.random()*list.length)];
  function stop() {
    sources.forEach(s=>s.stop());
    timers.forEach(clearTimeout);
    sources=[]; timers=[];
    panel.querySelectorAll(".sounding").forEach(b=>b.classList.remove("sounding"));
    capture?.getTracks().forEach(track=>track.stop());
    capture=null;
    if($("earLoop")) $("earLoop").textContent="▶ Start eyes-closed drill";
    pending++;
  }
  let pending=0;
  function play(notes, highlight=false) {
    stop();
    const a=ctx();
    notes.forEach((t,i)=>{
      if(!t) return;
      const start=a.currentTime+.04+i*.72, osc=a.createOscillator(), gain=a.createGain();
      osc.type="triangle";
      osc.frequency.value=hz(P(t));
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(.28,start+.035);
      gain.gain.exponentialRampToValueAtTime(.001,start+.67);
      osc.connect(gain).connect(a.destination);
      osc.start(start); osc.stop(start+.69); sources.push(osc);
      const button=highlight && panel.querySelector(`[data-tone="${t}"]`);
      if(button) [true,false].forEach((on,j)=>timers.push(setTimeout(()=>
        button.classList.toggle("sounding",on),40+i*720+j*660)));
    });
  }
  function setup() {
    pool=lessons[level][1] ? lessons[level][1].split(" ") :
      [...new Set([...cur.aro,...cur.ava])].sort((a,b)=>P(a)-P(b));
    scope=level===6 ? "raga:"+cur.name : "step:"+level;
    stats=saved[scope] ||= {total:0,hits:0,best:0,mix:{}};
    if(!pool.includes(focus)) focus=pool[1];
  }
  const route = t => pool.slice(0,pool.indexOf(t)+1);
  const button = (action,title,primary=false) => `<button data-ear="${action}" class="${primary?"pri":""}">${title}</button>`;
  function tones() {
    return `<div class="ear-tones">${pool.map(t=>`<button data-tone="${t}" aria-pressed="${mode==="learn"&&focus===t}"><strong>${label(t)}</strong></button>`).join("")}</div>`;
  }
  function biggest() {
    return Object.entries(stats.mix).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1])[0]?.[0].split("|");
  }
  function lesson() {
    return `<h3>${lessons[level][0]}</h3><p>${lessons[level][2]}</p>
      ${tones()}<p class="ear-path">${path(route(focus))}</p>
      <div class="row">${button("walk","▶ Walk up & back",true)}${button("jump","▶ Sa → "+label(focus)+" → Sa")}</div>
      <hr><h3>Sing ${label(focus)} from Sa</h3>
      <p>Play Sa. Imagine ${label(focus)}, hum it, then sing its name. Check without moving your voice to meet the answer.</p>
      <div class="row">${button("root","▶ Sa")}${button("listen","Check my singing")}${button("reveal","▶ Hear "+label(focus))}</div>
      <p id="earMic" role="status">Optional mic · checks steady pitch, not words, in any octave. Use headphones.</p>
      ${button("game","Try five questions →",true)}
      <hr><h3>Eyes-closed drill</h3>
      <p>Hear Sa and a mystery tone. Sing its name in the gap. Count the steps back to Sa to check yourself. Six turns, no score.</p>
      <button id="earLoop" data-ear="loop">▶ Start eyes-closed drill</button>`;
  }
  function game() {
    if(!round) return `<h3>Name what you hear</h3><p>Hear Sa, then a pause, then the mystery sound. Hum it back before choosing. Replays are free.</p>
      <div class="row">${[1,2,3].map(n=>button("start"+n,n===1?"One note":n+" notes",n===1)).join("")}</div>`;
    const {target,answer,score,index,done,results}=round;
    if(done) return `<h3>${score} / 5 · Round complete</h3><p>${score===5?"Try a different Sa or add one more note.":"Sing the corrections slowly, then try again."}</p>
      ${results.map((r,i)=>`<p>${i+1}. ${r.right?"✓":"↺ You chose "+path(r.answer)+" · target:"} ${path(r.target)} ${button("review"+i,"▶ Replay")}</p>`).join("")}
      <div class="row">${button("start"+count,"Play again",true)}${button("reset","Change length")}${button("learn","Back to lesson")}</div>`;
    const ready=answer.length===count;
    return `<small>QUESTION ${index} / 5 · ${score} CORRECT</small>
      <h3>${ready ? (results.at(-1).right?"That's it!":"Listen to the difference") : "Sa … then what?"}</h3>
      <div class="row">${button("repeat","▶ Sa + mystery",true)}${button("root","▶ Sa only")}</div>
      <p class="ear-path">${Array.from({length:count},(_,i)=>answer[i]?label(answer[i]):"___").join(" → ")}</p>
      ${ready ? `<p>Target: <strong>${path(target)}</strong></p>
        <div class="row">${button("contrast","▶ Yours, then target")}${button("resolve","▶ Walk back to Sa")}</div>
        ${button("next",index===5?"See results":"Next question →",true)}` :
        tones()+(answer.length?button("undo","Undo last"):"")}`;
  }
  function renderEar() {
    setup();
    const pair=biggest();
    panel.innerHTML=`<div class="ear-head"><div><small>EAR TRAINING · RELATIVE PITCH</small><h2>Find your way from Sa</h2></div>
      <label>Lesson <select id="earLevel">${lessons.map(([title],i)=>`<option value="${i}" ${level===i?"selected":""}>${i+1}. ${i===6?cur.name:title}</option>`).join("")}</select></label></div>
      <div class="ear-grid"><article><div class="drill-tabs">${["learn","game"].map((m,i)=>`<button data-ear="${m}" aria-pressed="${m===mode}">${i?"Play · 5 questions":"Learn · no score"}</button>`).join("")}</div>
      ${mode==="learn"?lesson():game()}</article>
      <aside><small>YOUR PRACTICE</small><h3>${stats.total?stats.hits+" / "+stats.total+" correct":"Start with Sa"}</h3>
      <p>${stats.total?"Best completed round: "+stats.best+"/5 · this lesson":"Take one small step at a time. You don’t need perfect pitch."}</p>
      ${pair?`<p>Review: you heard <b>${label(pair[0])}</b> and chose <b>${label(pair[1])}</b>.</p>${button("pair","▶ Compare from Sa")}`:""}
      <hr><small>AWAY FROM THE SCREEN</small><p>Choose a comfortable hum as Sa. Sing ${path(route(pool[2] || pool[1]))}, return to Sa, then repeat while imagining the intermediate note instead of singing it. Check against the lesson later.</p>
      <details><summary>How to practise</summary><p>Start with one note. Try two or three after you can name singles. Return tomorrow, then change Sa to test the relationship rather than memorising a frequency.</p>
      <p>Lessons 1–6 use subsets of Shankarabharanam. Numbers mark swara variants. Plain tones keep names hidden; gamakas and raga identification come later. Scores stay in this browser when storage is available.</p></details></aside></div>`;
  }
  async function listen() {
    stop();
    const token=pending, status=$("earMic");
    status.textContent="Allow microphone access, then hold "+label(focus)+" steadily.";
    try {
      const a=ctx(), stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(token!==pending) {stream.getTracks().forEach(t=>t.stop());return;}
      capture=stream;
      const input=a.createAnalyser(), samples=new Float32Array(2048);
      input.fftSize=samples.length;
      a.createMediaStreamSource(stream).connect(input);
      const end=performance.now()+6500;
      let held=[];
      status.textContent="Listening … hold "+label(focus)+" on ‘aa’.";
      function measure() {
        const f=detect(input,samples);
        if(!f || (held.length && Math.abs(1200*Math.log2(f/held[0]))>45)) held=[];
        if(f) held.push(f);
        if(held.length>=8) {
          const pitch=held.sort((a,b)=>a-b)[4], delta=t=>errTo(pitch,P(t));
          const near=pool.find(t=>Math.abs(delta(t))<40);
          const off=Math.round(delta(focus));
          status.textContent=Math.abs(off)<40 ? "Matched "+label(focus)+" · "+Math.abs(off)+" cents from target." :
            (near?"You sang near "+label(near)+". ":"Between lesson notes. ")+
            "Aim "+(off>0?"lower":"higher")+" for "+label(focus)+". ("+Math.abs(off)+" cents "+(off>0?"sharp":"flat")+", nearest octave.)";
          stop();
        } else if(performance.now()>end) {
          status.textContent="No steady pitch yet. Try a longer hum in a quiet room."; stop();
        } else timers.push(setTimeout(measure,65));
      }
      measure();
    } catch {
      if(token===pending) {stop();status.textContent="Mic unavailable. Use HTTPS or localhost and allow access, or compare with Hear "+label(focus)+" instead.";}
    }
  }
  function eyesClosed(turn=1,previous) {
    const t=pick(pool.filter(x=>x!==previous));
    const sequence=["S",null,t,null,null,null,null,...route(t).reverse()];
    play(sequence);
    $("earLoop").textContent="■ Stop drill · "+turn+" / 6";
    timers.push(setTimeout(()=>{
      if(turn<6) eyesClosed(turn+1,t);
      else stop();
    },sequence.length*720+1100));
  }
  function question() {
    const pair=biggest();
    round.index++;
    round.answer=[];
    round.target=Array.from({length:count},()=>pick(pool));
    if(pair && round.index===3) round.target[0]=pick(pair);
    if(count===1 && round.target[0]===round.results.at(-1)?.target[0])
      round.target=[pick(pool.filter(t=>t!==round.target[0]))];
    renderEar();
    play(["S",null,...round.target]);
  }
  function answerTone(t) {
    if(!round || round.done || round.answer.length>=count) return;
    round.answer.push(t);
    if(round.answer.length===count) {
      const {target,answer}=round;
      const right=target.every((x,i)=>x===answer[i]);
      round.results.push({target,answer,right});
      round.score+=Number(right);
      stats.total++; stats.hits+=Number(right);
      target.forEach((x,i)=>{
        if(x===answer[i]) return;
        const key=x+"|"+answer[i];
        stats.mix[key]=(stats.mix[key]||0)+1;
      });
      if(round.index===5) stats.best=Math.max(stats.best,round.score);
      save();
      if(!right) play(["S",...answer,null,"S",...target]);
    }
    renderEar();
  }
  panel.onchange=e=>{
    if(e.target.id!=="earLevel") return;
    stop(); saved.level=level=+e.target.value; save();
    mode="learn"; round=null; setup(); focus=pool[level===0 ? 1 : pool.length-1]; renderEar();
  };
  panel.onclick=e=>{
    const b=e.target.closest("button");
    if(!b) return;
    const {ear:action,tone}=b.dataset;
    if(tone && mode==="game") {answerTone(tone);return;}
    if(tone) {focus=tone;renderEar();play([tone],true);return;}
    if(action===mode) return;
    if($("earMic")) $("earMic").textContent="Mic checks pitch only · use headphones.";
    if(action==="learn"||action==="game"||action==="reset") {

      stop();mode=action==="learn"?"learn":"game";round=null;renderEar();return;
    }
    if(action.startsWith("start")) {
      count=+action.at(-1);round={score:0,index:0,results:[]};question();return;
    }
    if(action.startsWith("review")) {play(["S",null,...round.results[+action.at(-1)].target]);return;}
    switch(action) {
      case "loop": if(b.textContent.startsWith("■")) stop(); else eyesClosed();break;
      case "walk": {const up=route(focus);play([...up,...up.slice(0,-1).reverse()],true);break;}
      case "jump": play(["S",focus,"S"],true);break;
      case "root": play(["S"]);break;
      case "reveal": play([focus],true);break;
      case "listen": listen();break;
      case "pair": {const [x,y]=biggest();play(["S",x,null,"S",y],true);break;}
      case "repeat": play(["S",null,...round.target]);break;
      case "contrast": play(["S",...round.answer,null,"S",...round.target]);break;
      case "resolve": play(round.target.flatMap(t=>[...route(t).reverse(),null]));break;
      case "undo": round.answer.pop();renderEar();break;
      case "next": if(round.index<5) question(); else {stop();round.done=true;renderEar();}break;
    }
  };
  function enter() {
    if(level===6 && scope!=="raga:"+cur.name) {round=null;mode="learn";}
    renderEar();
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden && tab==="ear") stop();});
  enter.stop=stop;
  return enter;
})();
