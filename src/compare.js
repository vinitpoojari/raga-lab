// Compare tab: note overlap and route between ragas.
// ---------- COMPARE ----------
function compare(){
 const cluster = tab === "galaxy" ? chakraGroup(cur) : null;
 const choices = cluster || ragas;
 const A=cur;if(!cmpB)cmpB=parentOf(A)||ragas.find(r=>r.name=="Dheerasankarabharanam")||ragas[0];if(cluster && (!cluster.includes(cmpB) || cmpB===A)) {
   cmpB=cluster.filter(r=>r!==A).sort((a,b)=>jac(A,b)-jac(A,a))[0];
 } else if(cmpB===A) cmpB=ragas[28];const Bq=cmpB;
 const opt=s=>choices.filter(r=>!cluster || s===A || r!==A).map(r=>`<option value=${r.id} ${r==s?"selected":""}>${r.name}</option>`).join("");
 const add=[...A.ps].filter(p=>!Bq.ps.has(p)),rem=[...Bq.ps].filter(p=>!A.ps.has(p)),both=[...A.ps].filter(p=>Bq.ps.has(p));
 const sim=choices.filter(x=>x!=A).map(x=>[x,jac(A,x)]).sort((a,b)=>b[1]-a[1]).slice(0,6);
 $("compare").innerHTML=`<h2 id="clusterTitle">${cluster ? chakras[chakraIndex(A)]+" chakra" : "Compare"}</h2>
 <div class=row><label>Learning <select id=ca>${opt(A)}</select></label><label>Known <select id=cb>${opt(Bq)}</select></label><button id=cp>Hear both</button></div>
 <div class=meta>Start from a raga you know and see what changes.</div>
 <table><tr>${PL.map(x=>`<th>${x}</th>`).join("")}</tr>
 ${[[A,"learning"],[Bq,"known"]].map(([r,l])=>`<tr>${PL.map((_,p)=>`<td class="${r.ps.has(p)?"u":""} ${r.ps.has(p)&&(r==A?Bq:A).ps.has(p)?"both":""}">${r.ps.has(p)?pname(r,p):""}</td>`).join("")}</tr>`).join("")}</table>
 <div class=meta>Top row: ${A.name} (learning). Bottom row: ${Bq.name} (known). Amber = shared pitch, teal = only in one. Overlap ${Math.round(jac(A,Bq)*100)}%.</div>
 <div class="columns comparison-keys">${[A,Bq].map(r=>`<section><h3>${r.name}</h3>${keyboard(r,false,true)}</section>`).join("")}</div>
 <div class=box><b>Route from ${Bq.name} to ${A.name}:</b> keep ${both.map(p=>pname(A,p)).join(", ")}. ${add.length?`Add <b>${add.map(p=>pname(A,p)).join(", ")}</b>. `:""}${rem.length?`Drop <b>${rem.map(p=>pname(Bq,p)).join(", ")}</b>. `:""}${!add.length&&!rem.length?"Same note set: the difference is entirely phrasing, order and gamaka. ":""}</div>
 <div class="box w"><b>Feel shift:</b> ${Bq.name}: ${Bq.feel}<br>${A.name}: ${A.feel}<br><small>Same notes can feel different: ordering, vakra phrases and gamakas carry the mood. ${A.tip}</small></div>
 <h3>Closest to ${A.name}</h3><div class=row>${sim.map(([x,j])=>`<button data-b="${x.id}">${x.name} · ${Math.round(j*100)}%</button>`).join("")}</div>`;
 searchableRaga("ca");
 searchableRaga("cb");
}
$("compare").onchange=e=>{if(e.target.id=="ca"){cur=ragas[+e.target.value];drawList()}if(e.target.id=="cb")cmpB=ragas[+e.target.value];compare()};
$("compare").onclick=e=>{const b=e.target.closest("[data-b]");if(b){cmpB=ragas[+b.dataset.b];compare();return}
 if (e.target.id === "cp") {
   const scale = raga => toSeq([...raga.aro, ...raga.ava.slice(1)], 1, 1);
   clearTimeout(comparisonTimer);
   const known = scale(cmpB);
   const duration = playSeq(scale(cur), 60, $("gm").checked);
   comparisonTimer = setTimeout(() => playSeq(known, 60, false), (duration + .6) * 1000);
 }
};
