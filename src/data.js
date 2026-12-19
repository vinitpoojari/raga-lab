// Raga data model: swara table, 72 melakartas (generated), curated janyas.
const $=id=>document.getElementById(id);
const SW={S:0,R1:1,R2:2,R3:3,G1:2,G2:3,G3:4,M1:5,M2:6,P:7,D1:8,D2:9,D3:10,N1:9,N2:10,N3:11};
const PL=["S","R1","R2 / G1","R3 / G2","G3","M1","M2","P","D1","D2 / N1","D3 / N2","N3"];
const P=t=>t.endsWith("'")?SW[t.slice(0,-1)]+12:SW[t], B=t=>t.replace("'","");
const NM="Kanakangi,Ratnangi,Ganamurti,Vanaspati,Manavati,Tanarupi,Senavati,Hanumatodi,Dhenuka,Natakapriya,Kokilapriya,Rupavati,Gayakapriya,Vakulabharanam,Mayamalavagowla,Chakravakam,Suryakantam,Hatakambari,Jhankaradhvani,Natabhairavi,Keeravani,Kharaharapriya,Gaurimanohari,Varunapriya,Mararanjani,Charukesi,Sarasangi,Harikambhoji,Dheerasankarabharanam,Naganandini,Yagapriya,Ragavardhini,Gangeyabhushani,Vagadheeshwari,Shulini,Chalanata,Salagam,Jalarnavam,Jhalavarali,Navaneetam,Pavani,Raghupriya,Gavambodhi,Bhavapriya,Subhapantuvarali,Shadvidamargini,Suvarnangi,Divyamani,Dhavalambari,Namanarayani,Kamavardhini,Ramapriya,Gamanashrama,Vishwambari,Shamalangi,Shanmukhapriya,Simhendramadhyamam,Hemavati,Dharmavati,Neetimati,Kantamani,Rishabhapriya,Latangi,Vachaspati,Mechakalyani,Chitrambari,Sucharitra,Jyotiswarupini,Dhatuvardhini,Nasikabhushani,Kosalam,Rasikapriya".split(",");
const RG=[["R1","G1"],["R1","G2"],["R1","G3"],["R2","G2"],["R2","G3"],["R3","G3"]],DN=[["D1","N1"],["D1","N2"],["D1","N3"],["D2","N2"],["D2","N3"],["D3","N3"]];
const MF={8:"Deep, serious, pensive; the weight of a slow lament",15:"Devotional, dawn-like, grounded; the classic first scale",20:"Yearning, minor-like, soft ache",22:"Graceful pathos, rich and expansive",26:"Poignant longing with an exotic leap (R1 to G3 ... D1 to N3 colour)",28:"Majestic, open, festive-regal",29:"Bright, stable, major-like; the 'home' scale",56:"Tender pathos, melancholy brightness",65:"Radiant, grand, evening-lit (M2 lifts everything)"};
const ragas=[];
NM.forEach((n,i)=>{const c=Math.floor((i%36)/6),w=i%6,sw=["S",RG[c][0],RG[c][1],i>=36?"M2":"M1","P",DN[w][0],DN[w][1]];
 const lows=["R1","G1","D1","N1"].filter(x=>sw.includes(x)).length;
 ragas.push({name:n,mk:i+1,aro:[...sw,"S'"],ava:["S'",...sw.slice(1).reverse(),"S"],g:"",
 feel:MF[i+1]||((i>=36?"M2 brightens and lifts it. ":"M1 keeps it grounded. ")+(lows>=2?"Low swaras give a tender, pensive colour.":"Higher swaras give an open, bright colour.")+" (auto-derived from notes)"),
 tip:"Melakartas are the parent scales: all seven swaras, same up and down. Learn the shape here, then use it to anchor related ragas."});});
