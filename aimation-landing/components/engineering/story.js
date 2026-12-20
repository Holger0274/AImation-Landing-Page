// The scene is server-rendered. This controller only owns its local controls and artwork.
import { frames, housing, pcbFrames, pcbPoints } from './frames';
/** @param {HTMLElement} hero @param {boolean} en @param {() => void} openLeadForm */
export function enableIntro(hero, en, openLeadForm) {
  // These scene nodes stay mounted for the lifetime of the controller.
  const nodes = new Map();
  function $(selector) {
    if (!nodes.has(selector)) nodes.set(selector, hero.querySelector(selector));
    return nodes.get(selector);
  }
  const $$ = s => Array.from(hero.querySelectorAll(s));
  const clear = [];
  function listen(o, k, f, opt) {
    o.addEventListener(k, f, opt);
    clear.push(() => o.removeEventListener(k, f, opt));
  }
  const track = $('#track'),
    part = $('#part'),
    sketch = $('#sketch'),
    spin = $('#spin'),
    backdrop = $('#draftBackdrop'),
    trial = $('#trialOverlay'),
    paper = $('#paper'),
    comparison = $('#compare'),
    watch = $('#watch'),
    photo = $('.photo'),
    dots = $$('.flow button');
  const still = matchMedia('(prefers-reduced-motion: reduce)'),
    wide = matchMedia('(min-width:901px) and (min-height:621px)'),
    phone = matchMedia('(max-width:600px) and (orientation:portrait), (pointer:coarse) and (max-width:900px) and (max-height:500px)'),
    portrait = matchMedia('(max-width:600px) and (orientation:portrait) and (min-height:540px)');
  const modelMinutes = $('#caption').getAttribute('data-model-minutes');
  const drawingMinutes = $('#caption').getAttribute('data-drawing-minutes');
  const annualExample = $('#annual-example').textContent;
  const chapters = [
    [0, en ? 'Timed trial' : 'Zeitversuch', $('#title').innerHTML, $('#summary').textContent, $('#caption').textContent],
    [.145, ...(en
      ? ["In-house trial · Shaft W01", "From sketch to <span>part.</span>", `The dimensions are already on paper. In our trial, AI turned this sketch into an editable CAD model of the shaft in ${modelMinutes} minutes.`, "Your IT team decides where AI runs and who has access."]
      : ["Eigener Testlauf · Welle W01", "Von der Skizze zum <span>Bauteil.</span>", `Die Maße stehen schon auf dem Papier. Im Test hat die KI aus dieser Skizze in ${modelMinutes} Minuten ein bearbeitbares CAD-Modell der Welle erstellt.`, "Ihre IT legt fest, wo die KI läuft und wer Zugriff hat."])],
    [.304, ...(en
      ? ["Parametric model · Shaft W01", `CAD in <span>${modelMinutes} minutes.</span>`, "For the next variant, change the length or diameter directly in your CAD system. You can reuse the same parametric model.", "Trial · Assumed groove root diameter of 48 mm"]
      : ["Parametrisches Modell · Welle W01", `CAD in <span>${modelMinutes} Minuten.</span>`, "Für die nächste Variante ändern Sie Länge oder Durchmesser direkt im CAD-System. So sparen Sie sich den erneuten Aufbau der Welle.", "Im Entwurf angenommen · Ø 48 mm am Einstichgrund"])],
    [.574, ...(en
      ? ["In-house trial · Shaft W01", `Drawing in <span>${drawingMinutes} minutes.</span>`, "AI creates the full A2 drawing with all views, five sections and four detail views. You select the DIN, ISO and company standards for dimensions and tolerances.", "Original A2 sheet · Draft before review"]
      : ["Eigener Testlauf · Welle W01", `Zeichnung in <span>${drawingMinutes} Minuten.</span>`, "Die KI erstellt die vollständige A2-Zeichnung mit allen Ansichten, fünf Schnitten und vier Detailansichten. Für Maße und Toleranzen wählen Sie die DIN-, ISO- und Werksnormen.", "Originalzeichnung A2 · Entwurf vor der Prüfung"])],
    [.682, ...(en
      ? ["Dimensional check before release", "Before the <span>first cut.</span>", "The overall length is right. Two errors cancel each other out. Checking each section reveals that the groove is in the wrong place.", "Separate test · Drawing compared with the STEP model"]
      : ["Maßprüfung vor der Freigabe", "Noch ist kein <span>Span</span> gefallen.", "Die Gesamtlänge stimmt. Zwei Maßfehler heben sich auf. Erst der Vergleich der einzelnen Absätze zeigt, dass der Einstich falsch sitzt.", "Separater Prüflauf · Zeichnung und STEP-Modell im Vergleich"])],
    [.834, ...(en
      ? ["Release for production", "Your team approves the <span>drawing.</span>", "Engineering reviews the correction before releasing the drawing. Runout still needs to be measured on the finished shaft.", "Bearing seat Ø 53 h6 · Runout pending"]
      : ["Freigabe für die Fertigung", "Ihr Team gibt die <span>Zeichnung</span> frei.", "Den Einstich korrigieren Sie noch im CAD. Ihre Konstrukteure prüfen den neuen Stand. Den Rundlauf messen Sie später am Bauteil.", "Lagersitz Ø 53 h6 · Rundlauf noch offen"])],
    [.977, ...(en
      ? ["Time and cost", "What is that <span>time</span> worth to you?", annualExample, "Example · Before setup and running costs"]
      : ["Zeit und Kosten", "Was ist diese <span>Zeit</span> für Sie wert?", annualExample, "Rechenbeispiel · Vor Kosten für Einrichtung und Betrieb"])],
    [36 / 66, ...(en
      ? ["Plastic housing · Design experience", "“We’ve seen this <span>before.</span>”", "On the last housing, a screw boss came too close to the seal groove. Your team now specifies a minimum clearance of 5 mm for this product family.", "AI-assisted CAD · Example clearance"]
      : ["Kunststoffgehäuse · Erfahrungswissen", "„Das hatten wir <span>schon mal.</span>“", "Beim letzten Gehäuse saß ein Schraubdom zu nah an der Dichtnut. Seitdem gibt Ihr Team für diese Baureihe 5 mm Mindestabstand vor.", "Mit KI im CAD konstruiert · Beispielwert"])],
    [42 / 66, ...(en
      ? ["Your design rules", "One rule for <span>six</span> bosses.", "In this example, AI retrieves the sizing rule from your database. It sets the boss and pilot hole diameters to suit the screw and plastic grade.", "Direct fastening · EJOT DELTA PT® 30"]
      : ["Ihre Konstruktionsregeln", "Eine Regel für <span>sechs</span> Schraubdome.", "Im Beispiel ruft die KI die passende Auslegungsregel aus Ihrer Datenbank ab. Je nach Schraube und Kunststoff legt sie Dom- und Kernlochdurchmesser fest.", "Direktverschraubung · EJOT DELTA PT® 30"])],
    [45.05 / 66, ...(en
      ? ["Release for tooling", "Before you order the <span>mould.</span>", "Switch from a 3 mm to a 4 mm screw. The larger boss leaves less than 5 mm to the seal groove. A change in CAD can save a costly mould modification.", "EJOT DELTA PT® 30 and 40 · Illustrative clearance rule"]
      : ["Freigabe für den Werkzeugbau", "Noch ist kein <span>Werkzeug</span> bestellt.", "Wechseln Sie von 3 auf 4 mm. Zwischen dem größeren Dom und der Dichtnut bleiben weniger als 5 mm. Eine Korrektur im CAD kann einen teuren Werkzeugumbau sparen.", "EJOT DELTA PT® 30 und 40 · Fiktive Werksvorgabe"])],
    [51 / 66, ...(en
      ? ["Flap actuator · Requirement A17", "The customer changes <span>one line.</span>", "“We need a separate signal when the actuator reports a fault.” Can you keep the connector, the housing and the injection mould?", "Concept · Requirements management"]
      : ["Klappenantrieb · Anforderung A17", "Der Kunde ändert <span>einen Satz.</span>", "„Wir brauchen eine eigene Leitung für die Störmeldung.“ Können Stecker, Gehäuse und Spritzgusswerkzeug bleiben?", "Konzept · Anforderungsmanagement"])],
    [54.5 / 66, ...(en
      ? ["Systems engineering · Interfaces", "One contact is still <span>free.</span>", "AI compares the pin assignment with the schematic. Contact A2 is available. Your team checks the mating connector, wiring harness and controller input.", "Q1 · Output stage for the fault signal"]
      : ["Systems Engineering · Schnittstellen", "Ein Kontakt ist noch <span>frei.</span>", "Die KI gleicht Steckerbelegung und Schaltplan ab. Kontakt A2 ist frei. Ihr Team prüft, ob Gegenstecker, Kabelbaum und Steuerung dafür ausgelegt sind.", "Q1 · Ausgangsstufe für die Störmeldung"])],
    [58.6 / 66, ...(en
      ? ["PCB layout · Release", "The <span>mould</span> stays as it is.", "In this example, AI updates the schematic and routes the signal to A2. Your team tests the new connection before release. The connector still fits the housing.", "Concept · PCB layout and wiring harness"]
      : ["Leiterplattenlayout · Freigabe", "Das <span>Werkzeug</span> bleibt, wie es ist.", "Die KI ergänzt den Schaltplan und führt die Leiterbahn zu A2. Ihr Team prüft die Störmeldung vor der Freigabe. Der Stecker passt weiter ins Gehäuse.", "Konzept · Leiterplattenlayout und Kabelbaum"])],
    [65.9 / 66, ...(en
      ? ["Your project", "What did your last <span>change</span> cost?", "Tell us where your team had to redo work. In 30 minutes we’ll identify a task to test and how to measure the savings.", "Free consultation with Holger Peschke"]
      : ["Ihr Projekt", "Was hat Ihre letzte <span>Änderung</span> gekostet?", "Wir gehen die Änderung mit Ihnen durch. In 30 Minuten klären wir, wo KI Ihrem Team Arbeit abnehmen kann und wie wir die Ersparnis messen.", "Kostenloses Erstgespräch mit Holger Peschke"])]
  ];
  for (let i = 0; i < 7; i++) chapters[i][0] *= 34 / 66;
  const ends = [.093, .218, .385, .658, .767, .904, 1].map(x => x * 34 / 66).concat([37.72 / 66, 42.88 / 66, 48.6 / 66, 52.6 / 66, 56.6 / 66, 60.6 / 66, 1]);
  let pcbLast = -1,
    touched = false,
    lastHousing = -1;
  let last = 0,
    step = -1,
    p = 0,
    paintId = 0,
    playId = 0,
    running = false,
    fromTime = 0,
    fromProgress = 0,
    active = false,
    mobile = false,
    animId = 0,
    animating = false;
  const canScroll = () => !still.matches && (wide.matches || portrait.matches);
  // Both sticky layouts use a stable scroll distance, even while Safari's toolbar moves.
  // Read them once after layout changes, outside the playback loop.
  let scrollSpan = 1;
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = t => t * t * (3 - 2 * t);
  const phase = (a, b, n) => ease(clamp((n - a) / (b - a)));
  function attr(el, name, value) {
    const text = String(value);
    if (el.getAttribute(name) !== text) el.setAttribute(name, text);
  }
  function show(el, value) {
    attr(el, 'opacity', value.toFixed(3));
    const visibility = value <= 0 ? 'hidden' : 'visible';
    if (el.style.visibility !== visibility) el.style.visibility = visibility;
  }
  // Retain the last decoded frame when a connection cannot keep up with scrolling.
  // Each of the three tracks keeps at most two loads in flight. Drop superseded requests.
  let disposed = false;
  function player(el, urls, onFrame) {
    let shown = 0, wanted = 0, direction = 1;
    const loaded = new Map(), pending = new Set(), unavailable = new Set();
    function display(index) {
      if (shown === index || disposed) return;
      el.setAttribute('href', urls[index]);
      shown = index;
      onFrame?.(index);
    }
    function load(index) {
      if (pending.size >= 2 || !urls[index] || pending.has(index) || loaded.has(index) || unavailable.has(index)) return;
      const img = new Image();
      pending.add(index);
      const done = ok => {
        pending.delete(index);
        if (disposed) return;
        if (!ok) unavailable.add(index);
        else {
          loaded.set(index, img);
          if (loaded.size > 7) loaded.delete(loaded.keys().next().value);
          if (Math.abs(wanted - index) < Math.abs(wanted - shown)) display(index);
        }
        queue();
      };
      // Keep the previous view visible until the incoming bitmap is ready.
      img.onload = () => {
        if (typeof img.decode !== 'function') return done(true);
        img.decode().then(() => done(true), () => done(img.naturalWidth > 0));
      };
      img.onerror = () => done(false);
      img.decoding = 'async';
      img.src = urls[index];
    }
    function queue() {
      if (disposed) return;
      if (shown !== wanted) load(wanted);
      if (navigator.connection?.saveData || still.matches) return;
      // A small directional buffer covers fast scrolls without loading the entire film.
      for (let i = 1; i <= 3 && pending.size < 2; i++) load(wanted + i * direction);
    }
    return index => {
      if (index !== wanted) direction = Math.sign(index - wanted);
      wanted = index;
      if (loaded.has(index)) display(index);
      queue();
    };
  }
  const turn = player(spin, frames),
    rotate = player($('#gehImage'), housing),
    lift = player($('#pcbFrame'), pcbFrames, index => {
      boardFrame = index;
      if (step === 11 || step === 12) inspectPart(p * 66);
    });
  const nav = $('.flow'),
    stage = $('.stage'),
    copy = $('.copy');
  const title = $('#title'),
    summary = $('#summary');
  const focusChapter = k => {
    const item = dots[k];
    if (nav.scrollWidth > nav.clientWidth + 1) {
      nav.scrollLeft += item.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - item.offsetWidth) / 2;
    }
  };
  // Drive the decorative surface from the same clock as the assembly. It only
  // loads near chapter 08, and its three independent planes never obscure a part.
  const studio = $('#electronicsStudio');
  function lightAssembly(secs) {
    if (secs < 32) {
      if (!studio.hidden) studio.hidden = true;
      return;
    }
    studio.hidden = false;
    const enter = phase(33.8, 35.8, secs);
    const open = phase(36, 42, secs) * (1 - phase(59, 64, secs));
    const lifted = phase(48, 53, secs) * (1 - phase(56.6, 60.6, secs));
    const sweep = 1 - enter - open * .6 + lifted;
    studio.style.opacity = String(enter * .91);
    $('.laminate').style.transform = `translate3d(${-2*sweep}%,0,-10cqw) rotateY(${3*sweep}deg)`;
    $('.metalTracks').style.transform = `translate3d(${-10*sweep}%,${-6*open}%,${2+5*lifted}cqw) rotateX(${9*sweep}deg)`;
    $('.lightTracks').style.transform = `translate3d(${7*sweep}%,${7*open}%,${6+7*lifted}cqw) rotateY(${-8*sweep}deg)`;
  }

  // Magnify a live SVG reference. The trace and its callout must follow the
  // last decoded image even when a slower connection skips an animation frame.
  let boardFrame = 0;
  function inspectPart(secs) {
    const boss = step === 9 && secs >= 44.48;
    const board = step === 11 || step === 12;
    const lens = $('#lens');
    if (!boss && !board) {
      show(lens, 0);
      if (step === 10) {
        attr($('#boardView'), 'transform', 'scale(1)');
        show($('#pcbMark'), 0);
        show($('#pcbTrace'), 0);
        $('#pcbLabel').textContent = en ? 'A17 · Fault signal' : 'A17 · Störmeldung';
      }
      return;
    }

    const level = boss
      ? phase(44.48, 45, secs) * (1 - phase(47.94, 48.6, secs))
      : phase(52.6, 53.55, secs) * (1 - phase(59.8, 60.6, secs));
    const scale = 1 - .22 * level;
    const left = 5 * level, top = 151 * level;
    const view = boss ? $('#bossView') : $('#boardView');
    attr(view, 'transform', `translate(${left} ${top}) scale(${scale})`);
    let x, y, fx, fy, zoom;
    const calloutRadius = boss ? 37 : step === 12 ? 15.5 : 27;
    if (boss) {
      [x,y] = bossPoint;
      fx = x;
      fy = y;
      zoom = 3.55;
    } else {
      const pin = step === 12;
      const pts = pcbPoints[boardFrame];
      x = pts[pin ? 6 : 4];
      y = pts[pin ? 7 : 5];
      const dy = pts[5] - pcbPoints[pcbPoints.length - 1][5];
      const along = phase(55.84, 57.96, secs);
      fx = 649 + 10 * along;
      fy = 287 + dy + 79 * along;
      zoom = 2.45 + .62 * along;
      show($('#pcbMark'), level);
      show($('#pcbTrace'), level);
      attr($('#pcbTrace'), 'transform', `translate(0 ${dy})`);
      attr($('#signalZoom'), 'transform', `translate(0 ${dy})`);
      attr($('#driveNet'), 'stroke-dashoffset', String(1 - phase(53.3, 54.45, secs)));
      attr($('#connectorNet'), 'stroke-dashoffset', String(1 - phase(56.12, 58.42, secs)));
      attr($('#pcbTarget'), 'r', calloutRadius);
      attr($('#pcbTarget'), 'stroke-width', pin ? 3.5 : 5);
      attr($('#pcbLead'), 'd', pin ? `M${x-11} ${y+11} L275 754 H52` : `M${x-23} ${y+14} L148 ${y+135} L70 754 H52`);
      attr($('#pcbTarget'), 'cx', x);
      attr($('#pcbTarget'), 'cy', y);
      const label = pin ? (en ? 'X1 · Contact A2' : 'X1 · Kontakt A2') : (en ? 'Q1 · Output stage' : 'Q1 · Ausgangsstufe');
      if ($('#pcbLabel').textContent !== label) $('#pcbLabel').textContent = label;
    }

    show(lens, level);
    show($('#bossDetail'), boss ? 1 : 0);
    show($('#macroView'), boss ? 1 : 0);
    show($('#pcbDetail'), board ? 1 : 0);
    const cx = 953 + 130 * (1 - level), cy = 224 - 62 * (1 - level);
    const ax = left + x * scale, ay = top + y * scale;
    const margin = calloutRadius * scale / Math.hypot(cx - ax, cy - ay);
    attr($('#lensLink'), 'd', `M${ax+(cx-ax)*margin} ${ay+(cy-ay)*margin} L${cx} ${cy}`);
    attr($('#lensMount'), 'transform', `translate(${cx} ${cy}) scale(${.55+.45*level})`);
    attr($('#lensArc'), 'transform', `rotate(${-150 + 85*level + (board ? 84*phase(55.84,57.96,secs) : 0)})`);
    attr($('#inspection'), 'transform', `scale(${zoom}) translate(${-fx} ${-fy})`);
  }

  let imagesLinked = false;
  function draw(n) {
    const previous = p;
    const priorStep = step;
    p = clamp(n);
    let next = ends.findIndex(x => p < x);
    if (next < 0) next = 13;
    if (next !== step) {
      const entered = next !== step;
      step = next;
      const [, label, headline, desc, capt] = chapters[step];
      // Keep the page heading available to screen readers while showing the current review stage.
      $('#topic').classList.toggle('sr', step !== 0);
      $('#statusTag').hidden = step === 0;
      $('#statusTag').textContent = step === 0 ? '' : label;
      title.classList.toggle('tight', step >= 2);
      $('#talk').firstChild.textContent = step === 6 ? en ? "Discuss savings " : 'Ersparnis besprechen ' : step === 7 ? en ? "See the design rule " : 'Auslegung ansehen ' : step === 8 ? en ? "Compare sizes " : 'Schrauben vergleichen ' : step === 9 ? en ? "Check clearance " : 'Abstand zur Dichtnut ' : step >= 10 && step <= 12 ? en ? "Trace change " : 'Änderung verfolgen ' : step === 13 ? en ? "Request a call " : 'Erstgespräch anfragen ' : en ? "Free consultation " : 'Erstgespräch ';
      $('#talk').setAttribute('aria-haspopup', step === 7 || step === 8 ? 'false' : 'dialog');
      $('#toWerk').hidden = step >= 10;
      $('#to-costs').hidden = step !== 6;
      $('#film-links').hidden = step < 6 || step === 13;
      $('#scrollCue').hidden = step !== 0;
      $('#toHousing').hidden = step >= 7;
      $('#toRules').hidden = step < 7 || step === 13;
      $('.jump .open').hidden = step < 2 || step >= 6;
      $('#pilot-link').hidden = step !== 13;
      $('#toolOpen').hidden = step < 7 || step > 9;
      $('#werk').hidden = step !== 9;
      hero.classList.toggle('comparing', step === 9);
      hero.classList.toggle('systemView', step >= 7);
      dots.forEach((b, i) => b.hidden = i < 7 !== step < 7);
      if (step !== 9) touched = false;
      title.innerHTML = headline;
      summary.textContent = desc;
      $('#caption').textContent = capt;
      $('#previous').disabled = step === 0;
      $('#next').setAttribute('aria-label', step === 13 ? en ? "Restart" : 'Von vorn beginnen' : en ? "Next step" : 'Nächster Schritt');
      $('#next svg').style.transform = step === 13 ? 'rotate(180deg)' : '';
      dots.forEach((b, k) => k === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
      $('#announce').textContent = step + 1 + (en ? " of 14. " : ' von 14. ') + label + '. ' + title.textContent + ' ' + summary.textContent + (step === 1 || step === 3 ? ' ' + capt : '') + (step === 6 ? ' ' + $('#time-note').textContent : '');
      if (entered) focusChapter(step);
      if (!mobile && !still.matches && !animating && copy.animate && entered && p > 0) copy.animate([{
        opacity: .55,
        transform: 'translateY(6px)'
      }, {
        opacity: 1,
        transform: 'translateY(0)'
      }], {
        duration: 270,
        easing: 'ease-out'
      });
    }
    const secs = p * 66,
      t = clamp(secs / 34),
      mech = step >= 10 && step <= 12;
    const cursor = clamp((secs - 34 - (step === 13 ? 12 : 0)) / 20) * 500;
    const keyframes = [[0, 0], [93, 41], [140, 88], [206, 160], [222, 165], [262, 245], [357, 245], [432, 350], [500, 360]];
    const j = Math.max(1, keyframes.findIndex(x => x[0] >= cursor));
    const [ta, fa] = keyframes[j - 1],
      [tb, fb] = keyframes[j];
    const frame = Math.round((fa + (fb - fa) * (cursor - ta) / (tb - ta)) / 3);
    if (secs >= 32 && !mech && frame !== lastHousing) {
      rotate(frame);
      lastHousing = frame;
    }
    const preview = step === 9 && cursor >= 262;
    if (mech && $('#signalDetail').hasAttribute('data-src')) {
      const detail = $('#signalDetail');
      detail.setAttribute('href', detail.getAttribute('data-src'));
      detail.removeAttribute('data-src');
    }
    if (!imagesLinked && (step === 8 || step === 9)) {
      for (const el of $$('#werkBild image[data-src], #macroView image[data-src]')) {
        el.setAttribute('href', el.getAttribute('data-src'));
        el.removeAttribute('data-src');
      }
      imagesLinked = true;
    }
    show($('#geh'), mech || preview ? 0 : phase(33.88, 34.35, secs));
    show($('#werkBild'), preview ? 1 : 0);
    if (step === 9 && !touched) {
      const index = cursor >= 294 && cursor < 351 ? 1 : 0;
      if (rule !== profiles[index]) setProfile(index);
    }
    show($('#pcb'), mech ? 1 : 0);
    if (mech) {
      const n = Math.round(30 * clamp((secs - 49.04) / 3.4) * clamp((60.04 - secs) / 3.2));
      if (n !== pcbLast) {
        lift(n);
        pcbLast = n;
      }
    }
    lightAssembly(secs);
    if (secs >= 42 || previous * 66 >= 42) inspectPart(secs);
    // Once the housing is visible the shaft layers are static. A jump across
    // the boundary still paints their final state, also on reverse scroll.
    if (secs <= 34 || previous * 66 <= 34) drawShaft(t, secs);
    if (step !== priorStep) {
      dots.forEach((b, k) => {
        if (k !== step) b.style.setProperty('--fill', k < step ? '100%' : '0%');
      });
    }
    const base = step === 0 ? 0 : ends[step - 1];
    const fill = Math.min(1, .08 + .92 * (p - base) / (ends[step] - base));
    dots[step].style.setProperty('--fill', (fill * 100).toFixed(2) + '%');
  }
  // One normalized timeline for scroll, play and reverse. Each plate moves
  // independently in 3D space, with the original sheet replacing all crops at rest.
  const folio = $('#folio'), ink = $$('.a2-piece'), full = $('.a2-final');
  const arrivals = [
    // Start time, horizontal and vertical offset, depth, roll.
    [.437, -14, 11, 14, -3],
    [.448,  14,-13, 26,  9], [.454, 19, -8, 24, 6],
    [.460,  23,  6, 22, -6], [.466, 16, 10, 25,-4],
    [.456, -19,  9, 18, -6], [.464, -3, 18, 19, 2], [.472, 15, 16, 22, 7],
    [.477, -10, 14, 12,  3], [.482,  4, 17, 15,-3], [.487, 10, 13, 18, 4]
  ];
  const rig = $('.a2-rig');
  // Group the eleven original ink masks by view. Let each group arrive before
  // moving the focus to the next part of the sheet on a small screen.
  const phoneArrivals = [.435, .451,.455,.459,.463, .474,.479,.484, .496,.500,.504];
  const drawingCaptions = en
    ? ['Main view', 'Four detail views', 'Five sections', 'Fits and title block']
    : ['Hauptansicht', 'Vier Detailansichten', 'Fünf Schnitte', 'Passungen und Schriftfeld'];
  function frameDrawing(t) {
    // Follow the longitudinal view, the details on the right, then the sections.
    // Always return to the undistorted full sheet before the dimension check.
    const details = phase(.447, .470, t);
    const sections = phase(.470, .495, t);
    const rest = phase(.495, .532, t);
    const zoom = 1 + .53 * (1 - details) + .28 * (details - sections) + .11 * (sections - rest);
    const x = 20 * (1 - details) - 13 * (details - sections);
    const y = 16 * (1 - details) + 10 * (details - sections) - 5 * (sections - rest);
    rig.style.transform = rest === 1 ? '' : `translate3d(${x}%,${y}%,0) scale(${zoom})`;
    const i = t < .451 ? 0 : t < .474 ? 1 : t < .496 ? 2 : 3;
    const caption = t >= .435 && t < .527 ? drawingCaptions[i] : chapters[3][4];
    if ($('#caption').textContent !== caption) $('#caption').textContent = caption;
  }
  let sheetActive = false;
  function drawSheet(t) {
    if (mobile && step === 3) frameDrawing(t);
    const fade = phase(.435, mobile ? .447 : .463, t) * (1 - phase(.589, .619, t));
    if (!fade && !sheetActive) return;
    sheetActive = fade > 0;
    folio.style.visibility = sheetActive ? 'visible' : 'hidden';
    folio.style.opacity = String(fade);
    $('#scene').style.opacity = String(1 - fade);
    if (!sheetActive) return;
    const enter = 1 - phase(.435, mobile ? .467 : .533, t);
    const leave = phase(.58, .621, t);
    const settle = 1 - phase(.528, .574, t);
    const table = $('.a2-sheet');
    table.style.transform = `translate3d(${16*enter-12*leave}%,${13*enter-11*leave}%,${-17*enter+27*leave}cqw) rotateX(${36*enter+6*settle-8*leave}deg) rotateY(${-23*enter-3*settle+14*leave}deg) rotateZ(${-9*enter-1.6*settle+3*leave}deg)`;
    $('.a2-silver').style.transform = `translate3d(${-9*enter+6*leave}%,${10*enter-5*leave}%,0)`;
    $('.a2-pink').style.transform = `translate3d(${6*enter-12*leave}%,${-7*enter+4*leave}%,0)`;
    const glint = $('.a2-glint');
    glint.style.backgroundPosition = (100 - 100 * phase(.462,.552,t)) + '% 0';
    glint.style.opacity = String(1 - phase(.534, .555, t));
    const landed = t >= (mobile ? .529 : .525);
    full.style.visibility = landed ? 'visible' : 'hidden';
    $('.a2-frame').style.visibility = landed ? 'hidden' : 'visible';
    ink.forEach((plane, i) => {
      plane.style.visibility = landed ? 'hidden' : 'visible';
      if (landed) return;
      const [original, x, y, z, roll] = arrivals[i];
      const start = mobile ? phoneArrivals[i] : original;
      const remaining = 1 - phase(start, start + (mobile ? .022 : .036), t);
      plane.style.opacity = String(phase(start, start + (mobile ? .006 : .012), t));
      plane.style.transform = `translate3d(${x*remaining}%,${y*remaining}%,${z*remaining}cqw) rotateX(${-18*remaining}deg) rotateZ(${roll*remaining}deg)`;
    });
  }
  function drawShaft(t, secs) {
    drawSheet(t);
    const sketchIn = phase(.038, .136, t),
      build = phase(.175, .274, t),
      lay = phase(.314, .427, t),
      sheet = phase(.4, .443, t);
    // Hold the dimensioned view before moving into the groove comparison.
    const zoom = phase(.588, .644, t),
      compare = phase(.63, .657, t),
      inspect = phase(.728, .8, t),
      win = phase(.865, .933, t);
    const story = sketchIn * (1 - build);
    // Let the shaft turn in front of the drawing before the sketch takes over.
    // Reset the turn only while the part is hidden. Reverse scrolling uses the same frames.
    const reveal = phase(0, .103, t);
    const f = t < .15 ? Math.round(16 * reveal) : Math.round(96 * phase(.192, .418, t));
    if (t < .45 && f !== last) {
      turn(f);
      last = f;
    }
    show(backdrop, .095 * (1 - phase(.012, .075, t)));
    attr(backdrop, 'transform', 'translate(' + (-65 - 65 * reveal) + ' ' + (-105 - 44 * reveal) + ') scale(1.15)');
    show(trial, 1 - phase(.054, .09, t));
    show($('#opening'), 1 - phase(.026, .09, t));
    show(sketch, story);
    // Keep every stroke and dimension on the same datum when the sketch settles.
    if (story > 0) {
      const offset = (1 - sketchIn) - build;
      $('#sketchBase').style.transform = `perspective(1800px) translateZ(${-135*offset}px) rotateX(${32*offset}deg)`;
      $('#sketchInk').style.transform = `perspective(1800px) translate3d(0,${-69*offset}px,${92*offset}px) rotateX(${21*offset}deg)`;
      $('#sketchDimensions').style.transform = `perspective(1800px) translate3d(0,${-118*offset}px,${241*offset}px) rotateX(${17*offset}deg)`;
      show($('#sketchDimensions'), phase(.082, .133, t) * (1 - phase(.175, .22, t)));
    }
    attr(sketch, 'transform', 'translate(600 ' + (460 - 30 * sketchIn - 70 * build) + ') rotate(' + (-12 + 8 * sketchIn + 4 * build) + ') scale(' + (.79 + .145 * sketchIn + .026 * build) + ') translate(-600 -430)');
    show(part, (1 - sheet) * (1 - phase(.047, .112, t) + phase(.191, .265, t)));
    const angle = -24 + 20 * sketchIn - 22 * build + 26 * lay;
    const scale = 1.205 - .25 * sketchIn + .247 * build - .202 * lay - .062 * Math.sin(lay * Math.PI);
    // Project the callout anchor from part coordinates; keep the type horizontal.
    if (t < .09) {
      const rad = angle * Math.PI / 180;
      const x = 605 - 5 * sketchIn + scale * (68 * Math.cos(rad) - 71 * Math.sin(rad));
      const y = 468 - 38 * sketchIn + scale * (68 * Math.sin(rad) + 71 * Math.cos(rad));
      attr(trial, 'transform', 'translate(' + (x - 715) + ' ' + (y - 513) + ')');
    }
    attr(part, 'transform', 'translate(' + (605 - 5 * sketchIn) + ' ' + (468 - 38 * sketchIn) + ') rotate(' + angle + ') scale(' + scale + ')');
    show($('#shade'), 1 - lay);
    attr($('#opening'), 'transform', 'translate(605 468) rotate(' + angle + ') scale(' + scale + ')');
    show(paper, sheet * (1 - compare));
    const z = 1 + 4 * zoom;
    attr(paper, 'transform', 'translate(600 ' + (430 - 140 * zoom) + ') scale(' + z + ') translate(' + (-600 - 96 * zoom) + ' ' + (-430 + 98 * zoom) + ')');
    show($('#marks'), 1 - phase(.59, .621, t));
    show($('#projection'), .37 + .63 * zoom);
    show($('#range'), phase(.588, .606, t) * (1 - phase(.619, .636, t)));
    show(comparison, compare * (1 - phase(.722, .766, t)));
    const found = phase(.648, .673, t);
    show($('#row1'), found);
    attr($('#row1'), 'transform', 'translate(0 ' + (508 + 52 * (1 - found)) + ')');
    show($('#offset'), phase(.662, .68, t));
    show($('#reviewLayer'), phase(.75, .791, t) * (1 - phase(.864, .903, t)));
    attr($('#bearing'), 'transform', 'translate(0 ' + (42 * (1 - inspect) - 24 * win) + ')');
    show($('#winLayer'), phase(.888, .931, t) * (1 - phase(33.45, 34, secs)));
    attr($('#winLayer'), 'transform', 'translate(0 ' + 35 * (1 - win) + ')');
    attr($('#timebar'), 'transform', 'translate(76 597) scale(' + (.1 + .90 * phase(.911, .965, t)) + ' 1)');
    const photoTransform = 'scale(' + (1.01 + .23 * sketchIn) + ') translateY(' + -2 * sketchIn + '%)';
    const photoOpacity = (.015 + .23 * story).toFixed(3);
    if (photo.style.transform !== photoTransform) photo.style.transform = photoTransform;
    if (photo.style.opacity !== photoOpacity) photo.style.opacity = photoOpacity;
  }
  function halt() {
    if (animating) {
      cancelAnimationFrame(animId);
      animating = false;
    }
    if (playId) cancelAnimationFrame(playId);
    playId = 0;
    running = false;
    const label = p >= .997 ? en ? "Replay" : 'Wiederholen' : p > .005 ? en ? "Resume" : 'Fortsetzen' : en ? "See the test" : 'Test ansehen';
    if ($('#playtext').textContent !== label) $('#playtext').textContent = label;
    attr($('#playicon'), 'd', 'M10 8l6 4-6 4Z');
    attr(watch, 'aria-pressed', 'false');
  }
  // One reversible map for touch scrolling, playback, links and chapter buttons.
  // Chapter 04 gets two screenfuls on phones, with most of that travel spent
  // assembling the drawing and a deliberate hold on the complete sheet.
  const desktopStops = ends.map((_, i) => .125 + .875 * i / (ends.length - 1));
  const phoneStops = [.07,.13,.22,.42,.48,.53,.59,.65,.71,.79,.84,.90,.96,1];
  const sheetStops = [.435,.451,.474,.496,.529,.589].map(t => t * 34 / 66);
  const insertDrawing = (list, extra) => [...list.slice(0,3), ...extra, ...list.slice(3)];
  const phoneTimes = insertDrawing(ends, sheetStops);
  const phoneTravel = insertDrawing(phoneStops, [.237,.258,.286,.311,.348,.396]);
  const scrollPosition = n => Math.round(mapTime(n, mobile ? phoneTimes : ends, mobile ? phoneTravel : desktopStops) * scrollSpan);
  const scrollProgress = () => mapTime(clamp(scrollY / scrollSpan), mobile ? phoneTravel : desktopStops, mobile ? phoneTimes : ends);
  function place(n) {
    if (active) {
      const top = scrollPosition(n);
      if (Math.round(scrollY) !== top) window.scrollTo(0, top);
    }
    draw(n);
  }
  // Chapter boundaries on the playback clock. Scrolling still uses the original artwork timeline.
  const playbackEnds = [7, 12.5, 18, 34, 39.5, 45, 54, 60, 65, 71, 76, 81, 87, 93];
  function mapTime(value, source, target) {
    const i = source.findIndex(end => value <= end);
    if (i < 0) return target[target.length - 1];
    const start = i ? source[i - 1] : 0;
    const base = i ? target[i - 1] : 0;
    return base + (value - start) / (source[i] - start) * (target[i] - base);
  }
  function tick(time) {
    if (!running) return;
    const elapsed = Math.max(0, time - fromTime) / 1000;
    const t = mapTime(mapTime(fromProgress, ends, playbackEnds) + elapsed, playbackEnds, ends);
    place(Math.min(1, t));
    if (t >= 1) {
      halt();
      return;
    }
    playId = requestAnimationFrame(tick);
  }
  function showPause() {
    $('#playtext').textContent = 'Pause';
    $('#playicon').setAttribute('d', 'M9 8h2v8H9zM13 8h2v8h-2z');
    watch.setAttribute('aria-pressed', 'true');
  }
  function play() {
    if (still.matches) return;
    if (running || (animating && watch.getAttribute('aria-pressed') === 'true')) {
      halt();
      return;
    }
    if (animating) halt();
    if (p >= .997) place(0);
    if (!active && scrollY > track.offsetHeight) window.scrollTo(0, 0);
    if (p === 0) turn(0);
    fromTime = performance.now();
    fromProgress = p;
    running = true;
    showPause();
    playId = requestAnimationFrame(tick);
  }
  const flightClock = [.10,.26,.48,.67,.93,1];
  const flightProgress = [.435,.451,.474,.496,.529,.574].map(t => (t - .414) / .16);
  function jump(k) {
    halt();
    if (k > 13) {
      again();
      return;
    }
    const j = Math.max(0, k),
      target = chapters[j][0],
      revealSheet = j === 3 && (phone.matches || step !== 3) && !still.matches,
      replay = revealSheet && phone.matches,
      start = replay ? .414 * 34 / 66 : revealSheet && step !== 2 ? .423 * 34 / 66 : p;
    // A direct chapter choice should not flash through every intermediate scene.
    if (still.matches || (!revealSheet && Math.abs(step - j) > 1) || Math.abs(start - target) < .015) {
      place(target);
      halt();
      return;
    }
    const startTime = performance.now(),
      duration = replay ? 5600 : revealSheet ? 1560 : (mobile ? 920 : 400) + Math.min(580, Math.abs(start - target) * 1600);
    animating = true;
    if (replay) showPause();
    function move(now) {
      if (!animating) return;
      const u = clamp((now - startTime) / duration);
      if (replay) {
        const fraction = mapTime(u, flightClock, flightProgress);
        place(start + (target - start) * fraction);
      } else place(start + (target - start) * ease(u));
      if (u < 1) animId = requestAnimationFrame(move);else {
        animating = false;
        halt();
      }
    }
    animId = requestAnimationFrame(move);
  }
  function update() {
    paintId = 0;
    if (running || animating || !active) return;
    const y = scrollProgress();
    if (Math.abs(y - p) > .0001) {
      draw(y);
      halt();
    }
  }
  function scroll() {
    if (!paintId && !running && !animating && active) paintId = requestAnimationFrame(update);
  }
  function resize() {
    halt();
    const wasMobile = mobile;
    const wasActive = active;
    const oldSpan = scrollSpan;
    active = canScroll();
    mobile = active && portrait.matches;
    hero.classList.toggle('touchStory', mobile);
    if (wasMobile && !mobile) {
      rig.style.transform = '';
      if (step === 3) $('#caption').textContent = chapters[3][4];
    }
    scrollSpan = Math.max(1, track.offsetHeight - stage.offsetHeight);
    // Keep the part in view on phone rotation. Don't drag readers back
    // to the hero if they have already scrolled into the rest of the page.
    if (wasMobile && !active && scrollY <= oldSpan) {
      window.scrollTo(0, 0);
    } else if (mobile && step >= 0 && (!wasMobile || oldSpan !== scrollSpan)
               && scrollY <= (wasActive ? oldSpan : stage.offsetHeight)) {
      window.scrollTo(0, scrollPosition(p));
    } else if (active && !mobile && !wasActive && step >= 0 && scrollY < track.offsetHeight) {
      window.scrollTo(0, scrollPosition(chapters[step][0]));
    }
    $('#hint').hidden = !active || mobile;
    watch.hidden = still.matches;
    draw(active ? scrollProgress() : chapters[Math.max(step, 0)][0]);
    focusChapter(Math.max(0, step));
    halt();
  }
  function again() {
    halt();
    window.scrollTo(0, 0);
    draw(0);
    halt();
  }
  // Dimensions in hundredths of a millimetre. The clearance is an illustrative
  // customer requirement, independent of the fastener manufacturer's guidance.
  const groove = 3640, axis = 2750, required = 500, tolerance = 10;
  const bossPoint = pcbPoints[0].slice(8, 10);
  const profiles = [30, 40].map((size, index) => {
    const diam = size * 20;
    return {
      key: index ? 'B' : 'A', size, diam,
      pilot: size * 8,
      nominal: groove - axis - diam / 2
    };
  });
  let rule = profiles[0];
  const mm = x => (x / 100).toFixed(2).replace('.', en ? '.' : ',') + ' mm';
  const val = (id, text) => $('#' + id).textContent = text;
  function shiftModel() {
    const offset = Number($('#wgShift').value),
      nom = rule.nominal - offset,
      near = nom - tolerance * 2,
      x = 440 - nom * .60;
    const state = offset === 0 ? en ? "Initial position" : 'Ausgangslage' : (offset > 0 ? '+' : '−') + mm(Math.abs(offset));
    $('#wgShift').setAttribute('aria-valuetext', state);
    val('wgOffset', state);
    $('#wgMove').setAttribute('transform', 'translate(' + x + ' 0)');
    $('#wgDistance').setAttribute('d', 'M' + x + ' 184H440');
    val('wgNominal', (en ? 'Nominal gap ' : 'Nennabstand ') + mm(nom));
    const delta = near - required;
    val('wgFeedback', (en ? 'Minimum gap ' : 'Kleinster Abstand ') + mm(near) + '. ' +
      (delta < 0 ? (en ? 'Short by ' : 'Zur Vorgabe fehlen ') + mm(-delta) + '.' :
       en ? 'The design meets the rule.' : 'Die Vorgabe ist eingehalten.'));
  }
  function setProfile(index) {
    rule = profiles[index];
    const near = rule.nominal - 2 * tolerance;
    profiles.forEach((v, i) => {
      $('#regel' + v.key).setAttribute('aria-pressed', String(i === index));
      $('#modell' + v.key).setAttribute('opacity', i === index ? '1' : '0');
      $('#macro' + v.key).setAttribute('opacity', i === index ? '1' : '0');
    });
    val('wgBolt', '6 × DELTA PT® ' + rule.size + ' · Ø ' + rule.size / 10 + ' mm');
    val('wgDia', mm(rule.diam));
    val('wgPilot', mm(rule.pilot));
    val('wgMin', mm(required));
    val('wgTol', '±' + mm(tolerance));
    val('wgThread', 'PT ' + rule.size + (en ? ' · Boss Ø ' : ' · Dom Ø ') + rule.diam / 100 + ' mm');
    $('#domRing').setAttribute('transform', 'translate(' + bossPoint.join(' ') + ')');
    if (step === 9) inspectPart(p * 66);
    val('wgResult', mm(near) + (near < required
      ? (en ? ' · Short by ' : ' · Es fehlen ') + mm(required - near)
      : (en ? ' · Clearance OK' : ' · Abstand passt')));
    val('wgMeasure', mm(rule.nominal) + (en ? ' nominal gap' : ' Nennabstand'));
    const formula = mm(groove - axis) + ' − ' + mm(rule.diam / 2) + ' = ' + mm(rule.nominal);
    val('wgExplain', en
      ? 'From the screw axis to the groove edge, less the boss radius. ' + formula + '. Allow ' + mm(2 * tolerance) + ' for both edge tolerances.'
      : 'Vom Abstand zwischen Schraubachse und Nutkante ziehen wir den Domradius ab. ' + formula + '. Im Grenzfall kommen sich die Kanten um weitere ' + mm(2 * tolerance) + ' näher.');
    $('#wgShift').value = '0';
    shiftModel();
  }
  profiles.forEach((v, i) => listen($('#regel' + v.key), 'click', () => {
    halt();
    touched = true;
    if (step === 9 && (p < 45 / 66 || p > 47.94 / 66)) place(chapters[9][0]);
    setProfile(i);
  }));
  listen($('#wgShift'), 'input', shiftModel);
  listen($('#wgDefault'), 'click', () => {
    $('#wgShift').value = '0';
    shiftModel();
  });
  setProfile(0);
  const names = ['reqLine', 'aSys', 'aSch', 'aPcb', 'aCad', 'aTest'];
  const states = [[
    en ? 'A17 · The actuator opens and closes the flap.' : 'A17 · Der Antrieb öffnet und schließt die Klappe.',
    en ? 'The actuator follows the motion command. It has no separate fault output.' : 'Der Antrieb folgt dem Fahrbefehl. Ein eigener Störausgang ist bisher nicht vorgesehen.',
    en ? 'Nine of the ten contacts have a function. X1/A2 is reserved.' : 'Neun der zehn Kontakte haben eine Funktion. X1/A2 ist als Reserve markiert.',
    en ? 'The pad for A2 is present but unconnected.' : 'Das Lötauge für A2 ist vorhanden und unbeschaltet.',
    en ? 'The ten-pin connector fits the existing opening.' : 'Der zehnpolige Stecker passt ins Gehäusefenster.',
    en ? 'Does the flap open and close on command?' : 'Öffnet und schließt die Klappe auf Befehl?'
  ], names.map(id => $('#' + id).textContent)];
  function showFault(fault) {
    $('#normal').setAttribute('aria-pressed', String(!fault));
    $('#fault').setAttribute('aria-pressed', String(fault));
    val('lineLevel', fault ? 'A2 · LOW' : 'A2 · HIGH');
    val('lineState', fault
      ? en ? 'U1 switches Q1 on. A2 goes low and the controller reads a fault.' : 'U1 schaltet Q1 ein. Q1 zieht A2 auf Masse. Die Steuerung erkennt die Störung.'
      : en ? 'Q1 is off. A pull-up at the external controller holds A2 high.' : 'Q1 sperrt. Ein Pull-up-Widerstand an der externen Steuerung hält A2 auf High-Pegel.');
  }
  listen($('#normal'), 'click', () => showFault(false));
  listen($('#fault'), 'click', () => showFault(true));
  ['v1', 'v2'].forEach((id, j) => listen($('#' + id), 'click', () => {
    $('#signal').hidden = j === 0;
    showFault(false);
    names.forEach((n, i) => val(n, states[j][i]));
    $('#v1').setAttribute('aria-pressed', String(j === 0));
    $('#v2').setAttribute('aria-pressed', String(j === 1));
  }));
  function showDetail(n) {
    for (let j = 0; j < 4; j++) {
      $('#shot' + j).hidden = j !== n;
      $('#toolSelect' + j).setAttribute('aria-pressed', j === n ? 'true' : 'false');
    }
  }
  for (let j = 0; j < 4; j++) listen($('#toolSelect' + j), 'click', () => showDetail(j));
  function moldOpen() {
    halt();
    showDetail(0);
    $('#moldDetail').showModal();
  }
  listen($('#toolOpen'), 'click', moldOpen);
  listen($('#toRules'), 'click', () => jump(0));
  listen($('#toHousing'), 'click', () => jump(7));
  listen($('#toWerk'), 'click', () => jump(10));
  hero.classList.add('enhanced');
  dots.forEach((button, i) => listen(button, 'click', () => jump(i)));
  listen($('#next'), 'click', () => jump(step + 1));
  listen($('#previous'), 'click', () => jump(step - 1));
  $$('.jump a').forEach(a => listen(a, 'click', halt));
  listen(watch, 'click', play);
  listen($('#skipStory'), 'click', halt);
  listen($('.jump .open'), 'click', () => {
    halt();
    $('#drawing').showModal();
  });
  const zoomButton = $('.a2-zoom');
  function setZoom(on) {
    const sheet = $('#a2-print');
    sheet.classList.toggle('zoomed', on);
    attr(zoomButton, 'aria-pressed', String(on));
    zoomButton.textContent = on ? (en ? 'Fit sheet' : 'Ganzes Blatt') : (en ? 'Enlarge drawing' : 'Zeichnung vergrößern');
    sheet.scrollLeft = sheet.scrollTop = 0;
  }
  listen(zoomButton, 'click', () => setZoom(zoomButton.getAttribute('aria-pressed') !== 'true'));
  listen($('#drawing'), 'close', () => setZoom(false));
  listen($('#talk'), 'click', () => {
    halt();
    if (step === 7 || step === 8) jump(step + 1);
    else if (step === 9) $('#wgMath').showModal();
    else if (step >= 10 && step <= 12) $('#trace').showModal();
    else openLeadForm();
  });
  for (const dialog of $$('dialog')) listen(dialog, 'click', e => {
    if (e.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    }
  });
  listen(document, 'focusin', e => {
    if (!hero.contains(e.target) && running) halt();
  });
  listen(document, 'visibilitychange', () => {
    if (document.hidden) halt();
  });
  for (const evt of ['wheel', 'touchstart', 'pointerdown']) listen(window, evt, e => {
    if ((running || animating) && !watch.contains(e.target)) halt();
  }, {
    passive: true
  });
  listen(window, 'keydown', e => {
    if (!hero.contains(e.target) && e.target !== document.body) return;
    if (e.target.closest('input,textarea,select,#werk,[role=dialog]') || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', 'Escape', ' '].includes(e.key)) halt();
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || scrollY > (active ? scrollSpan + 5 : track.offsetHeight - 100)) return;
    e.preventDefault();
    jump(step + (e.key === 'ArrowRight' ? 1 : -1));
  });
  listen(window, 'scroll', scroll, {
    passive: true
  });
  let lastW = window.innerWidth;
  listen(window, 'resize', () => {
    if (!wide.matches && lastW === window.innerWidth && active === canScroll()) return;
    lastW = window.innerWidth;
    resize();
  });
  listen(still, 'change', resize);
  listen(wide, 'change', resize);
  listen(portrait, 'change', resize);
  listen(window, 'pageshow', e => {
    // The initial pageshow can arrive after hydration, mid-replay.
    if (!phone.matches || e.persisted || (!animating && !running)) resize();
  });
  // Share technical chapters without changing the normal home page
  // or interfering with the page's section links and scroll navigation.
  function openDetailLink() {
    const hash = window.location?.hash;
    if (phone.matches && (hash === '#zeichnung' || hash === '#drawing-sequence')) {
      if (!active) window.scrollTo(0, 0);
      jump(3);
      return;
    }
    // Keep previously shared bookmarks working.
    const target = hash === '#konstruktionsregeln' || hash === '#design-rules' ? 8 :
      hash === '#schraubdom' ? 9 : hash === '#a17' ? 10 :
      hash === '#stoermeldung' || hash === '#hall-sensor' ? 11 : hash === '#kontakt-a2' ? 12 : -1;
    if (target < 0) return;
    halt();
    touched = false;
    if (!active) window.scrollTo(0, 0);
    place(chapters[target][0]);
    focusChapter(target);
  }
  listen(window, 'hashchange', openDetailLink);
  resize();
  openDetailLink();
  return () => {
    disposed = true;
    halt();
    if (paintId) cancelAnimationFrame(paintId);
    clear.forEach(fn => fn());
  };
}
