// Both examples use millimetres. Drawings use a right-handed coordinate system (Y up).
export function boreChange(offset: number) {
  const radius = 5;
  const overlap = 2 * radius ** 2 * Math.acos(offset / (2 * radius))
    - offset / 2 * Math.sqrt(4 * radius ** 2 - offset ** 2);
  return (Math.PI * radius ** 2 - overlap) * 10;
}

export function leverGap(angle: number, radius: number) {
  const delta = (angle - 45) * Math.PI / 180;
  const x = radius * Math.cos(delta);
  const nearest = Math.min(80, Math.max(0, x));
  return Math.hypot(x - nearest, radius * Math.sin(delta)) - 14;
}

const cyan = '#66e5ff';
const pink = '#ff589e';
const ink = '#e2eff5';
const muted = '#a4b9c5';
const night = '#08131b';

function stage(art: string, cover: boolean) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="720" viewBox="0 0 640 460">
    <defs>
      <linearGradient id="titanium" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#eefaff"/><stop offset=".18" stop-color="#94b5c5"/>
        <stop offset=".47" stop-color="#517081"/><stop offset=".75" stop-color="#9abac9"/><stop offset="1" stop-color="#304958"/>
      </linearGradient>
      <linearGradient id="edge"><stop stop-color="#244256"/><stop offset=".35" stop-color="#688d9f"/><stop offset="1" stop-color="#13202b"/></linearGradient>
      <radialGradient id="pool"><stop stop-color="#194662" stop-opacity=".55"/><stop offset="1" stop-color="#0b1821" stop-opacity="0"/></radialGradient>
      <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#83afc4" stroke-opacity=".14"/></pattern>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="${night}" stroke-width="2"/></pattern>
    </defs>
    <rect width="640" height="460" fill="url(#pool)"/><rect width="640" height="460" fill="url(#grid)"/>
    <g font-family="Arial,sans-serif" fill="${ink}" text-anchor="middle" font-size="21">${cover ? `<g transform="translate(24 22) scale(.93)">${art}</g>` : art}</g>
  </svg>`;
}

function cross(x: number, y: number, size: number, color = muted) {
  return `<path d="M${x-size} ${y}h${2*size}M${x} ${y-size}v${2*size}" stroke="${color}" fill="none" stroke-width="1.5"/>`;
}

// Two equal discs. Left = new material, right = removed. Their overlap is still air.
function discs(x: number, y: number, scale: number, offset: number, id: string) {
  const r = 5 * scale;
  const b = x + offset * scale;
  return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${cyan}"/>
    <circle cx="${b}" cy="${y}" r="${r}" fill="${pink}"/>
    <circle cx="${b}" cy="${y}" r="${r}" fill="url(#hatch)"/>
    <circle cx="${b}" cy="${y}" r="${r}" clip-path="url(#${id})" fill="${night}"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${cyan}" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="${b}" cy="${y}" r="${r}" fill="none" stroke="${offset ? pink : ink}" stroke-width="2"/>`;
}

