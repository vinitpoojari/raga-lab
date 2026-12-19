const ragaOptions = () => ragas.map(r => `<option value="${r.id}" ${r === cur ? "selected" : ""}>${r.mk ? r.mk + ". " : ""}${r.name}</option>`).join("");
function drawList() {
  const select = $("practiceRaga");
  if (select) select.value = cur.id;
}
document.querySelector(".tabs").onclick = event => {
  const button = event.target.closest("[data-t]");
  if (!button) return;
  tab = button.dataset.t;
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("act", b === button));
  ["learn","practise","rhythm","builder","compare"].forEach(id => $(id).hidden = id !== tab);
  render();
};
const sw = (r,t) => `<button class="chip ${r.gm[B(t)] ? "g" : ""}" data-note="${P(t)}" data-swara="${B(t)}">${t}</button>`;
function render() {
  stopCheck();
  stopTala();
  $("controlsHome").hidden = tab === "learn" || tab === "rhythm";
  if ($("folio").open) { renderDetail(); return; }
  ({learn,practise,rhythm,builder,compare})[tab]();
}
