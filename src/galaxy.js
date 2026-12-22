// Each chakra fixes Ri, Ga and Ma; the six stars vary Dha and Ni.
const melas = ragas.filter(r => r.mk);
const chakraIndex = r => Math.floor((r.mk - 1) / 6);
const chakraGroup = r => melas.filter(other => chakraIndex(other) === chakraIndex(r));
let previousPair;

function openCluster(raga) {
  previousPair = [cur, cmpB];
  cur = raga;
  cmpB = null;
  $("clusterControls").append($("controls"));
  $("clusterDialog").append($("compare"));
  $("compare").hidden = false;
  compare();
  $("clusterDialog").showModal();
  $("clusterDialog").scrollTop = 0;
}

$("backGalaxy").onclick = () => $("clusterDialog").close();
$("clusterDialog").onclose = () => {
  clearTimeout(comparisonTimer);
  for (const source of activeNotes) source.stop();
  $("controlsHome").append($("controls"));
  $("compare").hidden = true;
  $("galaxy").before($("compare"));
  [cur, cmpB] = previousPair;
  $("findMela").value = "";
  $("galaxy").querySelector("input").value = "";
};

function constellation(name, group) {
  const stars = melas.filter(r => chakraIndex(r) === group);
  const hue = [172,199,225,256,293,338,25,44,156,197,247,316][group];
  const points = stars.map((r,i) => {
    const angle = i * Math.PI / 3 + group * .37;
    const radius = i % 2 ? 1 : .76;
    return [50 + 37 * radius * Math.cos(angle), 49 + 35 * radius * Math.sin(angle)];
  });
  const lines = [];
  const buttons = stars.map((r,i) => {
    const [x,y] = points[i];
    for (let j=0; j<i; j++) {
      if (jac(r,stars[j]) < .75) continue;
      const [endX,endY] = points[j];
      lines.push(`<line x1="${x}" y1="${y}" x2="${endX}" y2="${endY}"/>`);
    }
    return `<button class="star" style="left:${x}%;top:${y}%" data-mela="${r.id}" aria-label="${r.mk}. ${r.name}" title="${r.name}">${r.mk}</button>`;
  });
  return `<div class="constellation" style="--hue:${hue};animation-delay:-${group*1.7}s">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>
    <strong>${name}</strong>${buttons.join("")}</div>`;
}

function galaxy() {
  $("galaxy").innerHTML = `<div class="sky">
    <div class="sky-head"><div><h2>Raga galaxy</h2>
    <p>72 melakartas in 12 chakras. Lines connect scales sharing six of seven pitches.</p></div>
    <label>Find a melakarta <select id="findMela"><option value=""></option>${melas.map(r=>`<option value="${r.id}">${r.mk}. ${r.name}</option>`).join("")}</select></label></div>
    <div id="starHint">Choose a star to compare ragas in its chakra.</div>
    <div class="star-map">${chakras.map(constellation).join("")}</div></div>`;
  searchableRaga("findMela");
  $("findMela").onchange = e => openCluster(ragas[+e.target.value]);
  const map = $("galaxy").querySelector(".star-map");
  map.onmouseover = map.onfocusin = e => {
    const star = e.target.closest("[data-mela]");
    if (!star) return;
    const r = ragas[+star.dataset.mela];
    $("starHint").textContent = r.mk+". "+r.name+" · "+chakras[chakraIndex(r)]+" · "+r.aro.join(" ");
  };
  map.onclick = e => {
    const star = e.target.closest("[data-mela]");
    if (star) openCluster(ragas[+star.dataset.mela]);
  };
}