export function plateSvg(offset: number, cover = false) {
  const x = 502;
  const y = 206;
  const mid = 310 + 1.75 * offset;
  const holes = [[100,161],[100,266],[310,266]].map(([a,b]) =>
    `<circle cx="${a}" cy="${b}" r="17.5" fill="${night}" stroke="${ink}" stroke-width="2"/>${cross(a,b,24)}`).join('');
  const plate = `<rect x="30" y="108.5" width="350" height="210" fill="url(#titanium)" stroke="${ink}" stroke-width="1.6"/>
    ${holes}${discs(310,161,3.5,offset,'hole')}`;
  if (cover) {
    return stage(`<g transform="translate(40 104) skewY(-14) scale(1.34 .98)">
      <path d="M30 318.5H380V351H30Z" fill="url(#edge)" stroke="#668197"/>${plate}
      <circle cx="${mid}" cy="161" r="32" fill="none" stroke="${ink}" stroke-dasharray="4 4"/>
      </g><path d="M460 150L506 80" stroke="${cyan}" stroke-width="2"/>
      <circle cx="485" cy="134" r="98" fill="${night}" stroke="${cyan}" stroke-width="1.5"/>
      ${discs(463,134,11,offset,'zoom')}${cross(463,134,10,cyan)}${cross(507,134,10,pink)}`, true);
  }
  return stage(`${plate}
    <path d="M30 96V62M380 96V62M30 75H380M25 80L35 70M375 80L385 70" fill="none" stroke="${muted}" stroke-width="1.4"/>
    <text x="205" y="58">100 mm</text>
    <path d="M${mid+22} 131L456 106M${mid+22} 191L456 306" fill="none" stroke="${ink}" stroke-dasharray="5 5"/>
    <circle cx="${mid}" cy="161" r="37" fill="none" stroke="${ink}" stroke-width="1.8"/>
    <circle cx="${x}" cy="${y}" r="110" fill="${night}" stroke="#98b9c9" stroke-width="1.6"/>
    ${discs(x-offset*5.5,y,11,offset,'zoom')}
    ${offset ? cross(x-offset*5.5,y,7,cyan)+cross(x+offset*5.5,y,7,pink) : cross(x,y,10)}
    <text x="205" y="357" fill="${muted}">4 × Ø 10 mm</text>
    <text x="502" y="357" fill="${muted}">Detail</text>
    <circle cx="105" cy="411" r="9" fill="${cyan}"/><text x="195" y="418">Hinzugefügt</text>
    <circle cx="365" cy="411" r="9" fill="${pink}"/><circle cx="365" cy="411" r="9" fill="url(#hatch)"/><text x="438" y="418">Entfernt</text>`, false);
}

export function leverSvg(angle: number, radius: number, cover = false) {
  // 3 drawing units per mm. The outer sweep radius includes the round tip.
  const gap = leverGap(angle, radius);
  const pin = 3 * radius / Math.SQRT2;
  const color = gap < 0 ? pink : cyan;
  const ticks = Array.from({ length: 19 }, (_, i) =>
    `<path d="M280 0H${i%3 ? 287 : 294}" stroke="${muted}" stroke-width="2" transform="rotate(${-5*i})"/>`).join('');
  const ghost = [0,90].map(a=>`<rect x="-24" y="-24" width="288" height="48" rx="24" fill="none" stroke="#a9c5d3" stroke-width="2" stroke-dasharray="7 6" transform="rotate(${-a})"/>`).join('');
  return stage(`<g transform="${cover ? 'translate(161 374) scale(1.18)' : 'translate(177 348)'}">
    <path d="M0 0H240A240 240 0 0 0 0 -240Z" fill="#4894b6" opacity=".16" stroke="#4894b6" stroke-width="48" stroke-linejoin="round"/>
    <path d="M264 0A264 264 0 0 0 0 -264" fill="none" stroke="${cyan}" stroke-width="1.8"/>
    ${ticks}${ghost}
    <path d="M0 0L232 -232" stroke="${muted}" stroke-dasharray="5 6" fill="none"/>
    <g transform="rotate(${-angle})">
      <rect x="-24" y="-24" width="288" height="48" rx="24" fill="url(#titanium)" stroke="${ink}" stroke-width="2"/>
      <path d="M32 0H226" stroke="${night}" stroke-dasharray="20 4 3 4"/>
      ${cross(240,0,9,night)}
    </g>
    <circle r="16" stroke="${ink}" stroke-width="2" fill="url(#edge)"/>${cross(0,0,10,ink)}
    <g transform="translate(${pin} ${-pin})">
      <circle r="25" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="3 4"/>
      <circle r="18" fill="${color}" stroke="${ink}" stroke-width="1.5"/>
      ${gap < 0 ? '<circle r="18" fill="url(#hatch)"/>' : ''}${cross(0,0,8,night)}
      ${cover ? '' : `<path d="M21 -18l27 -24H${356-pin}" fill="none" stroke="${color}" stroke-width="1.8"/><text x="${343-pin}" y="-53" fill="${color}">Stift</text>`}
    </g>
    ${cover ? '' : `<text x="318" y="8">0°</text><text x="-46" y="-277">90°</text>
    <text x="-61" y="54" fill="${muted}">Drehpunkt</text><path d="M-50 30L-21 9" stroke="${muted}"/>
    <text x="242" y="66" fill="${muted}">Schwenkbereich</text>`}
  </g>`, cover);
}
