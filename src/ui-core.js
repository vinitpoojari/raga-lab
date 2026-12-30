const ragaOptions = () => ragas.map(r => `<option value="${r.id}" ${r === cur ? "selected" : ""}>${r.mk ? r.mk + ". " : ""}${r.name}${r.matched === false ? " · unconfirmed" : ""}</option>`).join("");
function drawList() {
  const select = $("practiceRaga");
  if (select) select.value = cur.id;
}
document.querySelector(".tabs").onclick = event => {
  const button = event.target.closest("[data-t]");
  if (!button) return;
  tab = button.dataset.t;
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("act", b === button));
  ["learn","ear","practise","rhythm","builder","compare","galaxy"].forEach(id => $(id).hidden = id !== tab);
  render();
};
const sw = (r,t) => `<button class="chip ${r.gm[B(t)] ? "g" : ""}" data-note="${P(t)}" data-swara="${B(t)}">${t}</button>`;
function render() {
  ear.stop();
  for (const id of ["sound","gm"]) $(id).closest("label").hidden = tab === "ear";
  stopCheck();
  stopTala();
  $("controlsHome").hidden = tab === "learn" || tab === "rhythm" || tab === "galaxy";
  if ($("clusterDialog").open) { compare(); return; }
  if ($("folio").open) { renderDetail(); return; }
  ({learn,ear,practise,rhythm,builder,compare,galaxy})[tab]();
}

function searchableRaga(id) {
  const select = $(id);
  const field = document.createElement("span");
  field.className = "raga-search";
  field.innerHTML = `<input type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-list" placeholder="Search ragas…" autocomplete="off"><span role="listbox" id="${id}-list" hidden></span>`;
  select.hidden = true;
  select.before(field);
  const input = field.firstElementChild, list = field.lastElementChild;
  const normalize = text => text.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().trim();
  const options = [...select.options].filter(o => o.value !== "");
  let index = -1;
  function close() {
    input.value = select.value ? select.selectedOptions[0].text : "";
    list.hidden = true;
    input.setAttribute("aria-expanded","false");
    input.removeAttribute("aria-activedescendant");
  }
  function show(query) {
    const term = normalize(query);
    const matches = options.filter(o => normalize(o.text).includes(term));
    list.innerHTML = matches.map(o => `<span role="option" id="${id}-${o.value}" data-value="${o.value}">${o.text}</span>`).join("") || "No matching ragas";
    index = -1;
    list.hidden = false;
    input.setAttribute("aria-expanded","true");
    input.removeAttribute("aria-activedescendant");
  }
  function choose(option) {
    if (!option) return;
    select.value = option.dataset.value;
    close();
    select.dispatchEvent(new Event("change",{bubbles:true}));
  }
  close();
  input.onfocus = () => { input.select(); show(""); };
  input.onclick = () => { if (list.hidden) show(""); };
  input.oninput = () => show(input.value);
  input.onchange = e => e.stopPropagation();
  input.onblur = close;
  list.onmousedown = e => e.preventDefault();
  list.onclick = e => choose(e.target.closest("[role=option]"));
  input.onkeydown = e => {
    if (e.key === "Escape" && !list.hidden) {
      e.preventDefault();
      close();
    }
    if (e.key === "Enter" && !list.hidden) {
      e.preventDefault();
      choose(list.children[Math.max(0,index)]);
    }
    if (!["ArrowDown","ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    if (list.hidden) show("");
    if (!list.children.length) return;
    list.children[index]?.removeAttribute("aria-selected");
    index = Math.max(0,Math.min(list.children.length-1,index+(e.key==="ArrowDown"?1:-1)));
    const option = list.children[index];
    option.setAttribute("aria-selected","true");
    input.setAttribute("aria-activedescendant",option.id);
    option.scrollIntoView({block:"nearest"});
  };
}
