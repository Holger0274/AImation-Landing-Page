// The scene is server-rendered. This controller only owns its local controls and artwork.
import { frames, housing, pcbFrames, pcbPoints } from './frames';
/** @param {HTMLElement} hero @param {boolean} en @param {() => void} openLeadForm */
export function enableIntro(hero, en, openLeadForm) {
  const $ = s => hero.querySelector(s),
    $$ = s => Array.from(hero.querySelectorAll(s));
  const clear = [];
  function listen(o, k, f, opt) {
    o.addEventListener(k, f, opt);
    clear.push(() => o.removeEventListener(k, f, opt));
  }
  const track = $('#track'),
    part = $('#part'),
    sketch = $('#sketch'),
    spin = $('#spin'),
    paper = $('#paper'),
    comparison = $('#compare'),
    watch = $('#watch'),
    photo = $('.photo'),
    dots = $$('.flow button');
  const still = matchMedia('(prefers-reduced-motion: reduce)'),
    wide = matchMedia('(min-width:901px) and (min-height:621px)');
  const chapters = [
    [0, ...(en ? ["AI in engineering", "Production starts <span>tomorrow.</span>", "Would you release this shaft?", "Shaft W01 · 262 mm overall"] : ['KI in der Konstruktion', 'Morgen startet die <span>Fertigung.</span>', 'Würden Sie diese Welle freigeben?', 'Welle W01 · 262 mm Gesamtlänge'])],
    [.145, ...(en ? ["Sketch", "One dimension is <span>missing.</span>", "How deep should the groove be?", "Hand sketch · Dimensions in mm"] : ['Handskizze', 'Ein Maß <span>fehlt.</span>', 'Wie tief soll der Einstich sein?', 'Handskizze · Maße in mm'])],
    [.304, ...(en ? ["CAD model", "You choose the <span>dimension.</span>", "AI drafts the CAD model. We assume a groove root diameter of 48 mm.", "CAD model · Assumed Ø 48 mm"] : ['CAD-Modell', 'Sie legen das <span>Maß</span> fest.', 'Die KI erstellt den CAD-Entwurf. Am Einstichgrund nehmen wir Ø 48 mm an.', 'CAD-Modell · Ø 48 mm als Annahme'])],
    [.466, ...(en ? ["Drawing", "The <span>262 mm</span> check out.", "The drawing calls for 24 mm on each side of the groove. Does the model match?", "Drawing · Dimensions in mm"] : ['Zeichnung', 'Die <span>262 mm</span> stimmen.', 'Links und rechts vom Einstich sollen es je 24 mm sein. Stimmen beide Maße auch im CAD-Modell?', 'Sollzeichnung · Maße in mm'])],
    [.682, ...(en ? ["Geometry check", "<span>2 mm</span> too far to the right.", "Good thing the shaft is still in CAD.", "Drawing compared with STEP model"] : ['Geometrieprüfung', '<span>2 mm</span> zu weit rechts.', 'Zum Glück ist die Welle noch im CAD.', 'Zeichnung und STEP-Modell im Vergleich'])],
    [.834, ...(en ? ["Release", "Your team <span>decides.</span>", "Correct the offset in CAD. Measure runout on the machined part.", "Bearing seat Ø 53 h6 · Runout pending"] : ['Freigabe', 'Ihr Team <span>entscheidet.</span>', 'Den Versatz korrigieren Sie im CAD. Den Rundlauf messen Sie am Bauteil.', 'Lagersitz Ø 53 h6 · Rundlauf noch offen'])],
    [.977, ...(en ? ["Example", "Time left for <span>review?</span>", "We measured 25 minutes. A 90% saving would leave 17 minutes for review and rework.", "Example · Manual estimate of 7 hours"] : ['Rechenbeispiel', 'Was bleibt fürs <span>Prüfen?</span>', '25 Minuten gemessen. Für 90 % Zeitgewinn blieben noch 17 Minuten.', 'Rechenbeispiel · 7 Stunden Handarbeit geschätzt'])],
    [36 / 66, ...(en ? ["Flap actuator", "What about the <span>housing?</span>", "Your standards guide the AI from the first CAD draft.", "G01 · Flap actuator concept"] : ['Klappenantrieb', 'Und beim <span>Gehäuse?</span>', 'Ihre Werksnorm bestimmt schon im ersten CAD-Entwurf, wie die KI das Gehäuse auslegt.', 'G01 · Klappenantrieb im Konzept'])],
    [42 / 66, ...(en ? ["Example standard A", "“We use <span>M4.</span>”", "In this example, AI designs six bosses for brass inserts.", "G01 · Example standard A"] : ['Werksnorm A · Beispiel', '„Bei uns nehmen wir <span>M4.“</span>', 'Im Beispiel legt die KI sechs Schraubdome für Messingeinsätze aus.', 'G01 · Werksnorm A · Beispiel'])],
    [45.05 / 66, ...(en ? ["Two standards", "What changes with <span>M5?</span>", "The boss gets larger. Its axis moves 1.30 mm inwards in version B.", "G01 · Two illustrative standards"] : ['Zwei Werksnormen', 'Was ändert sich bei <span>M5?</span>', 'Der Dom wird größer. In Variante B rückt seine Achse 1,30 mm nach innen.', 'G01 · Zwei fiktive Werksnormen'])],
    [51 / 66, ...(en ? ["Requirement A17", "“Is the flap fully <span>closed?</span>”", "The actuator needs to report when the flap closes.", "A17 · Requirements management"] : ['Anforderung A17', '„Ist die Klappe wirklich <span>zu?“</span>', 'Der Antrieb soll melden, sobald die Klappe geschlossen ist.', 'A17 · Anforderungsmanagement'])],
    [54.5 / 66, ...(en ? ["Systems engineering", "The <span>signal</span> starts here.", "The sensor detects the end position. The electronics report it to the controller.", "A17 · Systems engineering"] : ['Systems Engineering', 'Hier entsteht das <span>Signal.</span>', 'Der Sensor erkennt die Endlage. Die Elektronik meldet sie an die Steuerung.', 'A17 · Systems Engineering'])],
    [58.6 / 66, ...(en ? ["PCB layout", "From schematic to <span>PCB.</span>", "The goal is for AI to draft the schematic and layout. Your team checks the signal path.", "A17 · PCB layout concept"] : ['Leiterplattenlayout', 'Vom Schaltplan auf die <span>Platine.</span>', 'Die KI soll Schaltplan und Layout entwerfen. Ihr Team prüft den Signalweg.', 'A17 · Leiterplattenlayout · Zielbild'])],
    [65.9 / 66, ...(en ? ["Your project", "One <span>requirement</span> changes.", "Where does that mean extra work? Let’s go through your example.", "Mechatronics · Free consultation"] : ['Ihr Projekt', 'Ein Satz im <span>Lastenheft</span> ändert sich.', 'Wo müssen Sie jetzt nacharbeiten? Gehen wir das an Ihrem Beispiel durch.', 'Mechatronik · Kostenloses Erstgespräch'])]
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
    active = true,
    animId = 0,
    animating = false;
  const desktop = () => wide.matches && !still.matches;
  const span = () => Math.max(1, track.offsetHeight - $('.stage').offsetHeight);
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = t => t * t * (3 - 2 * t);
  const phase = (a, b, n) => ease(clamp((n - a) / (b - a)));
  function show(el, value) {
    el.setAttribute('opacity', value.toFixed(3));
    el.style.visibility = value <= 0 ? 'hidden' : 'visible';
  }
  // Retain the last decoded frame when a connection cannot keep up with scrolling.
  // Each of the three tracks keeps at most two loads in flight. Drop superseded requests.
  let disposed = false;
  function player(el, urls) {
    let shown = 0,
      wanted = 0,
      busy = 0,
      next = -1;
    const loaded = new Map(),
      pending = new Set(),
      unavailable = new Set();
    const saveData = navigator.connection?.saveData;
    function load(index) {
      if (busy >= 2 || disposed || !urls[index] || pending.has(index) || loaded.has(index) || unavailable.has(index)) return;
      const img = new Image();
      busy++;
      pending.add(index);
      const done = ok => {
        pending.delete(index);
        busy--;
        if (disposed) return;
        if (!ok) unavailable.add(index);else {
          loaded.set(index, img);
          if (loaded.size > 6) loaded.delete(loaded.keys().next().value);
          if (Math.abs(wanted - index) <= Math.abs(wanted - shown) || !el.hasAttribute('href')) {
            el.setAttribute('href', urls[index]);
            shown = index;
          }
        }
        if (wanted !== shown) load(wanted);
        if (!saveData && !still.matches) load(next);
      };
      img.onload = () => done(true);
      img.onerror = () => done(false);
      img.decoding = 'async';
      img.src = urls[index];
    }
    return index => {
      next = index + (index >= wanted ? 1 : -1);
      wanted = index;
      if (loaded.has(index)) {
        el.setAttribute('href', urls[index]);
        shown = index;
      } else load(index);
      if (!saveData && !still.matches) load(next);
    };
  }
  const turn = player(spin, frames),
    rotate = player($('#gehImage'), housing),
    lift = player($('#pcbFrame'), pcbFrames);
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
  function draw(n) {
    p = clamp(n);
    let next = ends.findIndex(x => p < x);
    if (next < 0) next = 13;
    if (next !== step) {
      const entered = next !== step;
      step = next;
      const [, label, headline, desc, capt] = chapters[step];
      title.classList.toggle('tight', step >= 2);
      $('#talk').firstChild.textContent = step === 6 ? en ? "Calculate time saved " : 'Zeitgewinn berechnen ' : step === 7 || step === 8 ? en ? "Compare M4 and M5 " : 'M4 und M5 vergleichen ' : step === 9 ? en ? "Check clearance " : 'Abstand zur Dichtnut ' : step >= 10 && step <= 12 ? en ? "Trace change " : 'Änderung verfolgen ' : step === 13 ? en ? "Discuss a change " : 'Änderung besprechen ' : en ? "Free consultation " : 'Erstgespräch ';
      $('#talk').setAttribute('aria-haspopup', step >= 6 && step <= 8 ? 'false' : 'dialog');
      $('#toWerk').hidden = step >= 10 && step < 13;
      $('#toHousing').hidden = step >= 7;
      $('#toRules').hidden = step < 7;
      $('.jump .open').hidden = step >= 7;
      $('#moreTrace').hidden = step !== 13;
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
      $('#announce').textContent = step + 1 + (en ? " of 14. " : ' von 14. ') + label + '. ' + summary.textContent;
      if (entered) focusChapter(step);
      if (!still.matches && !animating && copy.animate && entered && p > 0) copy.animate([{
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
    if (step === 8 || step === 9) for (const el of $$('#werkBild image[data-src]')) {
      el.setAttribute('href', el.getAttribute('data-src'));
      el.removeAttribute('data-src');
    }
    show($('#geh'), mech || preview ? 0 : phase(33.88, 34.35, secs));
    show($('#werkBild'), preview ? 1 : 0);
    if (step === 9 && !touched) {
      const index = cursor >= 294 ? 1 : 0;
      if (rule !== profiles[index]) setProfile(index);
    }
    show($('#pcb'), mech ? 1 : 0);
    if (mech) {
      const n = Math.round(30 * clamp((secs - 49.04) / 3.4) * clamp((60.04 - secs) / 3.2));
      if (n !== pcbLast) {
        lift(n);
        pcbLast = n;
      }
      const idx = step === 12 ? 6 : 4,
        x = pcbPoints[n][idx],
        y = pcbPoints[n][idx + 1];
      show($('#pcbMark'), step === 10 ? 0 : 1);
      $('#pcbLead').setAttribute('d', 'M' + (x - 26) + ' ' + (y + 26) + ' L330 705 H52');
      $('#pcbTarget').setAttribute('cx', x);
      $('#pcbTarget').setAttribute('cy', y);
      $('#pcbLabel').textContent = [en ? "A17 · Flap closed" : 'A17 · Klappe geschlossen', 'Sensor', en ? "Signal to connector" : 'Signal zum Stecker'][step - 10];
    }
    const sketchIn = phase(.038, .136, t),
      build = phase(.175, .274, t),
      lay = phase(.314, .427, t),
      sheet = phase(.4, .443, t);
    const zoom = phase(.501, .606, t),
      compare = phase(.595, .622, t),
      inspect = phase(.728, .8, t),
      win = phase(.865, .933, t);
    const story = sketchIn * (1 - build);
    const f = Math.round(96 * phase(.192, .418, t));
    if (t < .45 && f !== last) {
      turn(f);
      last = f;
    }
    show($('#opening'), 1 - phase(.026, .09, t));
    show(sketch, story);
    sketch.setAttribute('transform', 'translate(600 ' + (460 - 30 * sketchIn - 70 * build) + ') rotate(' + (-12 + 8 * sketchIn + 4 * build) + ') scale(' + (.79 + .145 * sketchIn + .026 * build) + ') translate(-600 -430)');
    show(part, (1 - sheet) * (1 - phase(.047, .112, t) + phase(.191, .265, t)));
    const angle = -24 + 20 * sketchIn - 22 * build + 26 * lay;
    const scale = 1.205 - .25 * sketchIn + .247 * build - .202 * lay - .062 * Math.sin(lay * Math.PI);
    part.setAttribute('transform', 'translate(' + (605 - 5 * sketchIn) + ' ' + (468 - 38 * sketchIn) + ') rotate(' + angle + ') scale(' + scale + ')');
    show($('#shade'), 1 - lay);
    $('#opening').setAttribute('transform', 'translate(605 468) rotate(' + angle + ') scale(' + scale + ')');
    show(paper, sheet * (1 - compare));
    const z = 1 + 4 * zoom;
    paper.setAttribute('transform', 'translate(600 ' + (430 - 140 * zoom) + ') scale(' + z + ') translate(' + (-600 - 96 * zoom) + ' ' + (-430 + 98 * zoom) + ')');
    show($('#marks'), 1 - phase(.487, .54, t));
    show($('#projection'), .37 + .63 * zoom);
    show($('#range'), phase(.462, .491, t) * (1 - phase(.535, .582, t)));
    show(comparison, compare * (1 - phase(.722, .766, t)));
    const found = phase(.618, .653, t);
    show($('#row1'), found);
    $('#row1').setAttribute('transform', 'translate(0 ' + (508 + 52 * (1 - found)) + ')');
    show($('#offset'), phase(.646, .664, t));
    show($('#reviewLayer'), phase(.75, .791, t) * (1 - phase(.864, .903, t)));
    $('#bearing').setAttribute('transform', 'translate(0 ' + (42 * (1 - inspect) - 24 * win) + ')');
    show($('#winLayer'), phase(.888, .931, t) * (1 - phase(33.45, 34, secs)));
    $('#winLayer').setAttribute('transform', 'translate(0 ' + 35 * (1 - win) + ')');
    $('#timebar').setAttribute('transform', 'translate(76 597) scale(' + (.1 + .90 * phase(.911, .965, t)) + ' 1)');
    photo.style.transform = 'scale(' + (1.01 + .23 * sketchIn) + ') translateY(' + -2 * sketchIn + '%)';
    photo.style.opacity = (.015 + .23 * story).toFixed(3);
    const base = step === 0 ? 0 : ends[step - 1];
    dots.forEach((b, k) => b.style.setProperty('--fill', k < step ? '100%' : k > step ? '0%' : (Math.min(1, .08 + .92 * (p - base) / (ends[step] - base)) * 100).toFixed(2) + '%'));
  }
  function halt() {
    if (animating) {
      cancelAnimationFrame(animId);
      animating = false;
    }
    if (playId) cancelAnimationFrame(playId);
    playId = 0;
    running = false;
    $('#playtext').textContent = p >= .997 ? en ? "Replay" : 'Wiederholen' : p > .005 ? en ? "Resume" : 'Fortsetzen' : en ? "Play" : 'Abspielen';
    $('#playicon').setAttribute('d', 'M10 8l6 4-6 4Z');
    watch.setAttribute('aria-pressed', 'false');
  }
  function place(n) {
    if (desktop()) window.scrollTo(0, Math.round(n * span()));
    draw(n);
  }
  function tick(time) {
    if (!running) return;
    const rate = 774 / 25,
      split = .904 * rate;
    const start = fromProgress * 66;
    const sec = (start >= 34 ? start : start < 34 * .904 ? start * rate / 34 : split + (start - 34 * .904) * (34 - split) / (34 * .096)) + Math.max(0, time - fromTime) / 1000;
    const t = (sec >= 34 ? sec : sec < split ? sec * 34 / rate : 34 * (.904 + .096 * (sec - split) / (34 - split))) / 66;
    place(Math.min(1, t));
    if (t >= 1) {
      halt();
      return;
    }
    playId = requestAnimationFrame(tick);
  }
  function play() {
    if (still.matches) return;
    if (animating) halt();
    if (running) {
      halt();
      return;
    }
    if (p >= .997) place(0);
    if (!desktop() && scrollY > track.offsetHeight) window.scrollTo(0, 0);
    fromTime = performance.now();
    fromProgress = p;
    running = true;
    $('#playtext').textContent = 'Pause';
    $('#playicon').setAttribute('d', 'M9 8h2v8H9zM13 8h2v8h-2z');
    watch.setAttribute('aria-pressed', 'true');
    playId = requestAnimationFrame(tick);
  }
  function jump(k) {
    halt();
    if (k > 13) {
      again();
      return;
    }
    const j = Math.max(0, k),
      target = chapters[j][0],
      start = p;
    if (still.matches || Math.abs(start - target) < .015) {
      place(target);
      halt();
      return;
    }
    const startTime = performance.now(),
      duration = 400 + Math.min(580, Math.abs(start - target) * 1600);
    animating = true;
    function move(now) {
      if (!animating) return;
      const u = clamp((now - startTime) / duration);
      place(start + (target - start) * ease(u));
      if (u < 1) animId = requestAnimationFrame(move);else {
        animating = false;
        halt();
      }
    }
    animId = requestAnimationFrame(move);
  }
  function update() {
    paintId = 0;
    if (running || animating || !desktop()) return;
    const y = clamp(scrollY / span());
    if (Math.abs(y - p) > .0001) {
      draw(y);
      halt();
    }
  }
  function scroll() {
    if (!paintId && !running && !animating && desktop()) paintId = requestAnimationFrame(update);
  }
  function resize() {
    halt();
    const d = desktop();
    if (d !== active) {
      active = d;
      if (d && scrollY < track.offsetHeight) window.scrollTo(0, chapters[step < 0 ? 0 : step][0] * span());
    }
    $('#hint').hidden = !d;
    watch.hidden = still.matches;
    draw(d ? scrollY / span() : chapters[Math.max(step, 0)][0]);
    focusChapter(Math.max(0, step));
    halt();
  }
  function again() {
    halt();
    window.scrollTo(0, 0);
    draw(0);
    halt();
  }
  const profiles = [{
    key: 'A',
    mat: en ? "PA66-GF30 · Anthracite" : 'PA66-GF30 · Anthrazit',
    thread: 'M4',
    diam: 1220,
    min: 50,
    tol: 10,
    point: [537, 502]
  }, {
    key: 'B',
    mat: en ? "PBT-GF30 · Grey" : 'PBT-GF30 · Grau',
    thread: 'M5',
    diam: 1400,
    min: 80,
    tol: 15,
    point: [541, 496]
  }];
  let rule = profiles[0];
  const mm = x => (x / 100).toFixed(2).replace('.', en ? '.' : ',') + ' mm';
  const val = (id, text) => $('#' + id).textContent = text;
  function shiftModel() {
    const offset = Number($('#wgShift').value),
      nom = rule.min + rule.tol * 2 - offset,
      near = nom - rule.tol * 2,
      x = 440 - nom * 145;
    const state = offset === 0 ? en ? "Initial position" : 'Ausgangslage' : (offset > 0 ? '+' : '−') + mm(Math.abs(offset));
    $('#wgShift').setAttribute('aria-valuetext', state);
    val('wgOffset', state);
    $('#wgMove').setAttribute('transform', 'translate(' + x + ' 0)');
    $('#wgDistance').setAttribute('d', 'M' + x + ' 184H440');
    val('wgNominal', nom >= 0 ? (en ? "Nominal gap " : 'Nennabstand ') + mm(nom) : (en ? "Overlap " : 'Überdeckung ') + mm(-nom));
    val('wgFeedback', near < 0 ? (en ? "Worst-case overlap of " : 'Im ungünstigsten Fall überlappen sich die Konturen um ') + mm(-near) + '.' : near === 0 ? en ? "In the worst case the edges touch." : 'Im ungünstigsten Fall berühren sich die Konturen.' : (en ? "Minimum gap " : 'Kleinster Abstand ') + mm(near) + '. ' + (near < rule.min ? (en ? "Short by " : 'Es fehlen ') + mm(rule.min - near) + (en ? " against the requirement." : ' bis zur Vorgabe.') : en ? "The design meets the rule." : 'Die Vorgabe ist eingehalten.'));
  }
  function setProfile(index) {
    rule = profiles[index];
    let nominal = rule.min + 2 * rule.tol;
    const centre = 3640 - rule.diam / 2 - nominal;
    profiles.forEach((v, i) => {
      $('#regel' + v.key).setAttribute('aria-pressed', String(i === index));
      $('#modell' + v.key).setAttribute('opacity', i === index ? '1' : '0');
    });
    val('wgMat', rule.mat);
    val('wgBolt', '6 × ' + rule.thread);
    val('wgDia', mm(rule.diam));
    val('wgMin', mm(rule.min));
    val('wgTol', '±' + mm(rule.tol));
    val('wgThread', rule.thread + (en ? " · Boss Ø " : ' · Dom Ø ') + mm(rule.diam));
    $('#domRing').setAttribute('transform', 'translate(' + rule.point.join(' ') + ')');
    val('wgResult', rule.mat.split(' · ')[0] + (en ? " · Boss axis " : ' · Domachse ') + mm(centre) + (en ? " from centre" : ' ab Mitte'));
    val('wgMeasure', mm(nominal) + (en ? " nominal gap" : ' Nennabstand'));
    val('wgExplain', en ? 'In the worst case each edge shifts towards the other by ' + mm(rule.tol) + '. Add ' + mm(2 * rule.tol) + ' to the required ' + mm(rule.min) + '. Subtract the nominal gap of ' + mm(nominal) + ' and boss radius of ' + mm(rule.diam / 2) + ' from the 36.40 mm groove position to get ' + mm(centre) + '.' : 'Im ungünstigsten Fall verschiebt sich jede der beiden Kanten um ' + mm(rule.tol) + ' zur anderen hin. Zum Mindestabstand von ' + mm(rule.min) + ' kommen daher ' + mm(2 * rule.tol) + ' hinzu. Die Nutkante liegt 36,40 mm von der Mitte entfernt. Abzüglich ' + mm(nominal) + ' und ' + mm(rule.diam / 2) + ' Domradius ergibt sich das Achsmaß von ' + mm(centre) + '.');
    $('#wgShift').value = '0';
    shiftModel();
  }
  profiles.forEach((v, i) => listen($('#regel' + v.key), 'click', () => {
    halt();
    touched = true;
    if (step === 9 && p < 44.6 / 66) place(44.6 / 66);
    setProfile(i);
  }));
  listen($('#wgShift'), 'input', shiftModel);
  listen($('#wgDefault'), 'click', () => {
    $('#wgShift').value = '0';
    shiftModel();
  });
  setProfile(0);
  const names = ['reqLine', 'aSys', 'aSch', 'aPcb', 'aCad', 'aTest'];
  const states = [[en ? "A17 · The actuator opens and closes the flap." : 'A17 · Der Antrieb öffnet und schließt die Klappe.', en ? "The actuator follows the motion command." : 'Der Antrieb folgt dem Fahrbefehl.', en ? "Design the motor control and power supply." : 'Motoransteuerung und Versorgung auslegen.', en ? "Provide power and motor connections." : 'Anschlüsse für Versorgung und Motor vorsehen.', en ? "Design the housing and output shaft." : 'Gehäuse und Abtriebswelle auslegen.', en ? "Does the flap open and close on command?" : 'Öffnet und schließt die Klappe auf Befehl?'], names.map(id => $('#' + id).textContent)];
  ['v1', 'v2'].forEach((id, j) => listen($('#' + id), 'click', () => {
    $('#signal').hidden = j === 0;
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
  const lowerLink = document.getElementById('showMold');
  if (lowerLink) listen(lowerLink, 'click', moldOpen);
  listen($('#toRules'), 'click', () => jump(0));
  listen($('#toHousing'), 'click', () => jump(7));
  listen($('#toWerk'), 'click', () => jump(10));
  listen($('#moreTrace'), 'click', () => {
    halt();
    $('#trace').showModal();
  });
  hero.classList.add('enhanced');
  dots.forEach((button, i) => listen(button, 'click', () => jump(i)));
  listen($('#next'), 'click', () => jump(step + 1));
  listen($('#previous'), 'click', () => jump(step - 1));
  $$('.jump a').forEach(a => listen(a, 'click', halt));
  listen(watch, 'click', play);
  listen($('.jump .open'), 'click', () => {
    halt();
    $('#drawing').showModal();
  });
  function openCalculator(event) {
    const box = document.getElementById('zeitwert');
    if (!box) return;
    event?.preventDefault?.();
    halt();
    box.open = true;
    box.scrollIntoView({ block: 'start' });
    box.querySelector('summary').focus({ preventScroll: true });
  }
  const calculatorLink = document.querySelector('#bridge a[href="#zeitwert"]');
  if (calculatorLink) listen(calculatorLink, 'click', openCalculator);
  listen($('#talk'), 'click', () => {
    halt();
    if (step === 6) openCalculator();
    else if (step === 7 || step === 8) jump(9);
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
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || scrollY > (desktop() ? span() + 5 : track.offsetHeight - 100)) return;
    e.preventDefault();
    jump(step + (e.key === 'ArrowRight' ? 1 : -1));
  });
  listen(window, 'scroll', scroll, {
    passive: true
  });
  let lastW = window.innerWidth;
  listen(window, 'resize', () => {
    if (!desktop() && lastW === window.innerWidth) return;
    lastW = window.innerWidth;
    resize();
  });
  listen(still, 'change', resize);
  listen(wide, 'change', resize);
  listen(window, 'pageshow', resize);
  resize();
  return () => {
    disposed = true;
    halt();
    if (paintId) cancelAnimationFrame(paintId);
    clear.forEach(fn => fn());
  };
}
