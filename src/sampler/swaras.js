// Load once, then schedule notes on the host application's audio clock.
async function loadSwaras(ctx, base='./', embedded=null) {
  const names=['Sa','Ri','Ga','Ma','Pa','Dha','Ni','Sa_high'];
  const buffers=await Promise.all(names.map(async (name,i)=>{
    let bytes;
    if(embedded) bytes=Uint8Array.from(atob(embedded[i]),c=>c.charCodeAt(0)).buffer;
    else {
      const response=await fetch(base+name+'.wav');
      if(!response.ok) throw Error('Missing '+name);
      bytes=await response.arrayBuffer();
    }
    return ctx.decodeAudioData(bytes);
  }));
  const active=new Set();
  function play(index,when=ctx.currentTime,duration=1,output=ctx.destination,rate=1){
    if(!buffers[index]||!(duration>0 && Number.isFinite(duration))) throw RangeError('Use index 0–7 and a positive duration');
    const source=ctx.createBufferSource(), gain=ctx.createGain();
    source.buffer=buffers[index];
    source.playbackRate.setValueAtTime(rate,when);
    // Sustain the vowel, never the consonant or the recording's ending fade.
    source.loop=true;
    source.loopStart=1;
    source.loopEnd=2.7;

    source.connect(gain).connect(output);
    gain.gain.setValueAtTime(1,when);
    gain.gain.setValueAtTime(1,when+duration-Math.min(.085,duration/4));
    gain.gain.linearRampToValueAtTime(0,when+duration);
    const item={source,gain};active.add(item);
    source.onended=()=>{active.delete(item);source.disconnect();gain.disconnect()};
    source.start(when);
    source.stop(when+duration);
    return source;
  }
  function stop(){
    const t=ctx.currentTime;
    for(const {source,gain} of active){
      gain.gain.cancelScheduledValues(t);
      gain.gain.setTargetAtTime(0,t,.004);
      source.stop(t+.025);
    }
    active.clear();
  }
  return {play,stop,names};
}
