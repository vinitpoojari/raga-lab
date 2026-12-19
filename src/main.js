// Init.
// ---------- init ----------
["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"].forEach((n,i)=>{$("key").add(new Option(n,130.81*2**(i/12)))});$("key").value=$("key").options[2].value;
$("drone").onclick=droneToggle;$("key").onchange=()=>{if(dr){droneToggle();droneToggle()}render()};$("oct").onchange=$("key").onchange;
drawList();render();
