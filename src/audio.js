// Web Audio: synth tone (with gamaka), drone, sequence playback.
// ---------- audio ----------
let ac,dr=null;const ctx=()=>{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state=="suspended")ac.resume();return ac};
const saHz=()=>+$("key").value*+$("oct").value*0.5;const hz=p=>saHz()*2**(p/12);
function note(p,t,d,g,prev){const a=ctx(),o=a.createOscillator(),f=a.createBiquadFilter(),gn=a.createGain();o.type="sawtooth";f.type="lowpass";f.frequency.value=1600;
 const fr=hz(p);o.frequency.setValueAtTime(g=="j"&&prev!=null?hz(prev):fr,t);
 if(g=="j"&&prev!=null)o.frequency.exponentialRampToValueAtTime(fr,t+Math.min(.25,d*.4));
 if(g=="k"){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=5.5;lg.gain.value=fr*.03;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.1)}
 gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.2,t+.04);gn.gain.setValueAtTime(.2,t+Math.max(.05,d-.08));gn.gain.linearRampToValueAtTime(0,t+d);
 o.connect(f);f.connect(gn);gn.connect(a.destination);o.start(t);o.stop(t+d+.05);return o}
function playSeq(seq,bpm,useG){const a=ctx(),bt=60/bpm;let t=a.currentTime+.1,prev=null;
 seq.forEach(s=>{const g=useG?cur.gm[s.nm]:null;note(s.p,t,s.b*bt*.97,g,prev);prev=s.p;t+=s.b*bt});return seq.reduce((x,s)=>x+s.b,0)*bt}
const toSeq=(arr,b=1,end=2)=>arr.map((t,i)=>({p:P(t),nm:B(t),b:i==arr.length-1?end:b}));
function droneToggle() {
  const a = ctx(), button = $("drone");
  if (dr) {
    dr.forEach(voice => voice.stop());
    dr = null;
  } else {
    // Include upper harmonics so Sa remains audible on small speakers.
    const harmonics = new Float32Array([0, 1, .48, .28, .16, .08]);
    const wave = a.createPeriodicWave(new Float32Array(harmonics.length), harmonics);
    dr = [[0, .13], [7, .075], [12, .085], [-12, .035]].map(([pitch, level]) => {
      const voice = a.createOscillator(), gain = a.createGain();
      voice.setPeriodicWave(wave);
      voice.frequency.value = hz(pitch);
      gain.gain.setValueAtTime(0, a.currentTime);
      gain.gain.linearRampToValueAtTime(level, a.currentTime + .08);
      voice.connect(gain);
      gain.connect(a.destination);
      voice.onended = () => { voice.disconnect(); gain.disconnect(); };
      voice.start();
      return voice;
    });
  }
  button.textContent = dr ? "Drone: on" : "Drone: off";
  button.classList.toggle("on", Boolean(dr));
  button.setAttribute("aria-pressed", String(Boolean(dr)));
}
