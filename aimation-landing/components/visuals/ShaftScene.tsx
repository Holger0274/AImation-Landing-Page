'use client';

import { useEffect, useRef } from 'react';
import { mountShaft } from './shaftMotion';

// W01 reference geometry. Axial origin at the left face. The drawing is a
// selection of inspection features, not a manufacturing or approval document.
const x = (mm: number) => 76 + mm * 4;
const ink = '#e5edf2', paper = '#071013', accent = '#ff4ecd';
const width = 1048;
const profile = 'M0 23L2 25H39.5L40.62 24.7H41.2Q42 24.7 42 25.5V26.5H102.5L103.62 26.2H104.403Q105.32 26.2 105.195 27.111L105 28.5V30H130V27L129.805 25.611Q129.68 24.7 130.597 24.7H131.38L132.5 25H154V24H156V25H177L180 23.908V23.5Q180 22.5 181 22.5H260L262 20.5';
const positions = [0,2,39.5,42,102.5,105,130,132.5,154,156,177,180,181,260,262];
const radii = [23,25,25,26.5,26.5,30,30,25,25,25,25,23.91,22.5,22.5,20.5];

function Length({ from, to, y, label }: {from: number; to: number; y: number; label?: string}) {
  const a = x(from), b = x(to);
  return <g>
    <path d={`M${a} ${y}H${b}`} stroke="#a9c5d6" strokeWidth="1.5"/>
    <path d={`M${a} ${y}l14 -3v6ZM${b} ${y}l-14 -3v6Z`} fill={ink}/>
    <text x={(a+b)/2} y={y-10} fontSize={y===800?36:26} fill={ink}>{label ?? String(to-from)}</text>
  </g>;
}

function Diameter({ at, r, value, datum }: { at:number; r:number; value:string; datum?:string }) {
  const h = r*4;
  return <g transform={`translate(${x(at)} 430)`}>
    <path d={`M0 ${-h}V${h}`} stroke={ink} strokeWidth="1.5" />
    <path d={`M0 ${-h}l-4 16h8ZM0 ${h}l-4 -16h8Z`} fill={ink}/>
    <text transform="rotate(-90)" y="-9" fontSize="25" fill={ink} stroke={paper} strokeWidth="5" paintOrder="stroke">{value}</text>
    {datum && <g transform={`translate(0 ${-h})`}>
      <path d="M0 -46V-4" stroke={ink} strokeWidth="2"/>
      <path d="M-9 0H9L0 -16Z" fill={ink}/>
      <rect x="-21" y="-88" width="42" height="42" fill={paper} stroke={ink} strokeWidth="2"/>
      <text y="-57" fontSize="29" fill={ink}>{datum}</text>
    </g>}
  </g>;
}

function Drawing() {
  return <g id="shaft-plate" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="500" fill="none">
    <g transform="translate(76 430) scale(4)">
      <g stroke={ink} strokeWidth=".55" strokeLinejoin="round">
        <path d={profile}/><path d={profile} transform="scale(1 -1)"/>
        {positions.map((p,i)=><path key={p} d={`M${p} ${-radii[i]}V${radii[i]}`} strokeWidth={i===0||i===14?'.55':'.34'}/>)}
        <rect x="44.5" y="-8" width="56" height="16" rx="8"/>
        <rect x="186" y="-7" width="70" height="14" rx="7"/>
      </g>
    </g>
    <g stroke="#b3cfe0" strokeWidth="1.3">
      <path d="M47 430H1154" strokeDasharray="32 6 4 6"/>
      {[52.5,92.5,193,249].map(c=><path key={c} d={`M${x(c)} 384V474`} strokeDasharray="21 4 2 4"/>)}
      <path d="M76 531V814M244 543V601M286 479V657M446 479V601M496 557V707M596 557V761M700 538V707M796 536V657M848 478V601M1072 478V601M1124 521V814"/>
      <path d="M1128 340H1172M1128 520H1172"/>
    </g>
    <Diameter at={22} r={25} value="Ø50 k6" datum="A"/>
    <Diameter at={82} r={26.5} value="Ø53 h6"/>
    <Diameter at={120} r={30} value="Ø60"/>
    <Diameter at={144} r={25} value="Ø50 k6"/>
    <Diameter at={169} r={25} value="Ø50 h11"/>
    <Diameter at={272} r={22.5} value="Ø45 h6" datum="B"/>
    <g stroke={ink} strokeWidth="1.7" fill={paper}>
      <path d="M410 89H357V324"/><path d="M357 324l-4 -18h8Z" fill={ink}/>
      <path d="M410 116V62H681V116ZM464 62V116M565 62V116"/>
      <path d="M424 102L448 76" strokeWidth="3"/><path d="M448 76l-6 15 -8 -8Z" fill={ink}/>
    </g>
    <g fill={ink} fontSize="32">
      <text x="514" y="100">0,01</text><text x="623" y="100">A-B</text>
    </g>
    <g stroke="#ccdfeb" strokeWidth="1.5">
      <path d="M62 205H214L240 331M389 204H477L492 325M601 328L620 207H787"/>
      <path d="M28 287H65L80 334M800 339L847 269H903M789 332L810 228H934M1121 344L1101 229H994"/>
      <path d="M692 322V219M700 322V219M648 237H757"/>
      <path d="M316 398V462M316 398V284H269M949 402V458M949 402V312H875"/>
    </g>
    <path fill={ink} d="M240 331l-7 -16 7 -1ZM492 325l-6 -16 7 -1ZM601 328l-1 -17 7 1ZM80 334l-9 -16 7 -2ZM800 339l5 -16 6 4ZM789 332l0 -18 7 2ZM1121 344l-6 -16 7 -1ZM692 237l-15 -4v8ZM700 237l15 -4v8ZM316 398l-4 14h8ZM316 462l-4 -14h8ZM949 402l-4 14h8ZM949 458l-4 -14h8Z"/>
    <g fontSize="23" fill={ink}>
      <text x="134" y="196">E 0,8 × 0,3</text>
      <text x="442" y="194">F 0,8 × 0,3</text>
      <text x="708" y="197">F 0,8 × 0,3</text>
      <text x="72" y="276">2 × 45°</text>
      <text x="869" y="220">3 × 20°</text>
      <text x="874" y="259">R1</text>
      <text x="1045" y="218">2 × 45°</text>
      <text x="739" y="229">2</text>
      <text x="289" y="276">16 P9</text><text x="912" y="304">14 P9</text>
    </g>
    <Length from={0} to={42} y={592}/><Length from={52.5} to={92.5} y={592}/>
    <Length from={193} to={249} y={592}/><Length from={249} to={262} y={592}/>
    <Length from={0} to={52.5} y={645} label="52,5"/><Length from={180} to={262} y={645}/>
    <Length from={0} to={105} y={698}/><Length from={156} to={262} y={698}/>
    <Length from={130} to={262} y={748}/><Length from={0} to={262} y={800}/>
  </g>;
}

