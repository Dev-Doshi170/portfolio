{
const $=i=>document.getElementById(i), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), ease=t=>t*t*(3-2*t);
const D='#14104a', R='#ff4b3e', Y='#ffd02e', SK='#c58353';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
// restart a CSS animation class
const play=(e,c)=>{e.classList.remove(c);e.getBoundingClientRect();e.classList.add(c)};

/* ---------- scene colours and the boy's outfit per scene ---------- */
const S=[
 {n:'The answer sheet',sky:'#2443d8',ink:'#ffffff',far:'#1d39c2',soil:'#0f1f7a',hl:'#ff4b3e',shirt:'#fff',size:.86,off:0,wear:'tie bag'},
 {n:'10th standard',sky:'#1b2fa8',ink:'#ffffff',far:'#172993',soil:'#0d1760',hl:'#e0392f',shirt:'#fff',size:.88,off:0,wear:'tie bag'},
 {n:'The great escape',sky:'#ffa08c',ink:D,far:'#ff8d77',soil:'#d8452f',hl:'#ffffff',shirt:'#fff',size:.92,off:180,wear:'tie bag'},
 {n:'Diploma',sky:'#ffd02e',ink:D,far:'#f9c112',soil:'#e58a00',hl:'#ffffff',shirt:'#2443d8',size:.98,off:0,wear:'cap'},
 {n:'B.Tech',sky:'#17124a',ink:'#ffffff',far:'#211a63',soil:'#0b0830',hl:'#6248e0',shirt:'#ff4b3e',size:1,off:0,wear:'phones bag'},
 {n:'Epistic Technologies',sky:'#cbbcff',ink:D,far:'#bba8fd',soil:'#5a3fc4',hl:'#ffffff',shirt:'#2443d8',size:1.04,off:0,wear:'lap'},
 {n:'Qpaix Infitech',sky:'#8fe3ea',ink:D,far:'#7ed8e0',soil:'#f0c273',hl:'#ffffff',shirt:'#ff4b3e',size:1.06,off:0,wear:'shades'},
 {n:'Zignuts Technolab',sky:'#cf272d',ink:'#ffffff',far:'#bd1f26',soil:'#7c0f1a',hl:'#8a0f1b',shirt:'#fff',size:1.08,off:0,wear:'lap'}];

/* ---------- the boy: feet at 0,0, about 135 units tall ---------- */
const leg=(id,c)=>`<g transform="translate(0,-58)"><g id="${id}"><rect x="-7" y="-4" width="14" height="36" rx="7" fill="${c}"/><g transform="translate(0,28)"><g id="${id}s"><rect x="-6" y="-4" width="12" height="29" rx="5" fill="${c}"/><path d="M-7 22h11q10 1 10 8h-21z" fill="#fff"/><path d="M-7 28h21v3h-21z" fill="${R}"/></g></g></g></g>`;
const arm=(id,sh)=>`<g transform="translate(0,-92)"><g id="${id}"><rect x="-6" y="-5" width="12" height="27" rx="6" class="shirt"/>${sh?'<rect x="-6" y="-5" width="12" height="27" rx="6" fill="#14104a" opacity=".18"/>':''}<g transform="translate(0,20)"><g id="${id}s"><rect x="-4.5" y="-3" width="9" height="23" rx="4.5" fill="${sh?'#a86a3f':SK}"/></g></g></g></g>`;
const boy=p=>`${arm(p+'ab',1)}<g class="w bag"><rect x="-30" y="-100" width="22" height="42" rx="9" fill="${R}"/><rect x="-30" y="-80" width="12" height="18" rx="4" fill="#b8241f"/></g>
${leg(p+'lb','#0c0930')}${leg(p+'la','#2a2170')}
<rect x="-14" y="-102" width="29" height="50" rx="11" class="shirt"/><path d="M-14 -91a11 11 0 0 1 7-10v49a11 11 0 0 1-7-9z" fill="${D}" opacity=".16"/>
<g class="w tie"><path d="M8 -101l5 5-3 4 3 20-5 6-4-6 2-20-3-4z" fill="${R}"/></g>
<g id="${p}hd"><rect x="-4" y="-108" width="11" height="12" rx="4" fill="#a86a3f"/><circle cx="3" cy="-120" r="17" fill="${SK}"/><circle cx="-8" cy="-117" r="4" fill="#a86a3f"/>
<path d="M-14 -115Q-19 -141 4 -140Q22 -140 20 -125Q10 -131 0 -127Q-6 -125 -6 -118Z" fill="#1b0f1f"/>
<circle cx="12" cy="-119" r="2.3" fill="#1b0f1f"/><path id="${p}mo" d="M7 -109q5 -4 9 0" fill="none" stroke="#1b0f1f" stroke-width="2.4" stroke-linecap="round"/>
<g class="w cap"><path d="M-24 -139L3 -150 31 -139 3 -129z" fill="${D}"/><path d="M-10 -134v9q13 7 26 0v-9L3 -129z" fill="#2a2170"/><path d="M-22 -138v18" stroke="${R}" stroke-width="3"/></g>
<g class="w phones"><path d="M-9 -118Q-13 -143 3 -142 16 -141 12 -128" fill="none" stroke="${Y}" stroke-width="5"/><rect x="-14" y="-124" width="11" height="15" rx="5" fill="${Y}"/></g>
<g class="w shades"><path d="M-8 -121h28v5q-6 6-12 0l-1-2z" fill="${D}"/></g></g>
<g class="w lap"><path d="M12 -76l27 -4 2 4-27 5z" fill="#fff"/><path d="M39 -80l8 -21-3 0-8 22z" fill="#dfe5ff"/></g>
${arm(p+'aa')}`;

