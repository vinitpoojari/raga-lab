const chakras = "Indu Netra Agni Veda Bana Ritu Rishi Vasu Brahma Disi Rudra Aditya".split(" ");
const tempo = r => Object.keys(r.gm).length >= 2 ? 52 : 72;
const pitchNames = "C C♯ D D♯ E F F♯ G G♯ A A♯ B".split(" ");
const polar = (radius, angle) => {
  const a = (angle - 90) * Math.PI / 180;
  return [radius * Math.cos(a), radius * Math.sin(a)];
};
function sector(inner, outer, start, end) {
  return `M${polar(inner,start)} L${polar(outer,start)} A${outer},${outer} 0 0 1 ${polar(outer,end)} L${polar(inner,end)} A${inner},${inner} 0 0 0 ${polar(inner,start)} Z`;
}
function dialLabel(radius, angle, label, size, radial = false) {
  const [x,y] = polar(radius,angle);
  const rotation = radial ? angle - 90 + (angle > 180 ? 180 : 0) : angle + (angle > 90 && angle < 270 ? 180 : 0);
  return `<text transform="translate(${x} ${y}) rotate(${rotation})" font-size="${size}">${label}</text>`;
}
function learn() {
  const wedges = ragas.filter(r => r.mk).map(r => {
    const start = (r.mk - 1) * 5;
    return `<g class="wedge" data-id="${r.id}" role="button" tabindex="0" aria-label="${r.mk}. ${r.name}"><title>${r.name}</title>
      <path d="${sector(137,295,start,start+5)}"/>${dialLabel(211,start+2.5,r.name,9.5,true)}${dialLabel(284,start+2.5,r.mk,10)}</g>`;
  }).join("");
  const rings = chakras.map((name,i) => `<path class="ring" d="${sector(90,137,i*30,i*30+30)}"/>${dialLabel(115,i*30+15,name,12)}`).join("");
  $("learn").innerHTML = `<div class="atlas"><div class="plate"><svg viewBox="-306 -306 612 612" aria-label="72 melakartas arranged clockwise in twelve chakras"><circle r="300" class="rim"/>${wedges}${rings}<circle r="84" class="rim"/><text y="-6" font-size="26">Mēḷakarta</text><text y="20" font-size="13">rāga cakram</text></svg></div>
    <div class="atlas-index"><label>Open a raga <select id="atlasChoice"><option value="">Choose from the index…</option>${ragaOptions().replace("selected","")}</select></label><small>THE RAGA ATLAS</small><h2>The melakarta<br>chakra.</h2><p>Follow the circle clockwise from the top. Each group of six shares its first four swaras.</p>
    <p id="dialHint">Hover over a spoke to read its name. Select it to listen.</p>
    </div></div>`;
  searchableRaga("atlasChoice");
  const hint = e => {const wedge=e.target.closest("[data-id]"); if(wedge) $("dialHint").textContent = wedge.getAttribute("aria-label") + " · " + chakras[Math.floor(+wedge.dataset.id/6)] + " chakra";};
  $("learn").onmouseover = hint;
  $("learn").onfocusin = hint;
  $("learn").onclick = e => {const wedge=e.target.closest("[data-id]"); if(wedge) openRaga(+wedge.dataset.id);};
  $("learn").onkeydown = e => {if(e.target.matches(".wedge") && ["Enter"," "].includes(e.key)){e.preventDefault();openRaga(+e.target.dataset.id);}};
  $("atlasChoice").onchange = e => {if(e.target.value !== "") openRaga(+e.target.value);};
}
function openRaga(id) {
  $("closeFolio").textContent = tab==="builder" ? "← Back to builder" : "← Back to atlas";
  cur = ragas[id]; cmpB = null;
  $("detailControls").append($("controls"));
  renderDetail();
  if (!$("folio").open) $("folio").showModal();
  $("folio").scrollTop = 0;
}
$("closeFolio").onclick = () => $("folio").close();
$("folio").onclose = () => {
  $("controlsHome").append($("controls"));
  $("detail").replaceChildren();
  $("atlasChoice").value = "";
  $("atlasChoice").previousElementSibling.querySelector("input").value = "";
};
function keyboard(r, selectable = false, western = false) {
  const sa = $("key").selectedIndex;
  const whites = [0,2,4,5,7,9,11];
  let whiteCount = 0;
  const light = [], dark = [];
  const lastKey = sa + 12 + (whites.includes(sa) ? 0 : 1);
  for(let k = 0; k <= lastKey; k++) {
    const pc = k%12, relative = k-sa;
    const active = relative >= 0 && relative <= 12 && r.ps.has(relative%12);
    const label = selectable ? pitchNames[pc] : active ? (relative===12 ? "S′" : pname(r,relative%12)) : "";
    const white = whites.includes(pc);
    const x = whiteCount*40 - (white ? 0 : 12);
    const attrs = selectable && relative>=0 && relative<=12 ? `data-pitch="${relative}" tabindex="0" role="button" aria-label="${label}${relative%12===0?' · Sa':''}" aria-pressed="${active}"` : "";
    const noteName = western && active ? `<text x="${x+(white?20:12)}" y="${white?104:57}" class="${white?"ink":"chalk"}">${pitchNames[pc]}</text>` : "";
    const key = `<g ${attrs}><rect x="${x}" width="${white?40:24}" height="${white?144:91}" class="${white?'ivory':'ebony'}"/>${noteName}<text x="${x+(white?20:12)}" y="${white?120:77}" class="${white?'ink':'chalk'}">${label}</text></g>`;
    (white ? light : dark).push(key);
    if(white) whiteCount++;
  }
  return `<svg class="keyboard" viewBox="-1 -1 ${whiteCount*40+2} 147" role="${selectable?'group':'img'}" aria-label="${r.name} keyboard, Sa on ${pitchNames[sa]}">${light.join("")}${dark.join("")}</svg>`;
}
function shiftMatches(r) {
  const pitches = [...r.ps].sort((a,b)=>a-b);
  return pitches.slice(1).map(root => {
    const intervals = pitches.map(p=>(p-root+12)%12).sort((a,b)=>a-b);
    const matches = ragas.filter(other=>other.matched !== false && other.ps.size===intervals.length && intervals.every(p=>other.ps.has(p)));
    return {root,intervals,matches};
  }).filter(shift=>shift.matches.length);
}
function renderDetail() {
  const r = cur, shifts = shiftMatches(r);
  const children = r.mk ? ragas.filter(child => child.par === r.mk)
    .sort((a,b) => a.name.localeCompare(b.name)) : [parentOf(r)];
  const familyButtons = list => list.map(item =>
    `<button data-open="${item.id}">${item.name}</button>`).join("");
  const additional = children.filter(item => item.matched === false);
  const source = `<a href="https://www.karnatik.com/janyalist2.shtml#${r.mk || r.par}" target="_blank" rel="noopener">Karnatik ↗</a>`;
  const wiki = '<a href="https://en.wikipedia.org/wiki/List_of_Janya_ragas" target="_blank" rel="noopener">Wikipedia ↗</a>';
  const videos = recordings[r.name] || [];
  const link = query => "https://www.youtube.com/results?search_query="+encodeURIComponent(r.name+" "+query);
  $("detail").innerHTML = `<label>Raga <select id="detailChoice">${ragaOptions()}</select></label><small>${r.mk ? chakras[Math.floor(r.id/6)]+" chakra · Melakarta "+r.mk : "Janya of "+parentOf(r).name}</small><h2 id="ragaTitle">${r.name}</h2>
    <div class="columns"><section><h3>Swara study</h3><p>Arohana · ascent</p>${r.aro.map(t=>sw(r,t)).join(" ")}<p>Avarohana · descent</p>${r.ava.map(t=>sw(r,t)).join(" ")}
    <div class="row"><button data-play="aro">▶ Ascent</button><button data-play="ava">▶ Descent</button><label>BPM <input id="lb" type="number" min="36" max="160" value="${tempo(r)}"></label></div><p>${r.tip}</p></section>
    <section><h3>Keyboard study</h3>${keyboard(r)}<p>Sa = ${pitchNames[$("key").selectedIndex]} · ${r.aro.map(t=>pitchNames[(P(t)+$("key").selectedIndex)%12]).join(" · ")}</p></section></div>
    <h3>${r.mk?'Janya ragas':'Parent melakarta'}</h3>
    <div class="row">${familyButtons(children.filter(item => item.matched !== false))}</div>
    ${additional.length ? `<details><summary>Karnatik only · ${additional.length} more (unconfirmed)</summary><div class="row">${familyButtons(additional)}</div></details>` : ""}
    ${r.mk ? `<p>Selected forms from ${source} and ${wiki}. Parent assignments and scales can vary by tradition.</p>` :
      r.spelling ? `<p>${source} · ${r.spelling}. ${r.matched ? `Parent and both scales also match ${wiki}. The indexes may share sources.` : "Single-source form. Parent and scales not independently confirmed."}</p>` : ""}
    <h3>Grahabhedam</h3><p>Keep the pitches; hear a different swara as Sa. These are exact pitch-set matches within the atlas (excluding unconfirmed additions), not guarantees of identical phrasing.</p>
    ${shifts.map(s=>`<div class="entry"><button data-root="${s.root}">▶ ${pname(r,s.root)} as Sa</button><span>${s.matches.map(m=>`<button class="link" data-open="${m.id}">${m.name}</button>`).join(" · ")}</span></div>`).join("") || "<p>No matching shift in this catalogue.</p>"}
    <h3>Listening shelf</h3>${videos.map(([name,id])=>`<div class="entry"><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${id}">${name.replaceAll("&","&amp;").replaceAll("<","&lt;")} ↗</a></div>`).join("")}<a href="${link("Carnatic kriti vocal")}" target="_blank" rel="noopener">Find more performances on YouTube ↗</a>
    <details><summary>Film music</summary><a href="${link("film songs")}" target="_blank" rel="noopener">Search for film interpretations ↗</a></details>`;
  searchableRaga("detailChoice");
  $("detailChoice").onchange = e => openRaga(+e.target.value);
  $("detail").onclick = e => {
    const b = e.target.closest("button"); if(!b) return;
    const bpm = Math.min(160,Math.max(36,+$("lb").value || 72));
    if(b.dataset.open!==undefined) openRaga(+b.dataset.open);
    if(b.dataset.note!==undefined) note(+b.dataset.note,ctx().currentTime+.03,1,$("gm").checked && r.gm[b.dataset.swara],null,b.dataset.swara);
    if(b.dataset.play) playSeq(toSeq(r[b.dataset.play]),bpm,$("gm").checked);
    if(b.dataset.root) {
      const shift = shifts.find(s=>s.root===+b.dataset.root);
      playSeq([0,...shift.intervals,12].map((n,i)=>({p:shift.root+n,b:i===0?2:1,nm:""})),bpm,false);
    }
  };
}
