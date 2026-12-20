import { frames } from './frames';
// Static illustration and accessible text for the server-rendered opening.
// Only build-time literals go into this template. Never interpolate visitor data.
import { estimate, exampleVariants, exampleAnnualValue, exampleHours, exampleMinutes, exampleRate, reviewEstimate, runtime, shaftTrial, timeHeadline, timeValue } from '../../lib/data/shaft-trial';

// Source: AI2E-Welle-01, A2, 29 Nov 2026. All crops share one lossless ink mask.
// The rectangles follow blank gutters on this sheet. Coordinates are percentages.
const a2Regions = [
  [4, 4, 61, 48],                 // longitudinal view
  [61, 4, 76, 24], [76, 4, 97, 24], [61, 24, 76, 48], [76, 24, 97, 48],
  [4, 48, 22, 71], [22, 48, 73, 71], [73, 48, 97, 71], // section views
  [4, 71, 41, 97], [41, 71, 66, 97], [66, 71, 100, 100], // notes, fits, title block
];
const sheetSrc = '/images/w01/welle-a2.webp';
const drawingLayers = a2Regions.map(([l,t,r,b]) =>
  `<span class="a2-piece" style="clip-path:inset(${t}% ${100-r}% ${100-b}% ${l}%);transform-origin:${(l+r)/2}% ${(t+b)/2}%"></span>`
).join('');

