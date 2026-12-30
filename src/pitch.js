// Microphone pitch detection (autocorrelation) and cents error.
// ---------- pitch detect ----------
let mic=null,an,buf;
async function startMic(){if(mic)return;const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const a=ctx();an=a.createAnalyser();an.fftSize=2048;a.createMediaStreamSource(s).connect(an);buf=new Float32Array(2048);mic=s}
function detect(input=an,bufSamples=buf){const buf=bufSamples;input.getFloatTimeDomainData(buf);let r=0;for(const v of buf)r+=v*v;if(Math.sqrt(r/2048)<.012)return null;
 const sr=ac.sampleRate,lo=Math.floor(sr/900),hi=Math.floor(sr/70),c=new Float32Array(hi+2);let mx=0;
 for(let l=lo;l<=hi;l++){let s=0,e1=0,e2=0;for(let i=0;i<1024;i++){const x=buf[i],y=buf[i+l];s+=x*y;e1+=x*x;e2+=y*y}c[l]=s/Math.sqrt(e1*e2+1e-9);if(c[l]>mx)mx=c[l]}
 if(mx<.6)return null;let bl=0;for(let l=lo+1;l<hi;l++)if(c[l]>.9*mx&&c[l]>=c[l-1]&&c[l]>=c[l+1]){bl=l;break}
 if(!bl)return null;const a0=c[bl-1],b0=c[bl],c0=c[bl+1],sh=(a0-c0)/(2*(a0-2*b0+c0)||1);return sr/(bl+sh)}
// semitones above Sa folded to 0..12 and error vs target pitch class (cents)
const errTo=(f,p)=>{const m=12*Math.log2(f/saHz());return(((m-p+6)%12+12)%12-6)*100};