export default function ShaftScene({ className, en = false }: { className:string; en?:boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => { if (ref.current) return mountShaft(ref.current); }, []);
  return <svg ref={ref} className={className} viewBox="0 0 1200 860" aria-hidden="true" focusable="false"
    data-shaft-scene="" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="shaft-squares" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M48 0H0V48" stroke="#8fb6db" strokeOpacity=".17"/>
        <path d="M0 6V0H6" stroke="#c5dcef" strokeOpacity=".25" strokeWidth="2"/>
      </pattern>
      <radialGradient id="shaft-bloom"><stop stopColor="#f90093" stopOpacity=".19"/><stop offset="1" stopColor="#f90093" stopOpacity="0"/></radialGradient>
      <linearGradient id="shaft-light"><stop stopColor="#f90093" stopOpacity="0"/><stop offset=".87" stopColor={accent} stopOpacity=".4"/><stop offset="1" stopColor={accent} stopOpacity="0"/></linearGradient>
      <clipPath id="shaft-window"><rect id="shaft-cut" x="48" y="300" width="1104" height="260"/></clipPath>
      <Drawing/>
    </defs>
    <g id="shaft-grid">
      <rect x="-600" y="-500" width="2400" height="1860" fill="url(#shaft-squares)"/>
      <ellipse cx="626" cy="408" rx="486" ry="324" fill="url(#shaft-bloom)"/>
    </g>
    <g id="shaft-camera">
      <g id="shaft-sheet">
        <image href="/images/atmospheres/w01-front.webp" x="76" y="310" width={width} height="240" clipPath="url(#shaft-window)" opacity=".73"/>
        <g id="shaft-scan" opacity="0">
          <rect x="-82" y="293" width="96" height="274" fill="url(#shaft-light)"/>
          <path d="M0 294V566" stroke={accent} strokeWidth="3"/>
        </g>
        <use href="#shaft-plate" />
      </g>
      <g id="shaft-result" opacity="0" textAnchor="middle" fontFamily="Arial, sans-serif">
        <image href="/images/atmospheres/w01-inspection.webp" x="76" y="310" width={width} height="240"/>
        <path stroke={ink} strokeWidth="1.5" strokeDasharray="4 3" d="M692 316V546M700 316V546"/>
        <path fill="#f90093" fillOpacity=".42" stroke={accent} strokeWidth="1.5" d="M700 330H708V530H700Z"/>
        <path stroke={accent} strokeWidth="1.5" d="M596 327V290H700V327M708 327V290H796V327"/>
        <g fontSize="19" fontWeight="600" fill={ink}>
          <text x="648" y="281">26 mm</text><text x="752" y="281">22 mm</text>
          <text x="648" y="425">+2 mm</text><text x="752" y="425">−2 mm</text>
        </g>
        <text x="699" y="579" fill={ink} fontSize="17">{en ? 'W01    /    Target 24 mm per section' : 'W01    /    Soll je Absatz 24 mm'}</text>
      </g>
    </g>
    <g id="shaft-iso" transform="translate(954 110) rotate(-13) scale(.38)">
      <image href="/images/atmospheres/w01-oblique.webp" x="-524" y="-120" width={width} height="240"/>
    </g>
  </svg>;
}