/* ---------- eight scenes, ground at y=0, boy stands at x=0 ---------- */
const paperLines=(x,y,w,n,g=22)=>rep(n,i=>`<path d="M${x} ${y+i*g}h${w}" stroke="#c4d0ff" stroke-width="2"/>`);
const scribble=(x,y,w)=>`<path d="M${x} ${y}q8 -13 15 0t15 0 15 0 15 0${w>70?' 15 0 15 0':''}" fill="none" stroke="#2443d8" stroke-width="3.5" stroke-linecap="round"/>`;
const wizard=(x,h)=>`<g transform="translate(${x},0)"><path d="M-34 0L-20 -92H20L34 0z" fill="${h}"/><path d="M0 -92L20 -92 34 0H8z" fill="${D}" opacity=".2"/><circle cy="-104" r="21" fill="#e0a878"/><path d="M-20 -103Q0 -88 20 -103L13 -40 0 -14 -13 -40z" fill="#fff"/><path d="M0 -92L20 -103 13 -40 0 -14z" fill="#dcd6f7"/><path d="M-32 -115H32L4 -180z" fill="${h}"/><path d="M-32 -115h64v7h-64z" fill="${D}"/><text y="-121" text-anchor="middle" font-size="14" fill="#fff">.NET</text><g class="eye"><circle cx="-8" cy="-104" r="2.6" fill="${D}"/><circle cx="8" cy="-104" r="2.6" fill="${D}"/></g></g>`;
const fire=(x,y,r,c,d)=>`<g transform="translate(${x},${y})"><g class="boom" style="animation-delay:${d}s">${rep(12,i=>`<path d="M0 ${-r*.35}V${-r}" transform="rotate(${i*30})" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`)}</g></g>`;
const cloud=(x,y,s,c='#fff')=>`<g transform="translate(${x},${y}) scale(${s})"><g class="float"><path d="M0 0a22 22 0 0 1 20-31 32 32 0 0 1 58-6 25 25 0 0 1 32 37z" fill="${c}"/></g></g>`;
const nut=`<path d="M-13 -7Q0 -13 13 -7 14 9 0 20 -14 9 -13 -7z" fill="#d98a43"/><path d="M4 -10Q13 -10 13 -7 14 9 0 20 8 8 4 -10z" fill="#b0642a"/><path d="M-17 -6Q-16 -20 0 -20T17 -6Q0 -12 -17 -6z" fill="#5c2c14"/><path d="M0 -19q0 -7 5 -8" stroke="#5c2c14" stroke-width="4" fill="none"/>`;
const scenes=[
/* 0 the giant answer sheet */`
${cloud(-60,-300,.7,'#3d5bea')}${cloud(330,-350,.8,'#3d5bea')}
<path d="M95 0L330 0 402 26 140 26z" fill="#0a1557"/>
<g class="sway" style="animation-duration:5s"><path d="M92 0L108 -352 350 -338 338 0z" fill="#fff"/><path d="M338 0l12 -338-30 -2-10 340z" fill="#e2e8ff"/><path d="M134 -350L120 0" stroke="#ff9d97" stroke-width="3"/>
<g transform="rotate(2.6 220 -170)">${paperLines(146,-300,170,13)}${scribble(150,-266,80)}${scribble(150,-222,60)}${scribble(150,-112,80)}${scribble(150,-68,60)}${scribble(150,-24,80)}
<g id="crosses" stroke="${R}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M270 -118l18 18m0 -18l-18 18M270 -72l18 18m0 -18l-18 18"/></g></g>
<g id="score" class="tap" transform="translate(268,-226)"><g id="scorein"><circle r="62" fill="#fff"/><path d="M-58 8C-60 -44 -20 -66 22 -56 66 -44 70 12 36 42 0 72 -52 50 -56 4" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"/><text id="m" y="8" text-anchor="middle" fill="${R}" style="font:700 43px Kalam,cursive">Fail</text><text id="ms" y="33" text-anchor="middle" fill="${R}" style="font:700 21px Kalam,cursive">almost</text></g></g></g>
<g transform="translate(372,0) rotate(13)"><path d="M-13 -40V-262h26V-40L0 0z" fill="${R}"/><path d="M4 -40V-262h9V-40L0 0z" fill="#c4231d"/><path d="M-13 -40L0 0 13 -40z" fill="#ffd9b0"/><path d="M-5 -15L0 0 5 -15z" fill="${D}"/><path d="M-13 -262h26v-22a13 13 0 0 0 -26 0z" fill="#fff"/></g>
<g class="float"><path d="M-52 -238l64 -20-38 44-4 -17z" fill="#fff"/><path d="M12 -258l-42 27 4 17z" fill="#b9c6ff"/></g>`,
/* 1 examiner */`
<g transform="translate(200,-408)"><path d="M0 -300V52" stroke="${D}" stroke-width="6"/><g class="fan"><rect x="-120" y="44" width="240" height="11" rx="5" fill="#fff"/></g><circle cy="50" r="13" fill="${R}"/></g>
<rect x="66" y="-322" width="336" height="176" rx="6" fill="#e8a45c"/><rect x="77" y="-311" width="314" height="154" fill="${D}"/>
<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"><path d="M98 -262l9 -5 11 24 15 -46h58"/><circle cx="342" cy="-256" r="32"/><path d="M342 -256l27 -17M98 -186h62l-62 -36zM207 -288q18 -20 0 -34M212 -205q26 -84 52 0"/><path d="M200 -200h80"/></g>
<text x="148" y="-250" font-size="29" fill="#fff">x²+y²</text>
<path d="M70 0h345l30 18H104z" fill="#070d3d"/>
<g id="exam" class="tap"><path d="M192 -66Q192 -148 250 -150T308 -66z" fill="#e8e0d2"/><path d="M262 -149Q308 -142 308 -66H278z" fill="#c4b9a6"/><path d="M242 -148h16l-3 60-5 10-5 -10z" fill="${R}"/>
<circle cx="250" cy="-182" r="37" fill="#d99b6c"/><path d="M212 -186q-7 -28 14 -34-3 18-7 36zM288 -186q7 -28 -14 -34 3 18 7 36z" fill="#fff"/><g fill="#fff" stroke="${D}" stroke-width="4"><circle cx="235" cy="-184" r="14"/><circle cx="266" cy="-184" r="14"/></g><g class="eye"><circle cx="235" cy="-183" r="5" fill="${D}"/><circle cx="266" cy="-183" r="5" fill="${D}"/></g><path d="M222 -203l20 5M280 -203l-20 5" stroke="${D}" stroke-width="5" stroke-linecap="round"/><path d="M232 -163q18 -12 36 0-18 7-36 0" fill="#fff"/><path d="M243 -153q7 -5 14 0" stroke="${D}" stroke-width="3" fill="none"/>
<g class="puff"><circle cx="206" cy="-156" r="12" fill="#fff"/><circle cx="192" cy="-160" r="9" fill="#fff"/><circle cx="196" cy="-148" r="8" fill="#fff"/></g></g>
<path d="M100 -70h306v16H100z" fill="#e8a45c"/><path d="M114 -54h280V0H114z" fill="#b9702f"/><path d="M330 -54h64V0h-64z" fill="#97551d"/>
${rep(7,i=>`<rect x="${328+(i%3)*3}" y="${-79-i*9}" width="60" height="8" fill="${i%2?'#dfe5ff':'#fff'}"/>`)}
<path d="M146 -70l10 -16h62l-8 16z" fill="#fff"/><path id="tick" d="M168 -80l8 6 18 -20" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>`,
/* 2 escape */`
${cloud(20,-318,.9)}${cloud(300,-352,.6)}<circle cx="96" cy="-250" r="54" fill="#fff" opacity=".45"/>
<g id="beast" class="tap"><g class="bob"><path d="M8 -26l-12 26h16l8 -24M84 -26l10 26h16l-10 -26" fill="${D}"/>
<path d="M-34 -196L108 -206 118 -22 -20 -16z" fill="#fff"/><path d="M82 -204l26 -2 10 184-24 1z" fill="#ffd6cd"/><path d="M-30 -168l138 -8M-29 -146l138 -8" stroke="#c4d0ff" stroke-width="3"/><text x="38" y="-176" text-anchor="middle" font-size="22" fill="${D}" transform="rotate(-4 38 -176)">12th board</text>
<path d="M2 -152l36 15M96 -158l-34 19" stroke="${D}" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="-126" r="13" fill="${R}"/><circle cx="76" cy="-129" r="13" fill="${R}"/><g class="eye"><circle cx="26" cy="-126" r="5" fill="#fff"/><circle cx="78" cy="-129" r="5" fill="#fff"/></g>
<path d="M-8 -98L104 -104 104 -48Q50 -26 -4 -44z" fill="${D}"/><path d="M-8 -98l12 20 12 -21 13 20 12 -21 13 20 12 -21 13 20 12 -22 13 20 10 -21zM-4 -44l11 -18 12 20 13 -21 12 21 13 -21 13 19 12 -21 12 17 10 -20 0 20Q50 -26 -4 -44z" fill="#fff"/></g></g>
<path d="M294 0L238 72H470L424 0z" fill="#fff" opacity=".55"/>
<rect x="282" y="-226" width="152" height="226" fill="${D}"/><rect x="296" y="-212" width="124" height="212" fill="#fff6c9"/><path d="M296 -212l-46 18V14l46 -14z" fill="${R}"/><path d="M296 -212l-13 5V4l13 -4z" fill="#b8241f"/><circle cx="262" cy="-94" r="5" fill="${Y}"/>
<path d="M320 0V-92q38 -46 76 0V0z" fill="${Y}"/>
<g class="float" style="animation-duration:1.4s"><rect x="272" y="-296" width="172" height="52" rx="8" fill="#0d7a4b"/><text x="340" y="-261" text-anchor="middle" font-size="29" fill="#fff">Diploma</text><path d="M402 -270h18m-8 -9l9 9-9 9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
/* 3 distinction */`
<clipPath id="up"><path d="M-1200 -1400H1800V0H-1200z"/></clipPath><g clip-path="url(#up)"><g transform="translate(225,-175)"><g class="spin">${rep(12,i=>`<path d="M0 0L-34 -520H34z" transform="rotate(${i*30})" fill="#ffdd62"/>`)}</g></g></g>
<path d="M76 0h330l26 20H100z" fill="#b86c00"/><path d="M92 -56h290V0H92z" fill="#2443d8"/><path d="M322 -56h60V0h-60z" fill="#1a33ad"/><path d="M80 -70h314v16H80z" fill="#fff"/><path d="M170 -92h120l16 22H154z" fill="${D}"/>
<rect x="100" y="-298" width="262" height="208" rx="20" fill="#f3eee2"/><path d="M322 -298h20a20 20 0 0 1 20 20v168a20 20 0 0 1-20 20h-20z" fill="#d6cdb8"/><rect x="118" y="-280" width="206" height="160" rx="12" fill="${D}"/>
<g class="crt"><rect x="118" y="-280" width="206" height="28" rx="10" fill="#2443d8"/><circle cx="136" cy="-266" r="5" fill="${R}"/><circle cx="152" cy="-266" r="5" fill="${Y}"/><text x="138" y="-212" font-size="35" fill="${Y}">&lt;b&gt;</text><g stroke="#fff" stroke-linecap="round"><g class="thin" stroke-width="4"><path d="M202 -224h96M138 -190h160M138 -166h130M138 -142h148"/></g><g class="thick" stroke-width="15"><path d="M212 -224h84M144 -190h150M144 -166h120M144 -142h138"/></g></g></g>
<g class="sway" style="transform-origin:50% 0"><path d="M330 -150l-16 82 24 -14 10 26 16 -80zM366 -150l18 80-23 -12-11 26-10 -80z" fill="#b8241f"/>${rep(12,i=>`<circle cx="${348+42*Math.cos(i*.5236)}" cy="${-160+42*Math.sin(i*.5236)}" r="13" fill="${R}"/>`)}<circle cx="348" cy="-160" r="41" fill="${R}"/><circle cx="348" cy="-160" r="35" fill="#fff"/><path d="M332 -161l12 12 22 -25" stroke="${R}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="float"><path d="M44 -300l14 6-6 14zM430 -280l14 -8 2 16z" fill="${R}"/><path d="M20 -220l16 -4-6 16zM396 -340h14v8h-14z" fill="#2443d8"/><circle cx="80" cy="-345" r="7" fill="#fff"/><circle cx="432" cy="-190" r="7" fill="#fff"/></g>`,
/* 4 night shift */`
${rep(22,i=>`<circle class="tw" style="animation-delay:${-i*.37}s" cx="${-80+(i*131)%540}" cy="${-190-(i*67)%210}" r="${1.6+i%3}" fill="#fff"/>`)}
<g class="float" style="animation-duration:4s"><circle cx="100" cy="-296" r="52" fill="#fff3b8"/><path d="M118 -345a52 52 0 0 1 0 98 74 74 0 0 0 0 -98z" fill="#e8d27e"/><path d="M72 -302q9 7 18 0M106 -302q9 7 18 0" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M88 -276q11 -9 22 0" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 -322Q70 -368 128 -372L166 -330 146 -322z" fill="${R}"/><circle cx="168" cy="-328" r="10" fill="#fff"/><text x="166" y="-268" font-size="22" fill="#fff">z</text><text x="184" y="-288" font-size="30" fill="#fff">z</text></g>
<path d="M226 0V-224L326 -266 426 -224V0z" fill="#4a3aa8"/><path d="M326 -266L426 -224V0h-66V-252z" fill="#392b8c"/><path d="M214 -220L326 -272 438 -220v9H214z" fill="#7a67e0"/>
<text x="326" y="-222" text-anchor="middle" font-size="22" fill="#fff">SAL Institute</text>
${rep(12,i=>`<rect class="win tap" x="${243+(i%4)*43}" y="${-206+(i/4|0)*46}" width="30" height="33" rx="2" fill="${[0,3,5,6,9].includes(i)?Y:'#1d1658'}"/>`)}
<rect x="306" y="-56" width="42" height="56" fill="#0b0830"/>
<path d="M50 -62h148v10H50z" fill="#fff"/><path d="M60 -52h8V0h-8zM180 -52h8V0h-8z" fill="#b8aef0"/><path d="M116 -62l9 -40h58l-9 40z" fill="#b8aef0"/><path d="M122 -66l8 -32h47l-8 32z" fill="#8fe3ea"/><path d="M96 -66h78v4H96z" fill="#fff"/>
<g id="cups"></g>`,
/* 5 .NET legends */`
${fire(70,-318,58,'#fff',0)}${fire(210,-348,46,R,-.9)}${fire(380,-326,64,'#2443d8',-1.7)}
<path d="M44 0h400l24 18H70z" fill="#3f2a96"/>
<path d="M58 -246h370V0H58z" fill="#fff"/><path d="M396 -246h32V0h-32z" fill="#dcd2ff"/><path d="M46 -262h394v20H46z" fill="${D}"/><path d="M70 -232h314v150H70z" fill="#ffe9a8"/>
<rect x="84" y="-220" width="84" height="56" fill="#fff"/><path d="M84 -220h84v16H84z" fill="${R}"/><text x="126" y="-207" text-anchor="middle" font-size="12" fill="#fff">January</text><text x="126" y="-172" text-anchor="middle" font-size="33" fill="${D}">1</text>
<path d="M70 -82h314V0H70z" fill="#e0b95a"/>
${wizard(228,'#5a3fc4')}${wizard(330,'#2443d8')}
<path d="M94 -58h86v10H94z" fill="${D}"/><path d="M102 -48h7V0h-7zM165 -48h7V0h-7z" fill="${D}"/><rect x="106" y="-114" width="60" height="50" rx="6" fill="#f3eee2"/><rect x="113" y="-107" width="46" height="34" rx="3" fill="${D}"/><text id="crtlog" x="119" y="-84" font-size="19" fill="#8dffb0">&gt;_</text><path d="M126 -64h20v6h-20z" fill="#c9c0aa"/>`,
/* 6 island */`
<circle cx="150" cy="-292" r="46" fill="#fff"/>${cloud(290,-330,.75)}
<path d="M-560 -74H1000V2H-560z" fill="#1a93b5"/><g stroke="#7fd9e6" stroke-width="5" stroke-linecap="round" fill="none"><path class="float" style="animation-duration:1.8s" d="M-60 -44q12 -9 24 0t24 0M60 -56q12 -9 24 0t24 0M200 -40q12 -9 24 0t24 0M430 -48q12 -9 24 0t24 0"/></g>
<path d="M-300 4Q-60 -26 150 -16T620 4z" fill="#f0c273"/>
<g class="sway"><path d="M76 0Q96 -92 78 -196l15 -2Q116 -90 98 0z" fill="#8a4f24"/><path d="M86 -198Q30 -236 -16 -196 36 -214 86 -198zM86 -198Q60 -258 6 -256 58 -238 86 -198zM86 -198Q104 -258 160 -256 110 -236 86 -198zM86 -198Q140 -234 184 -190 134 -212 86 -198zM86 -198Q130 -190 148 -142 118 -178 86 -198zM86 -198Q44 -186 30 -142 54 -180 86 -198z" fill="#0f7a55"/><circle cx="80" cy="-190" r="9" fill="#5c2c14"/><circle cx="96" cy="-187" r="9" fill="#5c2c14"/></g>
<path d="M176 -2l100 0 40 16-110 0z" fill="#d6a552"/><g transform="rotate(-6 226 0)"><rect x="180" y="-184" width="96" height="190" rx="14" fill="${D}"/><rect x="188" y="-172" width="80" height="172" rx="5" fill="#fff"/>
${[-128,-60].map((y,i)=>`<g transform="translate(212,${y})"><circle r="17" fill="${SK}"/><path d="M-17 1Q-20 -21 2 -20 19 -19 17 -5 6 -11 -4 -8 -10 -6 -10 0z" fill="#1b0f1f"/><path d="M-9 -1h24v4q-5 5-10 0l-1 -2z" fill="${D}"/>${i?`<path d="M30 -8l16 16m0 -16l-16 16" stroke="${R}" stroke-width="6" stroke-linecap="round"/>`:'<path d="M29 0l7 8 13 -16" stroke="#0f7a55" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}</g>`).join('')}<path d="M196 -94h64" stroke="#cdd7ff" stroke-width="3"/></g>
<g transform="translate(362,-262)"><g id="beam" class="beam"><path d="M0 -5L620 -92V92L0 5z" fill="#fff8c4" opacity=".75"/></g></g>
<path d="M336 -4L344 -236h36L390 -4z" fill="#fff"/><path d="M342 -180h40l2 44h-44zM338 -92h50l2 44h-54z" fill="${R}"/><path d="M366 -236h14L390 -4h-20z" fill="${D}" opacity=".16"/><path d="M334 -246h56v11h-56z" fill="${D}"/><rect x="346" y="-280" width="32" height="34" fill="${Y}"/><path d="M338 -280h48L362 -306z" fill="${R}"/>`,
/* 7 acorn office */`
<path d="M70 0h370l26 20H104z" fill="#560710"/>
<path d="M104 -196H404Q414 -60 352 -14 L340 0H168L156 -14Q94 -60 104 -196z" fill="#d98a43"/><path d="M324 -196h80Q414 -60 352 -14L340 0h-40Q346 -84 324 -196z" fill="#b0642a"/>
<g id="acorn" class="tap"><path d="M78 -186Q84 -330 254 -334T430 -186Q254 -218 78 -186z" fill="#6b3418"/><path d="M300 -331Q428 -316 430 -186 392 -194 352 -198 360 -280 300 -331z" fill="#4d210c"/><path d="M244 -332q0 -34 26 -42l10 12q-14 8-14 30z" fill="#4d210c"/><g stroke="#8a4a26" stroke-width="4" fill="none" stroke-linecap="round">${rep(5,i=>`<path d="M${120+i*54} ${-222-(i%2)*10}q14 15 28 0M${146+i*44} ${-268-(i%2)*8}q12 13 24 0"/>`)}</g></g>
<rect x="146" y="-178" width="216" height="46" rx="8" fill="#fff"/><text x="254" y="-145" text-anchor="middle" font-size="35" fill="#cf272d">Zignuts</text>
<path d="M220 0V-66q34 -38 68 0V0z" fill="#4d210c"/><path d="M228 0V-62q26 -28 52 0V0z" fill="${Y}"/>
<g fill="#fff3b8" stroke="#4d210c" stroke-width="6"><circle cx="170" cy="-88" r="24"/><circle cx="336" cy="-88" r="24"/></g><path d="M170 -112v48M146 -88h48M336 -112v48M312 -88h48" stroke="#4d210c" stroke-width="4"/>
<g transform="translate(96,0)"><g class="sway"><path d="M-6 0Q-54 -10 -44 -58 -34 -88 -12 -72 -30 -60 -18 -40 -10 -24 6 -14z" fill="#ff9d5c"/></g><ellipse cx="10" cy="-26" rx="20" ry="27" fill="#ff8a3d"/><ellipse cx="17" cy="-22" rx="11" ry="18" fill="#ffe2c2"/><circle cx="18" cy="-60" r="17" fill="#ff8a3d"/><path d="M4 -70l2 -18 12 13z" fill="#ff8a3d"/><circle cx="24" cy="-62" r="3" fill="${D}"/><circle cx="35" cy="-57" r="3" fill="${D}"/><g transform="translate(36,-32) scale(.75)">${nut}</g></g>
<g id="rain"></g>`];

/* ---------- build the stage ---------- */
const back=$('back'),props=$('props'),stage=$('stage'),story=$('story');
let sky='M0 80V-40';
{const h=[70,104,58,130,84,46,118,74,96,54,140,66,88,120,50,78];for(let i=0;i<96;i++){const v=h[i%16];sky+=i%16<9?`V${-v}h${i%3?34:52}`:`q24 ${-v*.7} 50 0`}}
back.innerHTML=`<path id="far" d="${sky}V80z" style="fill:var(--far)"/><rect id="gr" x="-50" y="0" width="9000" height="400" style="fill:var(--soil)"/>`;
props.innerHTML=scenes.map((s,i)=>`<g id="s${i}">${s}</g>`).join('')+`<g id="boy" class="tap"><ellipse id="shade" cx="2" cy="3" rx="30" ry="6" fill="${D}" opacity=".3"/><g id="body">${boy('b')}</g></g>`;
$('wave').innerHTML=boy('w');
$('stops').innerHTML=S.map((s,i)=>`<button type="button" aria-label="${s.n}" title="${s.n}" data-i="${i}"></button>`).join('');
const secs=[...document.querySelectorAll('#text section')];
$('stops').onclick=e=>{const b=e.target.closest('button');if(b)secs.find(s=>s.dataset.s===b.dataset.i).scrollIntoView()};
const dress=(root,s)=>{root.querySelectorAll('.w').forEach(w=>w.style.display=s.wear.split(' ').some(n=>w.classList.contains(n))?'':'none');root.querySelectorAll('.shirt').forEach(x=>x.style.fill=s.shirt)};
const rot=(id,a)=>$(id).setAttribute('transform',`rotate(${a.toFixed(1)})`);
dress($('wave'),{wear:'cap',shirt:'#ff4b3e'});rot('waa',12);rot('waas',-20);rot('wabs',-42);$('wmo').setAttribute('d','M6 -112q6 7 11 0');

let W,H,k,cx,b=[],vh;
const measure=()=>{
  W=stage.clientWidth;H=stage.clientHeight;vh=innerHeight;
  const wide=W>=900,vis=wide?W*.54:W;cx=wide?W*.73:W/2;k=Math.min(wide?H/480:(H-56)/428,vis/560);
  for(const s of[back,props])s.setAttribute('viewBox',`0 ${-(H/k-72)} ${W/k} ${H/k}`);
  document.documentElement.style.setProperty('--g',72*k+'px');
  const y=story.getBoundingClientRect().top;
  b=secs.slice(1).map((s,i)=>[s.getBoundingClientRect().top-y,s.dataset.s-secs[i].dataset.s]);
  wide?b.region=[0,vh]:b.region=[H,vh];
};
let cur=-1,p=0,first=true,jump=0,vj=0,amp=0,dir=1,walk=0;
const scene=i=>{
  if(i===cur)return;cur=i;const s=S[i];
  for(const c of['sky','ink','far','soil','hl'])story.style.setProperty('--'+c,s[c]);
  story.classList.toggle('sand',i===6);dress($('boy'),s);
  $('bmo').setAttribute('d',(i===0&&!passed)||i===1||i===2?'M7 -109q5 -4 9 0':'M6 -112q6 7 11 0');
  [...$('stops').children].forEach((b,j)=>j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
};
let passed=false;
const hop=(v=7.5)=>{if(jump<=0&&!calm){vj=v;jump=.01}};
const nuts=[];
const rain=()=>{for(let i=0;i<16&&nuts.length<64;i++){const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=nut;$('rain').append(e);nuts.push({e,x:60+Math.random()*380,y:-420-Math.random()*220,v:0,h:(Math.random()-.5)*2.4,r:Math.random()*360,f:-12-Math.random()*8})}};
const at=(arr,key)=>{const i=clamp(Math.floor(p),0,6),t=p-i;return arr[i][key]+(arr[i+1][key]-arr[i][key])*t};
let last=0;
const frame=now=>{
  requestAnimationFrame(frame);
  const dt=Math.min(3,(now-last)/16.7||1);last=now;
  const top=story.getBoundingClientRect();if(top.bottom<-50)return;
  const [r0,r1]=b.region,f=(r0+r1)/2-top.top,span=(r1-r0)*.7;
  let goal=0;for(const [y,d] of b)goal+=d*ease(clamp((f-y)/span+.5));
  if(calm)goal=Math.round(goal);
  const old=p;p=first||calm?goal:p+(goal-p)*(1-Math.pow(.86,dt));first=false;if(Math.abs(goal-p)<.0004)p=goal;
  const d=p-old;if(Math.abs(d)>.0008)dir=d>0?1:-1;else if(amp<.03)dir=1;
  amp+=(clamp(Math.abs(d)/dt*160)-amp)*.2;walk+=Math.min(Math.abs(d)*1000/24,.45*dt);
  scene(Math.round(p));
  const x0=cx/k-190;
  scenes.forEach((_,i)=>{const e=$('s'+i),q=(i-p)*1000,on=q<W/k&&q>-1100;e.style.display=on?'':'none';if(on){e.setAttribute('transform',`translate(${(x0+q).toFixed(1)},0)`);e.setAttribute('opacity',(1-clamp((Math.abs(q)-560)/300)).toFixed(2))}});
  $('far').setAttribute('transform',`translate(${(-p*260).toFixed(1)},0)`);
  if(jump>0){jump+=vj*dt;vj-=.42*dt;if(jump<0)jump=0}
  const sz=at(S,'size'),breathe=calm?0:Math.sin(now/480);
  $('boy').setAttribute('transform',`translate(${(x0+at(S,'off')).toFixed(1)},12) scale(${sz})`);
  $('body').setAttribute('transform',`translate(0,${(-jump-Math.abs(Math.sin(walk))*5*amp).toFixed(1)}) scale(${dir},1)`);
  $('shade').setAttribute('rx',Math.max(10,30-jump*.2));
  const s=Math.sin(walk),c=Math.cos(walk),air=jump>1?1:0;
  rot('bla',-s*34*amp-air*38);rot('blas',clamp(c)*46*amp+air*60);rot('blb',s*34*amp+air*22);rot('blbs',clamp(-c)*46*amp+air*40);
  const holds=S[cur].wear.includes('lap');
  rot('baa',holds?-28:s*34*amp+breathe*2-air*130);rot('baas',holds?-52:-14-16*amp);rot('bab',holds?-24:-s*34*amp-breathe*2-air*110);rot('babs',holds?-50:-14-16*amp);
  rot('bhd',breathe*1.2);
  for(const n of nuts){n.v+=.45*dt;n.y+=n.v*dt;n.x+=n.h*dt;n.r+=n.h*3*dt;if(n.y>n.f){n.y=n.f;n.v*=-.46;n.h*=.8;if(Math.abs(n.v)<1)n.v=0;if(Math.abs(n.h)<.05)n.h=0}n.e.setAttribute('transform',`translate(${n.x.toFixed(1)},${n.y.toFixed(1)}) rotate(${n.r.toFixed(0)})`)}
};
const ro=new ResizeObserver(measure);ro.observe(stage);ro.observe($('text'));measure();requestAnimationFrame(frame);
addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=e.clientX-r.left-cx,y=e.clientY-r.top-r.height*.5,l=Math.hypot(x,y)||1;stage.style.setProperty('--ex',x/l*4+'px');stage.style.setProperty('--ey',y/l*4+'px')},{passive:true});
if(!calm){let t0;const wave=t=>{requestAnimationFrame(wave);const r=$('wave').getBoundingClientRect();if(r.top<vh&&r.bottom>0)rot('wab',-94+Math.sin(t/170)*16)};requestAnimationFrame(wave)}else rot('wab',-94);

/* highlighter and remark animations play as each part arrives */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.25});
document.querySelectorAll('#text section,.row,.sheet,.bye').forEach(e=>io.observe(e));

/* ---------- chapter interactions ---------- */
const grace=()=>{passed=true;$('m').textContent='PASS';$('ms').textContent='by grace';$('gn').textContent='and a career was born.';$('grace').textContent='Grace applied';
  $('crosses').innerHTML='<path d="M268 -108l8 10 18 -24M268 -62l8 10 18 -24"/>';play($('scorein'),'stamp');$('bmo').setAttribute('d','M6 -112q6 7 11 0');hop(8.5)};
$('grace').onclick=$('score').onclick=grace;
$('boy').onclick=()=>hop();
$('sigh').onclick=$('exam').onclick=()=>{play($('exam'),'sigh');$('tick').setAttribute('opacity',1);play($('tick'),'stamp')};
$('dodge').onclick=$('beast').onclick=()=>{play($('beast'),'lunge');hop(9.5)};
$('bold').onclick=()=>{const on=document.body.classList.toggle('b');$('bold').setAttribute('aria-pressed',on);$('bold').textContent=on?'Close it: </b>':'Forget to close a <b>'};
let cups=1;const pour=()=>$('cups').innerHTML=rep(Math.min(cups,9),i=>`<g transform="translate(${60+(i%3)*19},${-62-(i/3|0)*19})"><path d="M0 -17h15v13q0 4-4 4h-7q-4 0-4 -4z" fill="${i%2?'#fff':R}"/><path d="M15 -14q6 0 5 5t-5 4" fill="none" stroke="${i%2?'#fff':R}" stroke-width="2.5"/><path d="M1 -17h13v3H1z" fill="#5c2c14"/></g>`);pour();
let ign=0;$('ignore').onclick=()=>{ign++;cups++;pour();$('ign').textContent=`Complaints ignored: ${ign}`;const off=[...document.querySelectorAll('.win')].find(w=>w.getAttribute('fill')!==Y);if(off)off.setAttribute('fill',Y);hop(4)};
document.querySelectorAll('.win').forEach(w=>w.onclick=()=>w.setAttribute('fill',w.getAttribute('fill')===Y?'#1d1658':Y));
const lines=['"here"','"here 2"','"why is this undefined"','"PLEASE WORK"','"it works. do not touch"'];let n=0;
$('cl').onclick=()=>{hop(4);if(n===lines.length){n=0;$('crtlog').textContent='>_';$('log').textContent='> // cleared before the .NET legends saw it';return}$('log').textContent+='\n> '+lines[n++];$('crtlog').textContent='>'+n};
let seen=0,turn=172;const beam=$('beam');beam.style.transition='transform 1.6s ease-in-out';
$('look').onclick=()=>{seen++;turn+=360;beam.style.transform=`rotate(${turn}deg)`;$('found').textContent='Looking…';$('look').disabled=true;
  setTimeout(()=>{$('look').disabled=false;const me=seen>1;$('found').textContent=me?'Found 1. It was me.':'Found 0.';$('look').textContent=me?'Look one more time':'Look again';if(me)hop()},calm?0:1600)};
$('nuts').onclick=$('acorn').onclick=()=>{rain();hop()};

/* ---------- project toys ---------- */
let msgs=[0,1,0];const bubble=(t,i)=>t?`<g transform="translate(30,${92+i*49})"><rect width="118" height="38" rx="10" fill="#dfe5ff"/><path d="M12 14h88M12 25h56" stroke="#2443d8" stroke-width="5" stroke-linecap="round"/><path class="stampme" d="M124 20l8 10 17 -24" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`:`<g transform="translate(92,${92+i*49})"><rect width="86" height="38" rx="10" fill="#14104a"/><path d="M12 19h58" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
const chat=()=>$('chat').innerHTML=msgs.slice(-5).map(bubble).join('');chat();
let busy=false;const send=g=>{if(busy)return;busy=true;if(msgs.at(-1))msgs.push(0);chat();const w=$('w'+g.dataset.w),L=w.getTotalLength(),t0=performance.now(),dur=calm?1:1100;
  const go=t=>{const q=clamp((t-t0)/dur),u=q<.5?q*2:2-q*2,pt=w.getPointAtLength(L*ease(u));$('dot').setAttribute('cx',pt.x);$('dot').setAttribute('cy',pt.y);g.classList.toggle('on',q>.3&&q<.75);
    if(q<1)requestAnimationFrame(go);else{busy=false;msgs.push(1);msgs=msgs.slice(-6);chat()}};requestAnimationFrame(go)};
document.querySelectorAll('.node').forEach(g=>{g.onclick=()=>send(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();send(g)}}});

$('scan').onclick=()=>{const f=$('face');f.setAttribute('class','on');$('scan').disabled=true;$('scantip').textContent='Comparing on the phone…';setTimeout(()=>{f.setAttribute('class','done');$('scan').disabled=false;$('scan').textContent='Scan again';$('scantip').textContent='Match. You are present.'},calm?0:1400)};

$('tiles').innerHTML=rep(11,i=>`<button type="button" aria-label="Clean day ${i+1}" class="${i<3?'ok':''}">${i+1}</button>`)+'<output id="days"></output>';
const tiles=[...$('tiles').querySelectorAll('button')],count=()=>{const c=tiles.filter(t=>t.classList.contains('ok')).length;$('days').innerHTML=c+'<br>of 11';$('wipe').textContent=c===11?'Make a mess again':'Clean all 11 days'};count();
tiles.forEach(t=>{t.onpointerenter=t.onclick=()=>{t.classList.add('ok');count()}});
$('tiles').addEventListener('touchmove',e=>{const t=document.elementFromPoint(e.touches[0].clientX,e.touches[0].clientY);if(tiles.includes(t)){t.classList.add('ok');count()}},{passive:true});
$('wipe').onclick=()=>{const all=tiles.every(t=>t.classList.contains('ok'));tiles.forEach((t,i)=>setTimeout(()=>{t.classList.toggle('ok',!all);count()},calm?0:i*90))};

const bays=[[0,1,2],[3],[4,5],[]],cols=['#2443d8','#ffd02e','#ff4b3e','#fff','#0f9a8a','#cbbcff'];let held=null,hk=0;
$('yard').innerHTML='<div class="rail"></div><i class="hook" id="hook"></i>'+cols.map((c,i)=>`<i class="box" id="c${i}" style="--c:${c}"></i>`).join('')+'<div class="bays">'+rep(4,i=>`<button type="button" aria-label="Bay ${i+1}" data-b="${i}"></button>`)+'</div>';
const lay=()=>{const x=i=>i*25+2+'%';bays.forEach((s,i)=>s.forEach((c,j)=>{$('c'+c).style.left=x(i);$('c'+c).style.bottom=j*52+'px'}));$('hook').style.left=x(hk);if(held!==null){$('c'+held).style.left=x(hk);$('c'+held).style.bottom='197px'}};lay();
$('yard').onclick=e=>{const t=e.target.closest('[data-b]');if(!t)return;const i=+t.dataset.b,s=bays[i];
  if(held===null){hk=i;if(s.length){held=s.pop();$('ytip').textContent='Now tap where it should go.'}else $('ytip').textContent='Nothing there. Tap a stack to lift a container.'}
  else if(s.length>2)$('ytip').textContent='That stack is full. Pick another.';
  else{hk=i;s.push(held);held=null;$('ytip').textContent='Moved. Tap a stack to lift a container.'}lay()};
}
