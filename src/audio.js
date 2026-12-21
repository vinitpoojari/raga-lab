// Web Audio: sampled voice (with gamaka), drone, sequence playback.
// ---------- audio ----------
let ac,dr=null;const ctx=()=>{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state=="suspended")ac.resume();return ac};
const saHz=()=>+$("key").value*+$("oct").value*0.5;const hz=p=>saHz()*2**(p/12);
let sampler, loading, comparisonTimer;
const activeNotes = new Set();
const vocalMode = () => $("sound").value === "voice";

async function preloadVoice() {
  if (loading || sampler) return;
  loading = true;
  $("soundStatus").textContent = "Loading vocal samples…";
  try {
    // file: pages cannot fetch adjacent WAVs in most browsers.
    if (location.protocol === "file:" && !window.localSwaras) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "src/voice-sample.js?v=4";
        script.onload = resolve;
        script.onerror = () => reject(Error("Offline samples unavailable"));
        document.head.append(script);
      });
    }
    sampler = await loadSwaras(ctx(), "src/sampler/", window.localSwaras);
    $("soundStatus").textContent = "";
  } catch (error) {
    $("soundStatus").textContent = vocalMode() ? "Vocal playback unavailable: " + error.message : "";
  } finally {
    loading = false;
  }
}
$("sound").onchange = () => {
  stopCheck();
  clearTimeout(comparisonTimer);
  for (const source of activeNotes) source.stop();
  activeNotes.clear();
  $("soundStatus").textContent = "";
  if (vocalMode()) preloadVoice();
};

function guardPlayback(event) {
  if (!vocalMode() || sampler) return;
  if (event.type === "keydown" && !["Enter"," "].includes(event.key)) return;
  if (!event.target.closest("[data-note],[data-play],[data-root],[data-pitch],#hearScale,#cp,#hear,#go")) return;
  if (event.target.id === "go" && $("pm").value === "free") return;
  event.preventDefault();
  event.stopImmediatePropagation();
  preloadVoice();
}
document.addEventListener("click", guardPlayback, true);
document.addEventListener("keydown", guardPlayback, true);
preloadVoice();

const sampleOffsets = [0,2,4,5,7,9,11,12];
function sampleIndex(p, name) {
  const pitch = ((p % 12) + 12) % 12;
  if (pitch === 0) return p >= 12 ? 7 : 0;
  // Enharmonic swaras (e.g. R2 and G1) need different sung syllables.
  const degree = "SRGMPDN".indexOf(name?.[0]);
  return degree >= 0 ? degree : [0,1,1,2,2,3,3,4,5,5,6,6][pitch];
}

function note(p, t, d, g, prev, name) {
  const a = ctx(), target = hz(p);
  let source, pitchParam, base;
  if (vocalMode()) {
    if (!sampler) throw Error("Vocal samples are not ready");
    const index = sampleIndex(p, name);
    base = target / (261.625565 * 2 ** (sampleOffsets[index] / 12));
    source = sampler.play(index, t, d, a.destination, base);
    pitchParam = source.playbackRate;
  } else {
    source = a.createOscillator();
    source.type = "sawtooth";
    const filter = a.createBiquadFilter(), gain = a.createGain();
    filter.frequency.value = 1600;
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.2,t+Math.min(.04,d/3));
    gain.gain.setValueAtTime(.2,t+d-Math.min(.08,d/3));
    gain.gain.linearRampToValueAtTime(0,t+d);
    source.connect(filter).connect(gain).connect(a.destination);
    source.start(t);
    source.stop(t+d);
    pitchParam = source.frequency;
    base = target;
  }
  activeNotes.add(source);
  source.addEventListener("ended", () => activeNotes.delete(source));
  pitchParam.setValueAtTime(base,t);
  if (g === "j" && prev != null) {
    pitchParam.setValueAtTime(base * hz(prev) / target,t);
    pitchParam.exponentialRampToValueAtTime(base,t+Math.min(.25,d*.4));
  }
  if (g === "k") {
    // Schedule the pitch contour directly, without a modulation oscillator.
    const count = Math.ceil(d * 100);
    for (let i=1; i<=count; i++) {
      const elapsed = d*i/count;
      pitchParam.linearRampToValueAtTime(base*(1+.03*Math.sin(11*Math.PI*elapsed)),t+elapsed);
    }
  }
  return source;
}
function playSeq(seq,bpm,useG){const a=ctx(),bt=60/bpm;let t=a.currentTime+.1,prev=null;
 seq.forEach(s=>{const g=useG?cur.gm[s.nm]:null;note(s.p,t,s.b*bt*.97,g,prev,s.nm);prev=s.p;t+=s.b*bt});return seq.reduce((x,s)=>x+s.b,0)*bt}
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