export function storyMarkup(en: boolean) {
  const annual = new Intl.NumberFormat(en ? 'en-GB' : 'de-DE').format(exampleAnnualValue);
  return `<div id="w01intro" role="region" aria-label="${en ? "From a shaft to a mechatronic flap actuator" : "Von der Welle zum mechatronischen Klappenantrieb"}">
<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
<path id="arrow" d="M4 12h16m-7-7 7 7-7 7"/>
<path id="ext" d="M5 19 19 5M6 5h13v13"/>
<path id="close" d="M5 5l14 14m0-14L5 19"/>
</defs></svg>

<div id="track"><div class="stage">
<div class="atmos"><div class="photo"></div><div class="grid"></div><div class="light"></div></div>
<div class="topspace" aria-hidden="true"></div>
<div class="main">
<div class="copy"><div class="narrative">
<h1 class="eyebrow" id="topic">${en ? "AI in product engineering" : "KI in der technischen Produktentwicklung"}</h1>
<p id="statusTag" class="eyebrow" hidden></p>
<h2 id="title">${en ? "We help you develop products <span>faster.</span>" : "Wir machen Ihre Entwicklung <span>schneller.</span>"}</h2>
<p id="summary">${en ? "Your best engineers should be developing new products. How much time do they spend revising drawings, repeating checks or rebuilding existing parts from old drawings?" : "Ihre besten Ingenieure sollen neue Produkte entwickeln. Wie viel Zeit verlieren sie mit Änderungen und wiederkehrenden Prüfungen? Wie oft müssen sie Bauteile aus alten Zeichnungen nachkonstruieren?"}</p>
</div><div id="werk" hidden><div role="group" aria-label="${en ? "Compare screw diameters" : "Schraubendurchmesser vergleichen"}" id="werkWahl">
     <button id="regelA" type="button" aria-pressed="true" aria-controls="werkWerte werkBild">Ø 3 mm</button>
     <button id="regelB" type="button" aria-pressed="false" aria-controls="werkWerte werkBild">Ø 4 mm</button>
    </div>
<div id="wgResult" aria-live="polite"></div></div><div class="buttons">
<button id="talk" type="button" class="btn" aria-haspopup="dialog">${en ? "Free consultation " : "Erstgespräch "}<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ext"/></svg></button>
<button class="act" id="watch" hidden><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/>
<path id="playicon" d="M10 8l6 4-6 4Z" fill="currentColor"/></svg><span id="playtext">${en ? "See the test" : "Test ansehen"}</span></button>
</div><div class="jump"><span id="scrollCue" aria-hidden="true">${en ? "Scroll down" : "Scrollen"} ↓</span><a id="to-costs" href="${en ? '/en' : ''}/wirtschaftlichkeit#zeitpotenzial" hidden>${en ? "Estimate time saved ↗" : "Zeitgewinn berechnen ↗"}</a><a id="film-links" href="#entwicklung-erleben" hidden>Videos ↓</a>
<a id="pilot-link" href="#prozess" hidden>${en ? "How it works and what it costs ↓" : "Ablauf und Preise ↓"}</a>
<button type="button" class="open" aria-haspopup="dialog" hidden>${en ? "A2 drawing ↗" : "A2-Zeichnung ↗"}</button>
<button type="button" id="toHousing">${en ? "Housing →" : "Gehäuse →"}</button>
<button type="button" id="toRules" hidden>${en ? "Shaft ↑" : "Zur Welle ↑"}</button>
<button type="button" id="toWerk">${en ? "Mechatronics →" : "Mechatronik →"}</button>
<button type="button" id="toolOpen" aria-haspopup="dialog" hidden>${en ? "Moulding ↗" : "Spritzguss ↗"}</button>
</div></div>
<figure class="viewport">
<div id="electronicsStudio" aria-hidden="true" hidden>
  <div class="depthStage">
    <div class="laminate"></div>
    <div class="metalTracks"></div>
    <div class="lightTracks"></div>
  </div>
</div>
<svg viewBox="0 0 1200 860" id="scene" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none">
<defs><image id="nominal" x="76" y="310" width="1048" height="240" href="/images/engineering/8c5a01dd46d33b.webp"/><g id="plate" text-anchor="middle" font-family="Arial, sans-serif" font-weight="500" fill="none"><g transform="translate(76 430) scale(4)"><g stroke="#e5edf2" stroke-width=".55" stroke-linejoin="round">
<path d="M0 23L2 25H39.5L40.62 24.7H41.2Q42 24.7 42 25.5V26.5H102.5L103.62 26.2H104.403Q105.32 26.2 105.195 27.111L105 28.5V30H130V27L129.805 25.611Q129.68 24.7 130.597 24.7H131.38L132.5 25H154V24H156V25H177L180 23.908V23.5Q180 22.5 181 22.5H260L262 20.5"></path>
<path d="M0 23L2 25H39.5L40.62 24.7H41.2Q42 24.7 42 25.5V26.5H102.5L103.62 26.2H104.403Q105.32 26.2 105.195 27.111L105 28.5V30H130V27L129.805 25.611Q129.68 24.7 130.597 24.7H131.38L132.5 25H154V24H156V25H177L180 23.908V23.5Q180 22.5 181 22.5H260L262 20.5" transform="scale(1 -1)"></path>
<path d="M0 -23V23" stroke-width=".55"></path>
<path d="M2 -25V25" stroke-width=".34"></path>
<path d="M39.5 -25V25" stroke-width=".34"></path>
<path d="M42 -26.5V26.5" stroke-width=".34"></path>
<path d="M102.5 -26.5V26.5" stroke-width=".34"></path>
<path d="M105 -30V30" stroke-width=".34"></path>
<path d="M130 -30V30" stroke-width=".34"></path>
<path d="M132.5 -25V25" stroke-width=".34"></path>
<path d="M154 -25V25" stroke-width=".34"></path>
<path d="M156 -25V25" stroke-width=".34"></path>
<path d="M177 -25V25" stroke-width=".34"></path>
<path d="M180 -23.91V23.91" stroke-width=".34"></path>
<path d="M181 -22.5V22.5" stroke-width=".34"></path>
<path d="M260 -22.5V22.5" stroke-width=".34"></path>
<path d="M262 -20.5V20.5" stroke-width=".55"></path><rect x="44.5" y="-8" width="56" height="16" rx="8"></rect><rect x="186" y="-7" width="70" height="14" rx="7"></rect></g>
</g><g stroke="#b3cfe0" stroke-width="1.3">
<path d="M47 430H1154" stroke-dasharray="32 6 4 6"></path>
<path d="M286 384V474" stroke-dasharray="21 4 2 4"></path>
<path d="M446 384V474" stroke-dasharray="21 4 2 4"></path>
<path d="M848 384V474" stroke-dasharray="21 4 2 4"></path>
<path d="M1072 384V474" stroke-dasharray="21 4 2 4"></path>
<path d="M76 531V814M244 543V601M286 479V657M446 479V601M496 557V707M596 557V761M700 538V707M796 536V657M848 478V601M1072 478V601M1124 521V814"></path>
<path d="M1128 340H1172M1128 520H1172"></path></g>
<g transform="translate(164 430)">
<path d="M0 -100V100" stroke="#e5edf2" stroke-width="1.5"></path>
<path d="M0 -100l-4 16h8ZM0 100l-4 -16h8Z" fill="#e5edf2"></path><text transform="rotate(-90)" y="-9" font-size="25" fill="#e5edf2" stroke="#071013" stroke-width="5" paint-order="stroke">Ø50 k6</text><g transform="translate(0 -100)">
<path d="M0 -46V-4" stroke="#e5edf2" stroke-width="2"></path>
<path d="M-9 0H9L0 -16Z" fill="#e5edf2"></path><rect x="-21" y="-88" width="42" height="42" fill="#071013" stroke="#e5edf2" stroke-width="2"></rect><text y="-57" font-size="29" fill="#e5edf2">A</text></g>
</g><g transform="translate(404 430)">
<path d="M0 -106V106" stroke="#e5edf2" stroke-width="1.5"></path>
<path d="M0 -106l-4 16h8ZM0 106l-4 -16h8Z" fill="#e5edf2"></path><text transform="rotate(-90)" y="-9" font-size="25" fill="#e5edf2" stroke="#071013" stroke-width="5" paint-order="stroke">Ø53 h6</text></g>
<g transform="translate(556 430)">
<path d="M0 -120V120" stroke="#e5edf2" stroke-width="1.5"></path>
<path d="M0 -120l-4 16h8ZM0 120l-4 -16h8Z" fill="#e5edf2"></path><text transform="rotate(-90)" y="-9" font-size="25" fill="#e5edf2" stroke="#071013" stroke-width="5" paint-order="stroke">Ø60</text></g>
<g transform="translate(652 430)">
<path d="M0 -100V100" stroke="#e5edf2" stroke-width="1.5"></path>
<path d="M0 -100l-4 16h8ZM0 100l-4 -16h8Z" fill="#e5edf2"></path><text transform="rotate(-90)" y="-9" font-size="25" fill="#e5edf2" stroke="#071013" stroke-width="5" paint-order="stroke">Ø50 k6</text></g>
<g transform="translate(752 430)">
<path d="M0 -100V100" stroke="#e5edf2" stroke-width="1.5"></path>
<path d="M0 -100l-4 16h8ZM0 100l-4 -16h8Z" fill="#e5edf2"></path><text transform="rotate(-90)" y="-9" font-size="25" fill="#e5edf2" stroke="#071013" stroke-width="5" paint-order="stroke">Ø50 h11</text></g>
<g transform="translate(1164 430)">
<path d="M0 -90V90" stroke="#e5edf2" stroke-width="1.5"></path>
<path d="M0 -90l-4 16h8ZM0 90l-4 -16h8Z" fill="#e5edf2"></path><text transform="rotate(-90)" y="-9" font-size="25" fill="#e5edf2" stroke="#071013" stroke-width="5" paint-order="stroke">Ø45 h6</text><g transform="translate(0 -90)">
<path d="M0 -46V-4" stroke="#e5edf2" stroke-width="2"></path>
<path d="M-9 0H9L0 -16Z" fill="#e5edf2"></path><rect x="-21" y="-88" width="42" height="42" fill="#071013" stroke="#e5edf2" stroke-width="2"></rect><text y="-57" font-size="29" fill="#e5edf2">B</text></g>
</g><g stroke="#e5edf2" stroke-width="1.7" fill="#071013">
<path fill="none" d="M410 89H357V324"></path>
<path d="M357 324l-4 -18h8Z" fill="#e5edf2"></path>
<path d="M410 116V62H681V116ZM464 62V116M565 62V116"></path>
<path d="M424 102L448 76" stroke-width="3"></path>
<path d="M448 76l-6 15 -8 -8Z" fill="#e5edf2"></path></g>
<g fill="#e5edf2" font-size="32"><text x="514" y="100">${en ? "0.01" : "0,01"}</text><text x="623" y="100">A-B</text></g>
<g stroke="#ccdfeb" stroke-width="1.5">
<path d="M62 205H214L240 331M389 204H477L492 325M601 328L620 207H787"></path>
<path d="M28 287H65L80 334M800 339L847 269H903M789 332L810 228H934M1121 344L1101 229H994"></path>
<path d="M692 322V219M700 322V219M648 237H757"></path>
<path d="M316 398V462M316 398V284H269M949 402V458M949 402V312H875"></path></g>
<path fill="#e5edf2" d="M240 331l-7 -16 7 -1ZM492 325l-6 -16 7 -1ZM601 328l-1 -17 7 1ZM80 334l-9 -16 7 -2ZM800 339l5 -16 6 4ZM789 332l0 -18 7 2ZM1121 344l-6 -16 7 -1ZM692 237l-15 -4v8ZM700 237l15 -4v8ZM316 398l-4 14h8ZM316 462l-4 -14h8ZM949 402l-4 14h8ZM949 458l-4 -14h8Z"></path><g font-size="23" fill="#e5edf2"><text x="134" y="196">E 0,8 × 0,3</text><text x="442" y="194">F 0,8 × 0,3</text><text x="708" y="197">F 0,8 × 0,3</text><text x="72" y="276">2 × 45°</text><text x="869" y="220">3 × 20°</text><text x="874" y="259">R1</text><text x="1045" y="218">2 × 45°</text><text x="739" y="229">2</text><text x="289" y="276">16 P9</text><text x="912" y="304">14 P9</text></g>
<g>
<path d="M76 592H244" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M76 592l14 -3v6ZM244 592l-14 -3v6Z" fill="#e5edf2"></path><text x="160" y="582" font-size="26" fill="#e5edf2">42</text></g>
<g>
<path d="M286 592H446" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M286 592l14 -3v6ZM446 592l-14 -3v6Z" fill="#e5edf2"></path><text x="366" y="582" font-size="26" fill="#e5edf2">40</text></g>
<g>
<path d="M848 592H1072" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M848 592l14 -3v6ZM1072 592l-14 -3v6Z" fill="#e5edf2"></path><text x="960" y="582" font-size="26" fill="#e5edf2">56</text></g>
<g>
<path d="M1072 592H1124" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M1072 592l14 -3v6ZM1124 592l-14 -3v6Z" fill="#e5edf2"></path><text x="1098" y="582" font-size="26" fill="#e5edf2">13</text></g>
<g>
<path d="M76 645H286" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M76 645l14 -3v6ZM286 645l-14 -3v6Z" fill="#e5edf2"></path><text x="181" y="635" font-size="26" fill="#e5edf2">52,5</text></g>
<g>
<path d="M796 645H1124" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M796 645l14 -3v6ZM1124 645l-14 -3v6Z" fill="#e5edf2"></path><text x="960" y="635" font-size="26" fill="#e5edf2">82</text></g>
<g>
<path d="M76 698H496" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M76 698l14 -3v6ZM496 698l-14 -3v6Z" fill="#e5edf2"></path><text x="286" y="688" font-size="26" fill="#e5edf2">105</text></g>
<g>
<path d="M700 698H1124" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M700 698l14 -3v6ZM1124 698l-14 -3v6Z" fill="#e5edf2"></path><text x="912" y="688" font-size="26" fill="#e5edf2">106</text></g>
<g>
<path d="M596 748H1124" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M596 748l14 -3v6ZM1124 748l-14 -3v6Z" fill="#e5edf2"></path><text x="860" y="738" font-size="26" fill="#e5edf2">132</text></g>
<g>
<path d="M76 800H1124" stroke="#a9c5d6" stroke-width="1.5"></path>
<path d="M76 800l14 -3v6ZM1124 800l-14 -3v6Z" fill="#e5edf2"></path><text x="600" y="790" font-size="36" fill="#e5edf2">262</text></g>
</g>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
<path d="M40 0H0V40" stroke="#60afff" opacity=".32" stroke-width="1.5"/>
<path d="M0 6V0H6" stroke="#d8e8ec" stroke-width="3" opacity=".38"/></pattern>
<radialGradient id="glass"><stop stop-color="#faf9f7" stop-opacity=".1"/><stop offset="1" stop-color="#faf9f7" stop-opacity=".01"/></radialGradient>
<radialGradient id="shadow"><stop stop-color="#071013" stop-opacity=".95"/><stop offset="1" stop-color="#071013" stop-opacity="0"/></radialGradient>
<radialGradient id="draftFalloff" cx=".5" cy=".5" r=".5">
  <stop offset=".54" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
</radialGradient>
<mask id="draftMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="590">
  <rect width="1200" height="590" fill="url(#draftFalloff)"/>
</mask>
</defs>
<g mask="url(#draftMask)">
<g id="draftBackdrop" opacity=".095" transform="translate(-65 -105) scale(1.15)">
<use href="#plate"/>
</g>
</g>
<g id="opening" transform="translate(605 468) rotate(-24) scale(1.205)">
<g stroke="#d7e4ea" stroke-width="1.6" opacity=".8">
<path d="M-407 -110V-222M407 -92V-222M-407 -201H-95M95 -201H407"/>
<path d="M-407 -201l21 -4v8ZM407 -201l-21 -4v8Z" fill="#faf9f7"/></g>
<text fill="#faf9f7" font-size="40" font-weight="500" y="-188" text-anchor="middle" letter-spacing="1">262 mm</text>
</g>
<g id="sketch" opacity="0" transform="translate(556 316) rotate(-8) scale(.77) translate(-600 -430)">
<g id="sketchBase">
<rect x="4" y="98" width="1192" height="658" rx="4" fill="url(#glass)" stroke="#d2ebf5" stroke-opacity=".28"/>
<rect x="4" y="98" width="1192" height="658" fill="url(#grid)" opacity=".73"/>
<path stroke="#faf9f7" opacity=".65" stroke-width="2" d="M4 140V98h42M1154 98h42v42M4 714v42h42M1154 756h42v-42"/>
</g>
<g id="sketchInk" stroke="#d1e4eb" fill="none" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round">
<path d="M77.0,523.0 79.0,525.1 84.7,530.5M84.4,529.6 116.2,530.2 148.2,529.2 179.8,529.8 212.5,531.1 245.0,530.1M243.9,529.5 243.0,532.0 243.9,535.6M243.7,536.9 280.1,536.1 315.4,535.0 351.6,535.2 388.0,537.1 424.4,535.3 460.9,536.7 496.5,536.9M496.6,536.6 495.7,544.1 497.0,549.3M496.6,550.5 529.2,550.1 562.6,550.9 596.0,550.7M595.7,550.8 596.9,539.9 596.1,530.9M596.5,530.0 627.4,529.6 660.4,529.3 692.9,529.5M692.9,529.6 693.0,528.5 692.0,526.0M692.3,526.2 695.6,525.4 700.0,527.0M700.3,525.1 700.7,528.5 700.9,529.3M700.5,529.0 742.3,529.5 783.4,530.8M783.1,530.0 790.8,527.3 795.4,526.5M795.8,526.1 795.0,522.5 795.3,520.4M795.1,521.0 827.0,520.5 858.9,519.5 892.7,519.2 923.3,520.4 955.7,519.0 989.1,519.2 1019.0,519.7 1052.3,520.5 1083.1,519.6 1115.0,519.9M1116.6,520.5 1120.9,516.6 1124.8,512.5M75.9,337.4 80.4,333.6 83.1,329.9M84.8,329.2 116.2,329.8 148.0,329.2 181.0,329.5 212.2,329.8 242.9,330.1M243.2,329.0 243.0,326.3 243.1,324.3M244.0,325.1 281.0,325.1 315.4,323.9 351.5,324.2 388.3,324.7 424.5,323.5 459.8,324.1 494.9,323.0M495.8,323.1 496.5,316.4 495.1,309.3M495.4,309.4 529.4,309.9 562.2,310.3 595.4,310.9M597.0,310.5 595.9,320.0 596.2,329.0M595.8,330.1 627.3,329.1 660.7,329.7 692.0,330.9M692.2,329.5 693.1,331.7 690.9,334.4M691.1,333.6 696.7,334.4 698.9,333.9M699.8,334.0 699.4,332.2 699.1,329.5M699.7,331.0 741.1,330.6 783.3,330.2M783.8,329.9 790.6,331.9 795.2,333.5M795.1,335.1 796.3,338.2 796.4,339.0M796.4,340.6 828.5,340.0 859.7,339.9 892.7,339.5 924.1,340.0 957.0,340.7 989.0,340.7 1019.6,339.4 1052.0,339.5 1083.8,340.4 1116.9,340.2M1116.7,339.1 1119.7,345.1 1123.2,347.8M75.0,334.7 76.9,374.4 76.3,410.3 75.6,448.3 76.4,487.0 75.9,524.5M83.1,327.7 85.0,362.3 83.1,395.9 84.5,429.5 84.9,464.0 84.4,498.1 85.1,533.0M244.2,320.8 243.9,356.7 244.2,394.7 243.3,430.0 244.0,465.9 244.5,503.2 244.5,538.3M497.0,307.2 496.5,342.9 496.6,378.3 495.4,412.8 495.8,447.9 497.0,482.8 494.9,517.4 496.5,553.2M596.3,308.3 594.9,343.5 596.5,377.8 596.9,413.4 595.1,448.2 596.6,481.8 596.5,517.6 595.3,553.1M691.2,327.8 691.9,361.2 692.1,395.8 691.4,431.0 691.1,463.0 692.0,499.0 692.3,533.0M700.0,328.0 699.6,361.2 700.0,394.8 699.1,430.6 699.3,464.7 700.6,498.1 700.4,533.0M784.8,326.8 783.3,361.5 783.9,395.4 782.9,430.1 785.0,463.8 784.1,498.0 783.9,533.2M795.6,331.9 796.0,364.5 796.9,396.3 796.7,429.6 796.3,463.5 796.3,495.4 796.7,527.5M1116.3,337.4 1116.1,375.3 1116.7,411.8 1115.6,447.9 1115.9,484.9 1115.5,523.4M1123.1,346.3 1123.7,379.1 1123.6,412.2 1123.9,446.1 1123.9,480.2 1124.9,515.3M285.9,462.3 282.8,461.1 276.8,460.3M277.0,461.3 273.6,459.0 270.6,457.1M270.7,458.0 266.5,455.9 263.0,453.5M264.3,452.6 261.2,450.3 258.8,446.6M259.1,447.0 257.2,443.2 254.6,438.6M255.5,438.0 254.3,433.4 255.0,429.7M253.9,430.9 253.9,426.9 254.3,420.7M254.8,421.4 257.6,418.7 258.9,413.9M258.4,413.4 261.6,410.4 262.9,407.7M262.6,407.0 267.6,403.9 269.2,401.6M269.5,402.1 273.3,400.3 277.2,398.5M278.0,398.7 281.6,399.1 285.0,397.2M286.8,397.8 318.6,397.2 350.1,398.8 381.6,398.6 414.2,397.8 447.1,397.8M445.9,398.3 449.7,399.3 454.5,399.3M454.4,400.2 459.2,401.4 461.9,402.1M462.1,401.3 464.5,405.9 467.8,408.3M469.0,408.3 470.2,410.3 474.4,412.9M472.8,413.7 474.6,417.1 477.3,420.8M477.9,422.0 476.5,426.7 477.4,430.0M478.1,429.2 477.5,433.2 476.2,439.2M477.6,438.3 475.7,443.0 472.9,446.0M472.9,445.2 470.3,448.7 467.6,452.0M468.4,452.9 466.1,456.1 462.5,457.7M462.9,457.0 457.3,460.0 454.6,460.3M454.0,460.5 450.0,461.3 445.8,462.7M446.7,462.1 413.9,461.5 382.6,463.1 349.4,462.4 318.4,462.3 285.0,462.1M847.3,457.3 844.6,457.8 841.0,457.6M841.2,457.0 836.4,456.2 834.7,455.0M834.2,453.2 830.4,451.2 828.5,449.9M827.5,450.8 827.0,447.8 823.7,443.5M823.1,444.7 822.8,440.1 821.8,437.4M820.8,437.1 821.0,433.5 820.4,429.2M820.4,429.5 821.4,425.7 820.6,422.8M820.7,422.8 823.3,418.7 824.4,416.4M824.4,415.9 825.9,412.8 828.1,409.7M827.5,410.1 830.4,407.9 834.2,405.3M833.3,406.0 838.2,403.7 841.0,403.3M841.6,403.4 844.0,401.8 848.7,401.6M846.9,402.8 879.3,401.6 911.6,401.5 944.5,401.7 975.9,401.8 1008.7,400.9 1040.2,401.2 1071.2,402.2M1071.7,401.0 1075.8,403.4 1079.6,402.9M1079.9,403.9 1081.9,403.9 1087.0,406.7M1085.3,406.2 1089.7,408.2 1092.2,410.3M1091.2,409.6 1093.1,413.5 1095.5,416.3M1096.0,415.9 1098.7,419.1 1099.0,422.5M1098.4,422.1 1099.6,427.1 1099.1,431.0M1100.4,429.0 1100.0,433.4 1099.1,436.4M1099.1,437.3 1098.3,440.8 1096.7,444.5M1095.6,443.0 1094.0,446.1 1091.0,449.4M1091.9,450.1 1089.2,453.0 1085.1,454.4M1085.1,454.6 1082.5,454.9 1078.8,457.4M1079.2,458.0 1075.3,457.2 1072.9,458.2M1071.1,458.6 1039.7,459.0 1008.3,458.7 976.9,458.0 945.0,457.0 911.6,458.7 878.9,458.4 849.1,458.5M76.7,306.2 76.1,264.9 75.9,222.2 76.6,179.3M1123.1,307.2 1124.9,265.3 1124.3,221.9 1124.8,179.1M66.5,196.6 100.1,195.8 132.4,195.2 164.1,195.1 195.7,195.4 227.5,195.8 260.8,195.6 293.4,195.1 325.5,196.1 357.5,196.8 389.3,195.9 422.3,195.7 455.6,196.1 487.0,195.9 519.1,196.9 552.1,196.3 583.2,196.2 615.4,195.7 647.5,196.4 681.7,196.3 713.2,195.5 745.2,195.9 777.5,195.5 809.4,196.5 843.2,196.6 874.8,195.1 906.5,196.7 940.1,196.1 971.6,196.4 1003.3,196.4 1035.8,196.7 1068.3,196.3 1100.8,196.1 1132.9,196.9M76.5,195.8 85.5,199.3 95.5,201.3M76.9,195.2 85.7,193.7 94.9,191.9M1124.9,195.8 1114.7,199.0 1105.4,200.7M1124.6,195.7 1113.8,193.8 1105.3,190.8M76.0,536.0 76.6,578.8 76.8,623.1M243.8,535.3 244.6,579.8 244.3,623.3M66.8,606.1 104.1,606.2 142.3,606.7 178.8,607.5 215.2,607.7 252.7,606.2M76.2,606.8 86.3,609.4 94.2,611.0M75.1,607.0 85.9,603.6 94.7,602.0M244.8,607.9 235.3,609.8 225.2,611.4M244.2,606.3 234.1,605.2 225.1,602.5M75.9,566.6 76.0,600.4 75.5,634.2 77.0,666.1 75.5,700.6M496.4,566.4 496.2,599.7 496.7,633.7 496.0,666.1 495.8,699.9M66.7,683.4 100.1,684.4 135.2,684.7 168.3,684.6 201.0,683.4 235.9,683.0 268.3,684.6 302.2,683.4 336.3,684.7 369.3,684.8 403.5,684.1 437.6,683.2 472.2,683.4 505.6,684.8M75.9,684.9 84.6,685.8 95.0,688.1M76.6,684.1 86.1,681.1 94.1,679.8M495.4,683.8 485.8,686.7 476.9,688.4M495.1,683.7 487.1,680.8 476.5,679.2M596.3,562.6 596.3,582.7 595.3,602.8M1123.1,561.2 1123.2,582.6 1124.0,602.8M587.9,586.9 619.3,585.7 652.1,586.5 682.7,586.1 714.5,585.0 747.9,586.4 780.4,586.5 811.1,586.5 844.9,586.4 876.0,585.6 907.3,586.3 941.2,585.2 973.1,586.8 1004.2,586.7 1036.0,585.6 1068.9,586.8 1101.0,585.2 1133.9,586.1M596.6,585.5 605.2,587.7 614.4,590.9M595.8,586.3 606.2,583.2 615.9,581.3M1123.7,585.4 1115.4,588.8 1104.1,591.4M1123.8,585.8 1115.0,582.9 1104.5,581.1M303.8,323.2 318.2,294.9 331.4,265.3M332.2,265.4 367.6,264.6 403.0,264.5 438.4,264.8 473.2,264.5M302.7,323.8 303.6,316.5 303.5,308.1M302.7,323.5 307.8,318.4 314.9,311.7M549.3,309.3 563.7,279.6 578.9,249.0M578.8,250.4 615.2,249.4 649.0,250.6 685.3,249.6 720.3,249.5M549.5,309.5 550.0,302.0 551.6,293.6M549.8,310.0 556.2,304.0 562.0,296.3M946.6,339.6 960.7,315.1 975.1,289.6M974.1,289.0 1011.4,290.8 1045.9,289.2 1082.2,290.0 1116.9,290.3M945.3,339.4 947.1,332.5 948.0,323.9M946.9,340.8 951.5,334.3 956.3,326.1"/>
<path opacity=".36" transform="translate(2 2)" stroke-width="1.25" d="M77.0,523.0 79.0,525.1 84.7,530.5M84.4,529.6 116.2,530.2 148.2,529.2 179.8,529.8 212.5,531.1 245.0,530.1M243.9,529.5 243.0,532.0 243.9,535.6M243.7,536.9 280.1,536.1 315.4,535.0 351.6,535.2 388.0,537.1 424.4,535.3 460.9,536.7 496.5,536.9M496.6,536.6 495.7,544.1 497.0,549.3M496.6,550.5 529.2,550.1 562.6,550.9 596.0,550.7M595.7,550.8 596.9,539.9 596.1,530.9M596.5,530.0 627.4,529.6 660.4,529.3 692.9,529.5M692.9,529.6 693.0,528.5 692.0,526.0M692.3,526.2 695.6,525.4 700.0,527.0M700.3,525.1 700.7,528.5 700.9,529.3M700.5,529.0 742.3,529.5 783.4,530.8M783.1,530.0 790.8,527.3 795.4,526.5M795.8,526.1 795.0,522.5 795.3,520.4M795.1,521.0 827.0,520.5 858.9,519.5 892.7,519.2 923.3,520.4 955.7,519.0 989.1,519.2 1019.0,519.7 1052.3,520.5 1083.1,519.6 1115.0,519.9M1116.6,520.5 1120.9,516.6 1124.8,512.5M75.9,337.4 80.4,333.6 83.1,329.9M84.8,329.2 116.2,329.8 148.0,329.2 181.0,329.5 212.2,329.8 242.9,330.1M243.2,329.0 243.0,326.3 243.1,324.3M244.0,325.1 281.0,325.1 315.4,323.9 351.5,324.2 388.3,324.7 424.5,323.5 459.8,324.1 494.9,323.0M495.8,323.1 496.5,316.4 495.1,309.3M495.4,309.4 529.4,309.9 562.2,310.3 595.4,310.9M597.0,310.5 595.9,320.0 596.2,329.0M595.8,330.1 627.3,329.1 660.7,329.7 692.0,330.9M692.2,329.5 693.1,331.7 690.9,334.4M691.1,333.6 696.7,334.4 698.9,333.9M699.8,334.0 699.4,332.2 699.1,329.5M699.7,331.0 741.1,330.6 783.3,330.2M783.8,329.9 790.6,331.9 795.2,333.5M795.1,335.1 796.3,338.2 796.4,339.0M796.4,340.6 828.5,340.0 859.7,339.9 892.7,339.5 924.1,340.0 957.0,340.7 989.0,340.7 1019.6,339.4 1052.0,339.5 1083.8,340.4 1116.9,340.2M1116.7,339.1 1119.7,345.1 1123.2,347.8M75.0,334.7 76.9,374.4 76.3,410.3 75.6,448.3 76.4,487.0 75.9,524.5M83.1,327.7 85.0,362.3 83.1,395.9 84.5,429.5 84.9,464.0 84.4,498.1 85.1,533.0M244.2,320.8 243.9,356.7 244.2,394.7 243.3,430.0 244.0,465.9 244.5,503.2 244.5,538.3M497.0,307.2 496.5,342.9 496.6,378.3 495.4,412.8 495.8,447.9 497.0,482.8 494.9,517.4 496.5,553.2M596.3,308.3 594.9,343.5 596.5,377.8 596.9,413.4 595.1,448.2 596.6,481.8 596.5,517.6 595.3,553.1M691.2,327.8 691.9,361.2 692.1,395.8 691.4,431.0 691.1,463.0 692.0,499.0 692.3,533.0M700.0,328.0 699.6,361.2 700.0,394.8 699.1,430.6 699.3,464.7 700.6,498.1 700.4,533.0M784.8,326.8 783.3,361.5 783.9,395.4 782.9,430.1 785.0,463.8 784.1,498.0 783.9,533.2M795.6,331.9 796.0,364.5 796.9,396.3 796.7,429.6 796.3,463.5 796.3,495.4 796.7,527.5M1116.3,337.4 1116.1,375.3 1116.7,411.8 1115.6,447.9 1115.9,484.9 1115.5,523.4M1123.1,346.3 1123.7,379.1 1123.6,412.2 1123.9,446.1 1123.9,480.2 1124.9,515.3M285.9,462.3 282.8,461.1 276.8,460.3M277.0,461.3 273.6,459.0 270.6,457.1M270.7,458.0 266.5,455.9 263.0,453.5M264.3,452.6 261.2,450.3 258.8,446.6M259.1,447.0 257.2,443.2 254.6,438.6M255.5,438.0 254.3,433.4 255.0,429.7M253.9,430.9 253.9,426.9 254.3,420.7M254.8,421.4 257.6,418.7 258.9,413.9M258.4,413.4 261.6,410.4 262.9,407.7M262.6,407.0 267.6,403.9 269.2,401.6M269.5,402.1 273.3,400.3 277.2,398.5M278.0,398.7 281.6,399.1 285.0,397.2M286.8,397.8 318.6,397.2 350.1,398.8 381.6,398.6 414.2,397.8 447.1,397.8M445.9,398.3 449.7,399.3 454.5,399.3M454.4,400.2 459.2,401.4 461.9,402.1M462.1,401.3 464.5,405.9 467.8,408.3M469.0,408.3 470.2,410.3 474.4,412.9M472.8,413.7 474.6,417.1 477.3,420.8M477.9,422.0 476.5,426.7 477.4,430.0M478.1,429.2 477.5,433.2 476.2,439.2M477.6,438.3 475.7,443.0 472.9,446.0M472.9,445.2 470.3,448.7 467.6,452.0M468.4,452.9 466.1,456.1 462.5,457.7M462.9,457.0 457.3,460.0 454.6,460.3M454.0,460.5 450.0,461.3 445.8,462.7M446.7,462.1 413.9,461.5 382.6,463.1 349.4,462.4 318.4,462.3 285.0,462.1M847.3,457.3 844.6,457.8 841.0,457.6M841.2,457.0 836.4,456.2 834.7,455.0M834.2,453.2 830.4,451.2 828.5,449.9M827.5,450.8 827.0,447.8 823.7,443.5M823.1,444.7 822.8,440.1 821.8,437.4M820.8,437.1 821.0,433.5 820.4,429.2M820.4,429.5 821.4,425.7 820.6,422.8M820.7,422.8 823.3,418.7 824.4,416.4M824.4,415.9 825.9,412.8 828.1,409.7M827.5,410.1 830.4,407.9 834.2,405.3M833.3,406.0 838.2,403.7 841.0,403.3M841.6,403.4 844.0,401.8 848.7,401.6M846.9,402.8 879.3,401.6 911.6,401.5 944.5,401.7 975.9,401.8 1008.7,400.9 1040.2,401.2 1071.2,402.2M1071.7,401.0 1075.8,403.4 1079.6,402.9M1079.9,403.9 1081.9,403.9 1087.0,406.7M1085.3,406.2 1089.7,408.2 1092.2,410.3M1091.2,409.6 1093.1,413.5 1095.5,416.3M1096.0,415.9 1098.7,419.1 1099.0,422.5M1098.4,422.1 1099.6,427.1 1099.1,431.0M1100.4,429.0 1100.0,433.4 1099.1,436.4M1099.1,437.3 1098.3,440.8 1096.7,444.5M1095.6,443.0 1094.0,446.1 1091.0,449.4M1091.9,450.1 1089.2,453.0 1085.1,454.4M1085.1,454.6 1082.5,454.9 1078.8,457.4M1079.2,458.0 1075.3,457.2 1072.9,458.2M1071.1,458.6 1039.7,459.0 1008.3,458.7 976.9,458.0 945.0,457.0 911.6,458.7 878.9,458.4 849.1,458.5M76.7,306.2 76.1,264.9 75.9,222.2 76.6,179.3M1123.1,307.2 1124.9,265.3 1124.3,221.9 1124.8,179.1M66.5,196.6 100.1,195.8 132.4,195.2 164.1,195.1 195.7,195.4 227.5,195.8 260.8,195.6 293.4,195.1 325.5,196.1 357.5,196.8 389.3,195.9 422.3,195.7 455.6,196.1 487.0,195.9 519.1,196.9 552.1,196.3 583.2,196.2 615.4,195.7 647.5,196.4 681.7,196.3 713.2,195.5 745.2,195.9 777.5,195.5 809.4,196.5 843.2,196.6 874.8,195.1 906.5,196.7 940.1,196.1 971.6,196.4 1003.3,196.4 1035.8,196.7 1068.3,196.3 1100.8,196.1 1132.9,196.9M76.5,195.8 85.5,199.3 95.5,201.3M76.9,195.2 85.7,193.7 94.9,191.9M1124.9,195.8 1114.7,199.0 1105.4,200.7M1124.6,195.7 1113.8,193.8 1105.3,190.8M76.0,536.0 76.6,578.8 76.8,623.1M243.8,535.3 244.6,579.8 244.3,623.3M66.8,606.1 104.1,606.2 142.3,606.7 178.8,607.5 215.2,607.7 252.7,606.2M76.2,606.8 86.3,609.4 94.2,611.0M75.1,607.0 85.9,603.6 94.7,602.0M244.8,607.9 235.3,609.8 225.2,611.4M244.2,606.3 234.1,605.2 225.1,602.5M75.9,566.6 76.0,600.4 75.5,634.2 77.0,666.1 75.5,700.6M496.4,566.4 496.2,599.7 496.7,633.7 496.0,666.1 495.8,699.9M66.7,683.4 100.1,684.4 135.2,684.7 168.3,684.6 201.0,683.4 235.9,683.0 268.3,684.6 302.2,683.4 336.3,684.7 369.3,684.8 403.5,684.1 437.6,683.2 472.2,683.4 505.6,684.8M75.9,684.9 84.6,685.8 95.0,688.1M76.6,684.1 86.1,681.1 94.1,679.8M495.4,683.8 485.8,686.7 476.9,688.4M495.1,683.7 487.1,680.8 476.5,679.2M596.3,562.6 596.3,582.7 595.3,602.8M1123.1,561.2 1123.2,582.6 1124.0,602.8M587.9,586.9 619.3,585.7 652.1,586.5 682.7,586.1 714.5,585.0 747.9,586.4 780.4,586.5 811.1,586.5 844.9,586.4 876.0,585.6 907.3,586.3 941.2,585.2 973.1,586.8 1004.2,586.7 1036.0,585.6 1068.9,586.8 1101.0,585.2 1133.9,586.1M596.6,585.5 605.2,587.7 614.4,590.9M595.8,586.3 606.2,583.2 615.9,581.3M1123.7,585.4 1115.4,588.8 1104.1,591.4M1123.8,585.8 1115.0,582.9 1104.5,581.1M303.8,323.2 318.2,294.9 331.4,265.3M332.2,265.4 367.6,264.6 403.0,264.5 438.4,264.8 473.2,264.5M302.7,323.8 303.6,316.5 303.5,308.1M302.7,323.5 307.8,318.4 314.9,311.7M549.3,309.3 563.7,279.6 578.9,249.0M578.8,250.4 615.2,249.4 649.0,250.6 685.3,249.6 720.3,249.5M549.5,309.5 550.0,302.0 551.6,293.6M549.8,310.0 556.2,304.0 562.0,296.3M946.6,339.6 960.7,315.1 975.1,289.6M974.1,289.0 1011.4,290.8 1045.9,289.2 1082.2,290.0 1116.9,290.3M945.3,339.4 947.1,332.5 948.0,323.9M946.9,340.8 951.5,334.3 956.3,326.1"/>
<path d="M25 430H1180" stroke-dasharray="30 6 3 6" stroke-width="1.3"/></g>
<g id="sketchDimensions" font-family="Bradley Hand,Segoe Print,cursive" font-size="34" font-style="italic" fill="#faf9f7"><text x="600.0" y="183" text-anchor="middle">262</text><text x="160.0" y="594" text-anchor="middle">42</text><text x="286.0" y="671" text-anchor="middle">105</text><text x="860.0" y="573" text-anchor="middle">132</text><text x="338" y="256">Ø53 h6</text><text x="585" y="241">Ø60</text><text x="981" y="281">Ø45 h6</text></g>
</g>
<g id="part" transform="translate(605 468) rotate(-24) scale(1.205)">
<ellipse id="shade" cy="160" rx="461" ry="94" fill="url(#shadow)" />
<image id="spin" fetchpriority="high" x="-552" y="-128" width="1104" height="256" href="${frames[0]}"/></g>
<g id="trialOverlay" fill="#faf9f7">
<path d="M715 513 L787 591 H1156" stroke="#faf9f7" stroke-opacity=".72" stroke-width="2" fill="none"/>
<circle cx="715" cy="513" r="13" fill="#071013" stroke="#faf9f7" stroke-width="2"/>
<circle cx="715" cy="513" r="6" fill="#f90093"/>
<text x="1156" y="672" text-anchor="end" font-weight="650" font-size="68" letter-spacing="-2">${runtime} ${en ? 'minutes' : 'Minuten'}</text>
<text x="1156" y="730" text-anchor="end" font-size="40">${en ? 'CAD model and drawing' : 'Modell und Zeichnung'}</text>
<text x="1156" y="781" text-anchor="end" font-size="38" fill="#d4dfe3">${en ? 'before review' : 'vor der Prüfung'}</text>
</g>
<g id="paper" opacity="0"><use id="projection" href="#nominal" opacity=".52"/><use id="marks" href="#plate"/><g id="range" opacity="0"><rect x="596" width="200" y="310" height="215" fill="#f90093" opacity=".1"/>
<path d="M596 545V305h200v240" stroke-width="2.5" stroke="#ff4ecd"/></g>
</g>
<g id="compare" opacity="0"><g id="row0" transform="translate(0 160)"><text x="100" y="-52" fill="#d2e0e5" font-size="30" letter-spacing="3">${en ? "TARGET" : "SOLL"}</text>
<path stroke="#c2d5dc" stroke-width="2" d="M100 0h480M100 -12v28M580 -12v28"/>
<path fill="#c2d5dc" d="M100 0l22 -5v10ZM580 0l-22 -5v10Z"/><text x="340.0" y="-15" text-anchor="middle" fill="#faf9f7" font-size="47" font-weight="600">24</text>
<path stroke="#c2d5dc" stroke-width="2" d="M620 0h480M620 -12v28M1100 -12v28"/>
<path fill="#c2d5dc" d="M620 0l22 -5v10ZM1100 0l-22 -5v10Z"/><text x="860.0" y="-15" text-anchor="middle" fill="#faf9f7" font-size="47" font-weight="600">24</text><image x="100" y="30" width="1000" height="200" href="/images/engineering/fb7e83d91a70aa.webp"/>
<path fill="none" stroke-width="3" stroke="#ff4ecd" d="M580 117V140h40V117"/>
<path stroke-width="2" stroke="#afbfc9" d="M100 18V230M1100 18V230"/></g>
<g id="row1" transform="translate(0 508)"><text x="100" y="-52" fill="#d2e0e5" font-size="30" letter-spacing="3">STEP</text>
<path stroke="#c2d5dc" stroke-width="2" d="M100 0h520M100 -12v28M620 -12v28"/>
<path fill="#c2d5dc" d="M100 0l22 -5v10ZM620 0l-22 -5v10Z"/><text x="360.0" y="-15" text-anchor="middle" fill="#faf9f7" font-size="47" font-weight="600">26</text>
<path stroke="#c2d5dc" stroke-width="2" d="M660 0h440M660 -12v28M1100 -12v28"/>
<path fill="#c2d5dc" d="M660 0l22 -5v10ZM1100 0l-22 -5v10Z"/><text x="880.0" y="-15" text-anchor="middle" fill="#faf9f7" font-size="47" font-weight="600">22</text><image x="100" y="30" width="1000" height="200" href="/images/engineering/1c4441193d1b5f.webp"/>
<path fill="none" stroke-width="3" stroke="#ff4ecd" d="M620 117V140h40V117"/>
<path stroke-width="2" stroke="#afbfc9" d="M100 18V230M1100 18V230"/></g>
<g id="offset">
<path stroke="#faf9f7" opacity=".8" stroke-width="2" stroke-dasharray="8 8" d="M580 314V758M620 314V758"/>
<path stroke="#ff4ecd" fill="none" stroke-width="3" d="M580 757h40l-13 -6m13 6l-13 6"/><text x="600" y="819" text-anchor="middle" fill="#faf9f7" font-weight="600" font-size="37">${en ? "Groove offset by 2 mm" : "Einstich um 2 mm versetzt"}</text></g>
</g>
<g id="reviewLayer" opacity="0" style="font-family:var(--font-heading),Arial,sans-serif">
 <g id="bearing">
 <g transform="translate(0 28)">
 <use href="#nominal"/>
 <rect x="244" y="324" width="252" height="212" fill="#f90093" fill-opacity=".09" stroke="#ff4ecd" stroke-width="2.6"/>
 <path d="M37 430H1163" stroke="#faf9f7" stroke-width="2.2" stroke-dasharray="30 7 4 7"/>
 <g fill="#faf9f7" stroke="#faf9f7" stroke-width="2.3">
 <path d="M160 330V235M1030 340V235" fill="none"/>
 <path d="M148 330h24l-12 -19ZM1018 340h24l-12 -19Z"/>
 <path d="M160 530v-200m-9 22 9 -22 9 22m-18 156 9 22 9 -22M1030 520V340m-9 22 9 -22 9 22m-18 136 9 22 9 -22" fill="none"/>
 <path d="M127 169h66v66h-66ZM997 169h66v66h-66Z" fill="#071013"/>
 <path d="M370 324V135h108" fill="none"/>
<path d="M370 324l-6 -23h12Z"/>
 <path d="M478 92H904V178H478ZM564 92v86M732 92v86" fill="#071013"/>
 <path d="M499 157l43 -44" stroke-width="4"/>
<path d="M542 113l-10 23 -12 -12Z"/>
 </g>
 <g fill="#faf9f7" text-anchor="middle" font-size="46" font-weight="550">
 <text x="160" y="219">A</text><text x="1030" y="219">B</text><text x="648" y="151">${en ? "0.01" : "0,01"}</text><text x="818" y="151">A-B</text>
 <text x="370" y="609">Ø53 h6</text>
 </g>
 <path d="M370 542v23" stroke="#ff4ecd" stroke-width="3"/>
 </g>
 <path d="M77 692H1124" stroke="#98abb4" stroke-opacity=".45" stroke-width="2"/>
 <g fill="#faf9f7" font-size="36"><text x="77" y="755">${en ? "Bearing seat runout" : "Rundlauf am Lagersitz"}</text><text text-anchor="end" font-weight="600" x="1124" y="755">${en ? "Measurement pending" : "Messung offen"}</text></g>
 </g>
</g>
<g id="winLayer" opacity="0" style="font-family:var(--font-heading),Arial,sans-serif" fill="#faf9f7">
 <text x="76" y="82" font-size="34" letter-spacing="3">${en ? "WORKED EXAMPLE" : "RECHENBEISPIEL"}</text>
 <text x="70" y="211" font-size="106" font-weight="600" letter-spacing="-3">${timeHeadline(en)}</text>
 <text x="76" y="279" font-size="54">${en ? "less work per shaft" : "weniger Aufwand pro Welle"}</text>
 <text x="76" y="349" font-size="38" fill="#d9e3e7">${en ? `Value of time at €${exampleRate}/h` : `Wert der Arbeitszeit bei ${exampleRate} €/h`}</text>
 <text x="1124" y="349" text-anchor="end" font-size="48" font-weight="600">${en ? `€${timeValue}` : `${timeValue} €`}</text>
 <g font-size="38">
 <text x="76" y="422">${en ? "Manual · estimate" : "Manuell · geschätzt"}</text><text x="1124" y="422" text-anchor="end">${estimate / 60} h</text>
 <path d="M76 462H1124" stroke-width="25" stroke="#93a6af"/>
 <text x="76" y="557">${en ? "With AI and review · estimate" : "Mit KI und Prüfung · geschätzt"}</text><text x="1124" y="557" text-anchor="end">${exampleMinutes} min</text>
 <path d="M76 597H1124" stroke-width="25" stroke="#faf9f7" stroke-opacity=".12"/>
 <g id="timebar" transform="translate(76 597)">
<path d="M0 0H${1048 * runtime / estimate}" stroke-width="25" stroke="#faf9f7"/>
<path d="M${1048 * runtime / estimate} 0H${1048 * exampleMinutes / estimate}" stroke-width="25" stroke="#ff4ecd"/></g>
 </g>
 <g font-size="34">
 <circle cx="87" cy="698" r="10" fill="#faf9f7"/><text x="121" y="709">${en ? "Measured" : "Gemessen"} · ${runtime} min ${en ? 'for model and drawing' : 'für Modell und Zeichnung'}</text>
 <circle cx="87" cy="763" r="10" fill="#ff4ecd"/><text x="121" y="774">${en ? "Assumed" : "Angenommen"} · ${reviewEstimate} min ${en ? 'for review and rework' : 'für Prüfung und Nacharbeit'}</text>
 </g>
</g>
<g id="geh" opacity="0">
<image id="gehImage" width="1200" height="860" preserveAspectRatio="xMidYMid meet" href="/images/engineering/0dbf3bd7a01ca2.webp"/>
</g>
<g id="werkBild" opacity="0">
  <g id="bossView"><g id="bossArt"><image data-src="/images/engineering/a39a27efe12dd4.webp" width="1200" height="860" id="modellA"/>
     <image data-src="/images/engineering/869f48b59afb92.webp" width="1200" height="860" id="modellB" opacity="0"/></g>
     <g id="domRing" transform="translate(555.58 495.71)"><ellipse rx="39" ry="33" fill="none" stroke="#f90093" stroke-width="5"/>
<path d="M-26 25L-282 255H-480" fill="none" stroke="#faf9f7" stroke-width="2.8"/></g></g>
     <g fill="#faf9f7" font-family="Space,Arial,sans-serif"><text x="60" y="808" id="wgThread" font-size="41" font-weight="550">${en ? "PT 30 · Boss Ø 6 mm" : "PT 30 · Dom Ø 6 mm"}</text></g>
    </g>
<g id="pcb" opacity="0">
<g id="boardView"><g id="pcbArt">
<image id="pcbFrame" width="1200" height="860" href="/images/engineering/674f47912c5a1b.webp"/>
<!-- Trace centres in the top frame. Only the vertical offset changes as the PCB seats. -->
<g id="pcbTrace" opacity="0">
  <g id="signalTraces" fill="none" stroke="#faf9f7" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
    <path id="driveNet" d="M653 284L646 294.5L625 301L615 320L624 323" pathLength="1" stroke-dasharray="1 1"/>
    <path id="connectorNet" d="M653 327L661 330L675.5 357.6L660 387" pathLength="1" stroke-dasharray="1 1"/>
  </g>
</g></g>
<g id="pcbMark">
<path id="pcbLead" stroke="#faf9f7" fill="none" stroke-width="3"/><circle id="pcbTarget" r="37" fill="#f90093" fill-opacity=".09" stroke="#f90093" stroke-width="5"/></g></g>
<text id="pcbLabel" x="48" y="808" font-size="39" font-weight="550" fill="#faf9f7">${en ? "A17 · Fault signal" : "A17 · Störmeldung"}</text></g>
<!-- The PCB view tracks the decoded frame. A separate close-up shows the web on each boss. -->
<defs>
  <clipPath id="loupeCut"><circle r="192"/></clipPath>
  <linearGradient id="loupeRim" x1="0" y1="0" x2=".8" y2="1">
    <stop stop-color="#faf9f7"/><stop offset=".35" stop-color="#71838b"/>
    <stop offset=".52" stop-color="#24363d"/><stop offset=".87" stop-color="#c1cbd2"/>
    <stop offset="1" stop-color="#f90093"/>
  </linearGradient>
  <linearGradient id="loupeGlass" x1="0" y1="0" x2=".45" y2=".75">
    <stop stop-color="#faf9f7" stop-opacity=".23"/><stop offset=".68" stop-color="#faf9f7" stop-opacity="0"/>
  </linearGradient>
</defs>
<g id="lens" opacity="0">
  <path id="lensLink" stroke="#faf9f7" stroke-opacity=".86" stroke-width="2.4"/>
  <g id="lensMount">
    <circle r="205" cy="8" fill="#071013" opacity=".53"/>
    <circle r="200" stroke="url(#loupeRim)" stroke-width="6" fill="#071013"/>
    <g clip-path="url(#loupeCut)">
      <g id="inspection">
        <use id="bossDetail" href="#bossArt"/>
        <g id="pcbDetail"><use href="#pcbArt"/>
          <g id="signalZoom">
            <image id="signalDetail" data-src="/images/engineering/9dc787386a9fdb.webp" x="474" y="183" width="360" height="258"/>
            <use href="#signalTraces"/>
          </g>
        </g>
      </g>
      <g id="macroView" opacity="0">
        <image id="macroA" data-src="/images/engineering/dbb6f32d9052b5.webp" x="-302" y="-216.44" width="604" height="432.88"/>
        <image id="macroB" data-src="/images/engineering/9aca5aeefc1972.webp" x="-302" y="-216.44" width="604" height="432.88" opacity="0"/>
      </g>
      <circle r="192" fill="url(#loupeGlass)"/>
    </g>
    <circle r="192" stroke="#faf9f7" stroke-opacity=".38" stroke-width="2"/>
    <path d="M-199 0h19M199 0h-19M0 -199v19M0 199v-19" stroke="#faf9f7" stroke-width="3"/>
    <circle id="lensArc" r="200" stroke="#f90093" stroke-width="6" stroke-dasharray="202 1056" stroke-linecap="round"/>
  </g>
</g>
</svg>
<div id="folio" aria-hidden="true">
  <div class="a2-bed"></div><div class="a2-silver"></div><div class="a2-pink"></div>
  <div class="a2-rig">
    <div class="a2-sheet">
      <div class="a2-surface"></div>
      <div class="a2-frame"></div>
      ${drawingLayers}
      <img class="a2-final" src="${sheetSrc}" alt="" width="3000" height="2122" decoding="async" fetchpriority="low"/>
      <div class="a2-glint"></div>
    </div>
  </div>
</div>
<figcaption class="sr">${runtime} ${en ? "minutes for model and drawing before review." : "Minuten für Modell und Zeichnung vor der Prüfung."} ${en ? "The main view expands into the original A2 sheet from the timed trial. The full A2 drawing includes all views, five sections and four detail views, with dimensions and tolerances. Compare the section lengths in the STEP model with the drawing. The plastic housing opens to show six bosses. A rib joins each boss to the wall. In this example, a design rule from a company database sets the boss and pilot hole diameters. Compare two sizes of thread-forming screws and check the clearance to the seal groove, then follow requirement A17 from the actuator controller through the output stage to spare contact A2 on connector X1." : "Aus der Hauptansicht entsteht das vollständige A2-Blatt aus dem Zeitversuch. Die vollständige A2-Zeichnung enthält alle Ansichten, fünf Schnitte und vier Detailansichten mit Maßen und Toleranzen. Vergleichen Sie die beiden Absatzlängen im STEP-Modell mit der Zeichnung. Danach öffnet sich ein Kunststoffgehäuse. Ein Steg verbindet jeden der sechs Schraubdome mit der Gehäusewand. Im Beispiel gibt eine Auslegungsregel aus der Firmendatenbank die Durchmesser von Dom und Kernloch vor. Vergleichen Sie zwei Schraubengrößen für die Direktverschraubung und prüfen Sie den Abstand zur Dichtnut. Verfolgen Sie die neue Störmeldung aus A17 vom Mikrocontroller über die Ausgangsstufe bis zum Reservekontakt A2 am Stecker X1."}</figcaption>
</figure>
</div>
<div class="wrap lower">
<div class="score"><span id="caption" data-model-minutes="${shaftTrial.model}" data-drawing-minutes="${shaftTrial.drawing}">${en ? `In-house trial · CAD in ${shaftTrial.model} minutes · Drawing in ${shaftTrial.drawing} minutes` : `Eigener Test · CAD in ${shaftTrial.model} Minuten · Zeichnung in ${shaftTrial.drawing} Minuten`}</span><div class="switch"><a id="skipStory" href="#holger-peschke">${en ? "Skip story" : "Überspringen"} ↓</a><span id="hint">${en ? "Scroll or choose a chapter" : "Scrollen oder Kapitel wählen"}</span>
<button class="round" id="previous" aria-label="${en ? "Previous step" : "Vorheriger Schritt"}" disabled><svg class="icon" viewBox="0 0 24 24" style="transform:rotate(180deg)" aria-hidden="true"><use href="#arrow"/></svg></button>
<button class="round" id="next" aria-label="${en ? "Next step" : "Nächster Schritt"}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#arrow"/></svg></button></div></div>
<nav class="flow" aria-label="${en ? "Shaft and flap actuator in fourteen chapters" : "Welle und Klappenantrieb in vierzehn Kapiteln"}">
<button type="button" aria-current="step"><b>01</b>${en ? "Shaft" : "Welle"}</button>
<button type="button"><b>02</b>${en ? "Sketch" : "Skizze"}</button>
<button type="button"><b>03</b>CAD</button>
<button type="button"><b>04</b>${en ? "Drawing" : "Zeichnung"}</button>
<button type="button"><b>05</b>${en ? "Check" : "Prüfung"}</button>
<button type="button"><b>06</b>${en ? "Release" : "Freigabe"}</button>
<button type="button"><b>07</b>${en ? "Time saved" : "Zeitgewinn"}</button>
<button type="button"><b>08</b>${en ? "Housing" : "Gehäuse"}</button>
<button type="button"><b>09</b>${en ? "Sizing" : "Auslegung"}</button>
<button type="button"><b>10</b>${en ? "Compare" : "Vergleich"}</button>
<button type="button"><b>11</b>${en ? "Requirement" : "Anforderung"}</button>
<button type="button"><b>12</b>System</button>
<button type="button"><b>13</b>Layout</button>
<button type="button"><b>14</b>${en ? "Your project" : "Ihr Projekt"}</button></nav>
<span id="annual-example" hidden>${en
  ? `For ${exampleVariants} comparable shaft designs per year, the estimated saving is ${exampleHours} hours. At €${exampleRate} per hour that is €${annual} before setup and running costs.`
  : `Bei ${exampleVariants} vergleichbaren Wellenvarianten pro Jahr könnten Sie ${exampleHours} Stunden sparen. Bei ${exampleRate} €/h entspricht das ${annual} € vor Abzug der KI-Kosten.`}</span>
<div class="sr" id="time-note" hidden>${en
  ? `Worked example. ${timeHeadline(en)} less work per shaft. We estimate ${estimate / 60} hours manually. We measured ${runtime} minutes with AI and allowed ${reviewEstimate} minutes for review. At €${exampleRate} per hour, the time is worth €${timeValue} before setup and running costs.`
  : `Rechenbeispiel. ${timeHeadline(en)} weniger Aufwand pro Welle. Ohne KI schätzen wir ${estimate / 60} Stunden. Mit KI haben wir ${runtime} Minuten gemessen und ${reviewEstimate} Minuten für die Prüfung angesetzt. Bei ${exampleRate} Euro pro Stunde ist die Zeit ${timeValue} Euro wert. Einrichtung und Betrieb kosten zusätzlich.`}</div>
<div class="sr" id="announce" role="status"></div>
</div></div></div>

<dialog id="moldDetail" aria-labelledby="moldHead"><header><span id="moldHead">${en ? "G01 · How is the connector opening moulded?" : "G01 · Wie entsteht das Steckerfenster?"}</span><form method="dialog">
<button class="round" aria-label="${en ? "Close" : "Schließen"}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#close"/></svg></button></form></header><div class="moldOptions" role="group" aria-label="${en ? "Choose a detail" : "Detailansicht auswählen"}">
<button type="button" id="toolSelect0" aria-pressed="true" aria-controls="shot0">${en ? "Opening" : "Fenster"}</button>
<button type="button" id="toolSelect1" aria-pressed="false" aria-controls="shot1">${en ? "Slide" : "Schieber"}</button>
<button type="button" id="toolSelect2" aria-pressed="false" aria-controls="shot2">${en ? "Connector" : "Steckermodul"}</button>
<button type="button" id="toolSelect3" aria-pressed="false" aria-controls="shot3">${en ? "Assembly" : "Montage"}</button></div><div aria-live="polite"><div id="shot0"><img loading="lazy" decoding="async" alt="${en ? "Housing with a side opening below the continuous sealing rim" : "Unterschale mit seitlichem Kontaktfenster unter dem durchgehenden Dichtrand"}" width="1200" height="860" src="/images/engineering/0fdf02393606a8.webp"><p>${en ? "The main draw direction is perpendicular to the cover. The opening runs across it, below the seal groove." : "Die Hauptentformung verläuft senkrecht zur Deckelfläche. Das Fenster für die Kontakte liegt quer dazu. Die Dichtnut läuft oberhalb des Fensters weiter."}</p></div><div id="shot1" hidden><img loading="lazy" decoding="async" alt="${en ? "Retracted slide core in front of the side opening" : "Zurückgezogener Schieberkern vor dem seitlichen Fenster"}" width="1200" height="860" src="/images/engineering/8f18fb27ac9027.webp"><p>${en ? "The slide core forms the opening. It retracts along the connector axis before ejection. The image shows the retracted core." : "Ein seitlicher Kern formt das Fenster. Zum Entformen zieht der Schieber den Kern entlang der Steckerachse nach außen. Die Ansicht zeigt den zurückgezogenen Kern."}</p></div><div id="shot2" hidden><img loading="lazy" decoding="async" alt="${en ? "Separate connector module with pins in front of the housing" : "Separates Steckermodul mit Kontakten vor der Unterschale"}" width="1200" height="860" src="/images/engineering/d6141855e33fb8.webp"><p>${en ? "The connector is a separate part. The pins pass through the side opening during assembly." : "Das Steckermodul ist ein eigenes Bauteil. Nach dem Entformen führt die Montage die Kontakte seitlich durch das Fenster."}</p></div><div id="shot3" hidden><img loading="lazy" decoding="async" alt="${en ? "Connector module fitted to the side wall" : "Auf der Seitenwand montiertes Steckermodul"}" width="1200" height="860" src="/images/engineering/5e918bb6012fd5.webp"><p>${en ? "The flange sits against the outer wall. The lid seal does not seal this joint. The module needs its own seal and fixing." : "Der Flansch liegt außen an der Gehäusewand. Die umlaufende Deckeldichtung dichtet diese Verbindung nicht ab. Das Modul braucht eine eigene Abdichtung und Befestigung."}</p></div></div><p class="moldNote">${en ? "Injection moulding concept with a side action. Before tool release, the team still needs to check the parting line at the mounting lugs, draft angles, wall thickness and sealing." : "Spritzgusskonzept mit Seitenschieber. Die Darstellung zeigt das Steckerfenster. Für die Werkzeugfreigabe sind unter anderem die Trennung an den Befestigungsaugen, Entformungsschrägen, Wandstärken und die Abdichtung zu prüfen."}</p></dialog><dialog id="wgMath" aria-labelledby="wgMathHead"><header><span id="wgMathHead">${en ? "Seal groove clearance" : "Abstand zur Dichtnut"}</span><form method="dialog">
<button class="round" aria-label="${en ? "Close" : "Schließen"}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#close"/></svg></button></form></header><dl id="werkWerte">
     <div><dt>${en ? "Material and colour" : "Werkstoff und Farbe"}</dt><dd id="wgMat">${en ? "PA66 · Anthracite" : "PA66 · Anthrazit"}</dd></div>
     <div><dt>${en ? "Cover screws" : "Deckelschrauben"}</dt><dd id="wgBolt">6 × DELTA PT® 30 · Ø 3 mm</dd></div>
     <div><dt>${en ? "Boss outside diameter" : "Außendurchmesser des Doms"}</dt><dd id="wgDia">${en ? "6.00 mm" : "6,00 mm"}</dd></div>
     <div><dt>${en ? "Pilot Ø below relief" : "Kernloch-Ø unter der Senkung"}</dt><dd id="wgPilot">${en ? "2.40 mm" : "2,40 mm"}</dd></div>
     <div><dt>${en ? "Minimum gap (example)" : "Mindestabstand im Beispiel"}</dt><dd id="wgMin">${en ? "5.00 mm" : "5,00 mm"}</dd></div>
     <div><dt>${en ? "Tolerance per edge" : "Toleranz je Kante"}</dt><dd id="wgTol">${en ? "±0.10 mm" : "±0,10 mm"}</dd></div>
    </dl><div class="wg-grid">
    <div>
     <h3 id="wgMeasure">${en ? "5.90 mm nominal gap" : "5,90 mm Nennabstand"}</h3>
     <p id="wgExplain"></p>
     <label for="wgShift">${en ? "Move the screw boss " : "Schraubdom verschieben "}<output id="wgOffset" for="wgShift"></output></label>
     <input type="range" min="-50" max="50" step="5" value="0" id="wgShift"/>
     <div class="wg-poles"><span>${en ? "Away from groove" : "Von der Nut weg"}</span><span>${en ? "Towards groove" : "Zur Nut hin"}</span></div>
     <p id="wgFeedback" aria-live="polite"></p>
     <button type="button" id="wgDefault">${en ? "Reset design" : "Entwurf wiederherstellen"}</button>
    </div>
    <div>
     <svg viewBox="0 0 650 345" aria-label="${en ? "Detail of the sealing plane. The slider moves the left edge." : "Vergrößerter Ausschnitt der beiden Konturen in der Dichtebene. Der Regler verschiebt die linke Kontur."}" role="img">
      <defs><pattern id="sectionRib" width="10" height="10" patternUnits="userSpaceOnUse">
<path d="M0 10L10 0" stroke="#faf9f7" stroke-width="1" opacity=".12"/></pattern><clipPath id="windowG"><rect x="14" y="90" width="623" height="188"/></clipPath></defs>
      <g clip-path="url(#windowG)">
       <rect x="440" y="90" width="197" height="188" fill="#faf9f7" fill-opacity=".08"/>
       <g id="wgMove">
        <path d="M-450 90H-6Q6 184 -6 278H-450Z" fill="url(#sectionRib)"/>
        <path d="M-6 90Q6 184 -6 278" stroke="#faf9f7" stroke-width="4" fill="none"/>
       </g>
       <path d="M440 90V278" stroke="#faf9f7" stroke-width="4"/>
       <path id="wgDistance" d="M86 184H440" stroke="#f90093" stroke-width="6"/>
      </g>
      <g font-size="24" fill="#faf9f7" font-family="Space,Arial,sans-serif">
       <text x="18" y="58">${en ? "Screw boss" : "Schraubdom"}</text><text x="450" y="58">${en ? "Seal groove" : "Dichtnut"}</text>
       <text id="wgNominal" x="328" y="327" text-anchor="middle" font-weight="600"></text>
      </g>
     </svg>
     <small>${en ? "Section through the sealing plane. Both edge tolerances act in the same measurement direction. The slider only affects this section." : "Schematischer Ausschnitt in der Dichtebene. Die Toleranzen beziehen sich auf die einander zugewandten Kanten in derselben Messrichtung. Der Regler verändert nur diesen Ausschnitt."}</small>
    </div>
   </div>
  <p>${en ? "Each screw forms its own thread in the plastic. A single rib connects each boss to the housing wall. The 5 mm clearance is a fictional company rule. Boss and pilot diameters are starting values. Verify material grade, installation torque and clamp load on the actual part before release." : "Die Schraube formt ihr Gewinde direkt im Kunststoff. Ein Steg verbindet jeden Dom mit der Gehäusewand. Die 5 mm sind eine fiktive Werksvorgabe. Dom- und Kernlochdurchmesser sind Richtwerte. Vor der Freigabe prüfen Sie die konkrete Werkstofftype, das Anziehdrehmoment und die Vorspannkraft am Bauteil."}</p>
  <a class="jointSource" href="https://www.ejot.ch/medias/sys_master/Industry_Flyer/Industry_Flyer/h59/hd9/9331657768990/EJOT-DELTA-PT-Flyer-08.23-de.pdf" target="_blank" rel="noopener noreferrer">${en ? "EJOT DELTA PT® design guidance (German PDF) ↗" : "EJOT DELTA PT® · Auslegung des Schraubdoms (PDF) ↗"}</a>
  </dialog><dialog id="trace" aria-labelledby="traceHead"><header><span id="traceHead">${en ? "A17 · Trace a change" : "A17 · Änderung verfolgen"}</span><form method="dialog">
<button class="round" aria-label="${en ? "Close" : "Schließen"}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#close"/></svg></button></form></header><p class="lead">${en ? "A spare contact could save a mould change. Compare the two revisions." : "Ein Reservekontakt kann einen Werkzeugumbau sparen. Vergleichen Sie die beiden Änderungsstände."}</p>
<div class="revs" role="group" aria-label="${en ? "Select a revision" : "Anforderungsstand auswählen"}">
<button id="v1" aria-pressed="false">${en ? "Revision 01" : "Stand 01"}</button>
<button id="v2" aria-pressed="true">${en ? "Revision 02" : "Stand 02"}</button></div>
<div aria-live="polite" id="changes">
<p id="reqLine">${en ? "A17 · The actuator opens and closes the flap and reports a fault on a dedicated output." : "A17 · Der Antrieb öffnet und schließt die Klappe und meldet eine Störung über einen eigenen Ausgang."}</p>
<figure id="signal" aria-label="${en ? "Illustrative fault output" : "Beispiel für einen Störausgang"}">
<svg viewBox="0 0 760 166" role="img" aria-labelledby="sigH" width="100%" style="display:block">
<title id="sigH">${en ? "Controller U1 drives Q1. The drain connects to A2, the second pad on the inner row of X1." : "Der Mikrocontroller U1 steuert Q1 an. Der Drainanschluss führt zum zweiten Lötauge der inneren Reihe an X1, Kontakt A2."}</title>
<g stroke="#829298" stroke-width="1.5" fill="#071013"><rect x="4" y="12" width="204" height="138" rx="8"/><rect x="278" y="12" width="204" height="138" rx="8"/><rect x="552" y="12" width="204" height="138" rx="8"/></g>
<path d="M208 80H267m-12-10 12 10-12 10M482 80H541m-12-10 12 10-12 10" stroke="#f90093" stroke-width="4" fill="none"/>
<g font-family="Space,Arial,sans-serif" fill="#faf9f7" font-size="29" text-anchor="middle" font-weight="550">
<text x="106" y="104">Controller</text><text x="380" y="104">MOSFET</text>
<text x="106" y="60">U1</text><text x="380" y="60">Q1</text><text x="654" y="52" id="lineLevel">A2 · HIGH</text></g>
<g fill="#071013" stroke="#d4dfe3" stroke-width="2.5">
<circle cx="586" cy="82" r="10"/><circle cx="620" cy="82" r="11" fill="#f90093" stroke="#faf9f7"/>
<circle cx="654" cy="82" r="10"/><circle cx="688" cy="82" r="10"/><circle cx="722" cy="82" r="10"/>
<circle cx="586" cy="116" r="10"/><circle cx="620" cy="116" r="10"/><circle cx="654" cy="116" r="10"/><circle cx="688" cy="116" r="10"/><circle cx="722" cy="116" r="10"/>
</g></svg>
<figcaption>${en ? "X1 · PCB viewed from the component side, connector at the bottom" : "X1 · Blick auf die Bestückungsseite der Platine, Stecker unten"}</figcaption>
<div class="revs" role="group" aria-label="${en ? "Select an operating state" : "Betriebszustand auswählen"}">
<button type="button" id="normal" aria-pressed="true">${en ? "Normal operation" : "Normalbetrieb"}</button>
<button type="button" id="fault" aria-pressed="false">${en ? "Fault" : "Störung"}</button></div>
<p id="lineState">${en ? "Q1 is off. A pull-up at the external controller holds A2 high." : "Q1 sperrt. Ein Pull-up-Widerstand an der externen Steuerung hält A2 auf High-Pegel."}</p>
</figure>
<dl>
<div><dt>${en ? "Systems engineering" : "Systems Engineering"}</dt><dd id="aSys">${en ? "Use the available input on the external controller. Check contact A2 on the mating connector, the additional wire and the common ground." : "Den freien Eingang der externen Steuerung zuordnen. Gegenkontakt A2, zusätzliche Ader im Kabelbaum und gemeinsame Masse prüfen."}</dd></div>
<div><dt>${en ? "Schematic" : "Schaltplan"}</dt><dd id="aSch">${en ? "U1 drives the gate of Q1. The open-drain output is active low. Check the pull-up, input levels, current and protection circuit." : "U1 steuert das Gate von Q1 an. Der Open-Drain-Ausgang ist aktiv bei Low-Pegel. Pull-up, Eingangspegel, Strom und Schutzbeschaltung prüfen."}</dd></div>
<div><dt>${en ? "PCB layout" : "Leiterplattenlayout"}</dt><dd id="aPcb">${en ? "Connect the drain of Q1 to X1/A2. Verify the netlist against the footprint and the mating view. The highlighted traces show the signal path." : "Den Drainanschluss von Q1 mit X1/A2 verbinden. Netzliste, Lötbild und Ansicht der Steckseite abgleichen. Markiert ist der Signalweg."}</dd></div>
<div><dt>${en ? "Mechanical design and CAD" : "Mechanik und CAD"}</dt><dd id="aCad">${en ? "Check the board clearance and the mating connector in CAD. In this example the connector outline and housing opening stay the same." : "Bauraum für Platine und Gegenstecker im CAD prüfen. Im Beispiel bleiben die Außenkontur des Steckers und die Gehäuseöffnung gleich."}</dd></div>
<div><dt>${en ? "Functional test" : "Funktionstest"}</dt><dd id="aTest">${en ? "Trigger and clear a fault and measure the level at the controller input. A broken wire can look like normal operation. This output alone does not detect it." : "Störung auslösen und zurücksetzen. Beide Pegel am Eingang der Steuerung messen. Bei einem Leitungsbruch kann der Eingang ebenfalls High anzeigen."}</dd></div>
</dl></div><p>${en ? "Illustrative pin assignment and logic. Your team verifies the circuit and wiring before release." : "Pinbelegung und Schaltzustände sind beispielhaft. Ihr Team prüft Schaltung und Verkabelung vor der Freigabe."}</p></dialog><dialog id="drawing" aria-labelledby="dt"><header><span id="dt">${en ? "A2 · Original drawing from the trial" : "A2 · Originalzeichnung aus dem Zeitversuch"}</span><form method="dialog">
<button class="round" aria-label="${en ? "Close drawing" : "Zeichnung schließen"}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#close"/></svg></button></form></header>
<p>${en ? `Drawing AI2E-Welle-01, 29 November 2026. In ${shaftTrial.drawing} minutes, AI produced the complete A2 drawing with all views, five sections, four detail views, dimensions and tolerances.` : `AI2E-Welle-01 vom 29. November 2026. In ${shaftTrial.drawing} Minuten hat die KI die vollständige A2-Zeichnung mit allen Ansichten, fünf Schnitten und vier Detailansichten erstellt. Auch die Maße und Toleranzen sind eingetragen.`}</p>
<p class="a2-note">${en ? "Draft before review. The material and approval fields are still open." : "Entwurfsstand vor der Prüfung. Werkstoff und Freigabe sind noch offen."}</p>
<button type="button" class="a2-zoom" aria-controls="a2-print" aria-pressed="false">${en ? "Enlarge drawing" : "Zeichnung vergrößern"}</button>
<div class="a2-print" id="a2-print" tabindex="0" role="region" aria-label="${en ? "Full drawing. Scroll to pan when enlarged." : "Gesamtes Blatt. Vergrößert in beide Richtungen verschiebbar."}">
  <img src="${sheetSrc}" width="3000" height="2122" alt="${en ? "AI2E-Welle-01. Shaft, 262 mm, two keyways, five sections, details W, Z, Y and X and fit table." : "AI2E-Welle-01. Welle mit 262 mm Länge und zwei Passfedernuten, fünf Schnitten, Details W, Z, Y und X sowie Passungstabelle."}"/>
</div>
<details class="a2-excerpt"><summary>${en ? "Separate dimensional check · W01 reference dimensions in mm" : "Separater Prüflauf · Sollmaße der Welle W01 in mm"}</summary>
<p>${en ? "The illustration below shows the reference dimensions for a separate check. Some tolerances differ from the timed draft above." : "Der folgende Ausschnitt zeigt die Sollmaße für den separaten Prüflauf. Einzelne Toleranzen weichen vom Entwurf aus dem Zeitversuch ab."}</p>
<div class="pan" tabindex="0" aria-label="${en ? "Drawing. Scroll sideways if needed." : "Zeichnung, bei Bedarf seitlich scrollen"}" role="region">
<svg viewBox="0 0 1200 860" role="img" aria-label="${en ? "W01, seven sections, 262 mm overall. Datum A on the left seat and B on the right." : "W01, sieben Abschnitte, 262 Millimeter Gesamtlänge. Bezug A am linken und B am rechten Sitz."}"><use href="#plate"/></svg></div>
<p>${en ? "The Ø53 h6 bearing seat has a runout tolerance of 0.01 mm relative to common datum A-B. Checking section lengths in the model does not verify runout on the machined part." : "Der Sitz Ø53 h6 hat eine Rundlauftoleranz von 0,01 mm zum gemeinsamen Bezug A-B. Die Prüfung der Absatzlängen am Modell trifft keine Aussage über den Rundlauf des gefertigten Bauteils."}</p><p>${en ? "The groove root diameter of 48 mm is an assumption. Both nominal lengths of 24 mm follow from the dimension chain." : "Der Grunddurchmesser Ø48 mm des Einstichs ist eine Modellannahme. Die beiden Sollmaße von je 24 mm ergeben sich aus der Maßkette."}</p></details></dialog>
</div>`;
}
