const builderNotes = new Set([0]);
function builder() {
  const panel = $("builder");
  const pitches = [...builderNotes].sort((a,b)=>a-b);
  const names = pitches.map(p=>pitchNames[($("key").selectedIndex+p)%12]);
  panel.innerHTML = `<small>EAR TO KEYBOARD</small><h2>Find a raga.</h2>
    <p>Set Sa to your home note. Sing a phrase, then pick out its notes on the keyboard by ear. Click a key again to remove it. Sa stays selected.</p>
    ${keyboard({name:"Scale builder",ps:builderNotes},true)}
    <p>${pitches.length} distinct notes · ${names.join(" · ")}</p>
    <div class="row"><button id="identify">Run · find matches</button><button id="hearScale">Hear selection</button><button id="clearScale">Clear</button></div>
    <div id="candidates" aria-live="polite"></div>`;
  const toggle = key => {
    const p = +key.dataset.pitch, pc = p%12;
    note(p,ctx().currentTime+.02,.45,null);
    if(pc) {
      if(builderNotes.has(pc)) builderNotes.delete(pc); else builderNotes.add(pc);
      builder();
      panel.querySelector(`[data-pitch="${p}"]`).focus();
    }
  };
  panel.onclick = e => {
    const key=e.target.closest("[data-pitch]");
    if(key) toggle(key);
    const result=e.target.closest("[data-match]");
    if(result) openRaga(+result.dataset.match);
  };
  panel.onkeydown = e => {
    if(e.target.matches("[data-pitch]") && ["Enter"," "].includes(e.key)) {e.preventDefault();toggle(e.target);}
  };
  $("clearScale").onclick=()=>{builderNotes.clear();builderNotes.add(0);builder();};
  $("hearScale").onclick=()=>playSeq([...pitches,12].map(p=>({p,b:1,nm:""})),80,false);
  $("identify").onclick=()=>{
    const matches=ragas.filter(r=>r.matched !== false && r.ps.size===pitches.length && pitches.every(p=>r.ps.has(p)));
    $("candidates").innerHTML=matches.length ? `<h3>Matching scales</h3><p>Excluding unconfirmed additions. These use exactly your selected keys. Compare ascent, descent and gamakas to distinguish ragas that share notes.</p><div class="row">${matches.map(r=>`<button data-match="${r.id}">${r.name} · ${r.mk?'Melakarta '+r.mk:'Janya of '+parentOf(r).name}</button>`).join("")}</div>` : "<p>No exact match in this atlas. Check Sa, then add or remove a note and run again.</p>";
  };
}