[["Mohanam",28,"S R2 G3 P D2 S'","S' D2 P G3 R2 S","Joyful, open, bright; festive calm with confidence","G3:k","Pentatonic: no M, no N. Hold D2 steady, give G3 a gentle oscillation. The missing notes make it spacious."],
["Hamsadhwani",29,"S R2 G3 P N3 S'","S' N3 P G3 R2 S","Auspicious, uplifting; the sound of beginnings","N3:k","Pentatonic. The leap P to N3 is the signature; keep N3 bright and G3 steady."],
["Bilahari",29,"S R2 G3 P D2 S'","S' N3 D2 P M1 G3 R2 S","Bright, lively, graceful","G3:k","Ascent skips M and N; M1 and N3 return in the descent."],
["Arabhi",29,"S R2 M1 P D2 S'","S' N3 D2 P M1 G3 R2 S","Sprightly, optimistic, bouncy","D2:k","Ascent is pentatonic (no G, N); the descent is full. Keep the rise crisp, the fall flowing."],
["Shuddha Saveri",29,"S R2 M1 P D2 S'","S' D2 P M1 R2 S","Calm, pastoral, bhakti","D2:k","Pentatonic with M in place of G and N. Slow, even phrases."],
["Kamboji",28,"S R2 G3 M1 P D2 S'","S' N2 D2 P M1 G3 R2 S","Grand, regal and tender at once","G3:k,D2:k","N2 only appears in the descent. Wide gamakas on G3 and D2."],
["Sahana",28,"S R2 G3 M1 P M1 D2 N2 S'","S' N2 D2 P M1 G3 M1 R2 G3 R2 S","Tender, intimate, slightly pensive","G3:k,M1:k","Zig-zag (vakra) phrases in both directions; the kinks are the raga."],
["Malahari",15,"S R1 M1 P D1 S'","S' D1 P M1 G3 R1 S","Austere, auspicious, devotional; the first gitam raga","R1:k,D1:k","G3 is skipped going up and visits only on the way down. Slow oscillation on R1."],
["Saveri",15,"S R1 M1 P D1 S'","S' N3 D1 P M1 G3 R1 S","Poignant, devotional, touch of melancholy","R1:k,D1:k","Wide, heavy R1 and D1. Same pentatonic-ish ascent as Malahari but N3 enters on the way down."],
["Bhoopalam",8,"S R1 G2 P D1 S'","S' D1 P G2 R1 S","Dawn-like, devotional, serene","R1:k,G2:k","Pentatonic; no M or N. Lean on R1 and G2 with slow kampita."],
["Dhanyasi",8,"S G2 M1 P N2 S'","S' N2 P M1 G2 R1 S","Deep, serious, pensive; evening","G2:k,N2:k","No R or D going up. R1 shows up only in the descent."],
["Hindolam",20,"S G2 M1 D1 N2 S'","S' N2 D1 M1 G2 S","Serene, meditative, with a yearning pull","G2:k,D1:k","No R and no P. G2 and D1 carry the mood; use slow, deep oscillation."],
["Shuddha Dhanyasi",22,"S G2 M1 P N2 S'","S' N2 P M1 G2 S","A pentatonic raga with a minor third above Sa","","Sing the open space between Sa and G2; compare the same five keys with Mohanam as the tonal centre."],
["Abhogi",22,"S R2 G2 M1 D2 S'","S' D2 M1 G2 R2 S","Relaxed, soothing, nocturnal intimacy","G2:k,R2:k","No P and no N. Keep a lilt and soft edges."],
["Madhyamavati",22,"S R2 M1 P N2 S'","S' N2 P M1 R2 S","Peaceful, auspicious; the concert-closing raga","N2:k","No G and no D. Rest on P and M for stability."]
].forEach(([n,par,a,v,f,g,t])=>ragas.push({name:n,par,aro:a.split(" "),ava:v.split(" "),feel:f,g,tip:t}));
ragas.forEach((r,i)=>{r.id=i;r.gm={};r.g.split(",").filter(Boolean).forEach(x=>{const[a,b]=x.split(":");r.gm[a]=b});
 r.ps=new Set([...r.aro,...r.ava].map(t=>P(t)%12));r.type=r.par?"Janya":"Melakarta";});
const parentOf=r=>r.par?ragas[r.par-1]:null;
const pname=(r,p)=>{const t=[...r.aro,...r.ava].find(t=>P(t)%12==p);return t?B(t):PL[p]};
const jac=(a,b)=>{let i=0;a.ps.forEach(x=>b.ps.has(x)&&i++);return i/(a.ps.size+b.ps.size-i)};
let cur=ragas[ragas.findIndex(r=>r.name=="Mohanam")],tab="learn",cmpB=null;
