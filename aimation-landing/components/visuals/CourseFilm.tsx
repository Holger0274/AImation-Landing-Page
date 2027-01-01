import type { WorkshopSlug } from '@/lib/data/workshops';
import SketchPlayer from './SketchPlayer';
import s from './CourseFilm.module.css';

type Scene = WorkshopSlug | 'overview' | 'handover';

// Draw in one coordinate system. Moving parts rotate on their own joints.
function Paper() {
  return <>
    <path className={s.paper} d="M5 6L68 2L91 24L94 111L7 115Z"/>
    <path d="M68 4l1 22 21-2M9 10L63 6M10 109l79-3 1-49"/>
    <path className={s.fine} d="M65 11l-9 10m10-4-10 10m10-5-7 8M87 86l-9 16m9-10-6 10"/>
    <path d="M17 25l29-2M17 42l60-2M18 60l55-2M18 78l60-2M18 93l36-1"/>
  </>;
}

function Letter() {
  return <>
    <path className={s.paper} d="M0 6L88 0 91 56 3 62Z"/>
    <path d="M1 7l45 27L87 2M4 60l29-30m24-1 32 26M5 10l40 28 34-28"/>
    <path className={s.fine} d="M14 54l8-8m-3 8 8-8m-3 8 6-7m0 7 6-7M41 54l41-2M5 18l1 27"/>
  </>;
}

function Bubble({ question = false }: { question?: boolean }) {
  return <>
    <path d="M7 56C-11 21 16 1 61 2C113 1 123 61 62 68L45 69L22 87 27 66Q14 65 7 56Z"/>
    <path className={s.fine} d="M9 28Q21 3 64 6M98 30Q104 56 67 63M15 46l6-8m-5 14 9-12m-5 17 9-12"/>
    {question ? <g className={s.question}><path d="M43 27C43 8 76 16 64 31Q52 36 53 43M53 51l1-1" strokeWidth="4"/></g>
      : [0,1,2].map(n=><circle key={n} className={s.typing} cx={36+n*16} cy="35" r="3"/>)}
  </>;
}

function Lens() {
  return <>
    <circle cx="0" cy="0" r="29" className={s.glass}/>
    <path d="M-23 16C-41-17 1-45 24-19C45 10 5 47-23 16ZM-19-6Q-15-21 1-20M19 24L41 49Q48 53 51 44L25 18ZM27 26l19 20"/>
    <path className={s.fine} d="M-15-6l6-8m0 4 5-6M23 33l9-8m-5 12 9-8"/>
  </>;
}

function Pup() {
  return <g>
    <path className={s.wag} d="M44 118C24 129 9 105 13 92C-6 106 11 141 49 130M12 108q3 13 17 18"/>
    <path className={s.paper} d="M67 64C38 77 30 134 50 137L102 137Q109 129 95 126L98 78Z"/>
    <path d="M47 132c-9-33 42-30 20-6q16-2 12 11M80 107l1 23M90 128q8 1 7 8"/>
    <path className={s.pink} strokeWidth="5" d="M59 72q17 19 42 13"/>
    <g className={s.head}>
      <path className={s.paper} d="M59 59C47 13 92 6 107 29L114 42Q143 29 135 54Q128 81 93 79Q65 78 59 59Z"/>
      <path d="M66 31Q53 5 35 33C31 51 14 68 39 76Q62 87 68 45M73 24q-7-15 2-17l5 8q5-15 12-10M88 58q18 17 42 5M91 52q-5 2-6 10M107 67q-5 16-13-3"/>
      <path className={s.fine} d="M57 28Q51 56 32 62M61 36Q43 73 32 66M60 46Q43 77 36 70M61 54L47 72M60 61l-7 9M76 66l8 6M77 62l12 10"/>
      <path fill="currentColor" d="M123 40Q145 29 137 47Q132 56 123 40Z"/>
      <circle className={s.eye} cx="99" cy="36" r="3" fill="currentColor"/>
      <path d="M91 29q4-6 10-3"/>
    </g>
    <g className={s.arm}>
      <g transform="translate(176 57) scale(-.91 .91)"><Lens/></g>
      <path className={s.paper} d="M79 91q12 18 42 3c-1-12 11-11 14-9q14-2 10 7q7 8-1 14q-1 9-15 5q-32 22-53-4"/>
      <path d="M135 85l-2 10m12-3-7 7M130 112l-6-10"/>
    </g>
    <path className={s.fine} d="M19 140q84-5 113 1M37 144l58 1M50 95l10-13m-11 19 14-17m-11 20 9-11"/>
  </g>;
}

function Lock() {
  return <>
    <g className={s.shackle}><path d="M21 57L20 30C19-7 76-5 75 29L75 55M30 55V31C30 5 66 8 66 31L65 52"/></g>
    <path className={s.paper} d="M6 48Q40 44 89 47L88 108 7 110Z"/>
    <path d="M11 53l72-2M11 57l1 48 69-2"/>
    <path className={s.fine} d="M18 80l11-19m-11 27 15-24M18 96l18-29m-12 31 10-17m40-6 7-11m-9 24 9-15m-13 25 12-16"/>
    <path className={s.pink} d="M43 81C19 61 75 54 54 80L56 93 42 94Z"/>
    <path className={s.flash} d="M86 29l13-10M92 38l18-2M83 17l4-13"/>
  </>;
}

function Pad() {
  return <>
    <path className={s.paper} d="M5 10L104 12L103 122 3 119Z"/>
    <path d="M12 17l85 1-1 96-85-2ZM34 8Q53-3 75 8L74 22H34Z"/>
    {[0,1,2].map(n=><g key={n} transform={'translate(21 '+(34+n*27)+')'}>
      <path d="M0 0h14v14H0ZM24 3h39M24 10h25"/>
      <path className={s.tick} d="M1 5l6 6L19-5"/>
    </g>)}
  </>;
}

function Timer() {
  return <>
    <path d="M8 75C-4 3 101 0 103 64C104 126 21 131 8 75ZM48 15L47 4 65 3 64 17M39 4h35M17 28L8 16l-7 8 10 10"/>
    <circle cx="55" cy="66" r="42"/>
    {Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 55 66)'} d="M55 29v5"/>)}
    <path className={s.hand} d="M55 39v36M50 67h10"/>
  </>;
}

function Gear() {
  return <g className={s.gear}>
    {Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+i*36+')'} d="M-9-31L-8-42H8L9-31 13-29"/> )}
    <circle r="26"/><circle r="12"/><path className={s.fine} d="M-20 1l14-21m14 39 13-20m-7 16 5-7M-19-7l7-10"/>
  </g>;
}

function Route() {
  return <g>
    <path className={s.fine} strokeDasharray="4 6" d="M144 89Q202 35 275 78T356 78"/>
    <g className={s.flight}>
      <path className={s.plane} d="M-24-11L21 0-23 15-13 1Z"/>
      <path d="M-13 1L11 0M-30-4l-19 2m25 8-16 4"/>
    </g>
  </g>;
}

function Gauge() {
  return <g>
    <path d="M56 77L119 76V66H277V86H352V114H277V134H119V122H56Z"/>
    <path d="M119 77v45M277 86v28M69 84h46m9-11 149 1m11 18h63"/>
    <path className={s.fine} d="M35 100h343" strokeDasharray="21 4 3 4"/>
    {Array.from({length:20},(_,i)=><path className={s.fine} key={i} d={'M'+(127+i*7)+' 129l6-11'}/>)}
    <path className={s.paper} d="M94 30L413 29V51L118 53V74L96 64Z"/>
    {Array.from({length:40},(_,i)=><path key={i} d={'M'+(125+i*7)+' 31v'+(i%5===0?12:6)}/>)}
    <g className={s.slide}>
      <path className={s.paper} d="M277 18h87v40h-60l-3 15-23 10Z"/>
      <path d="M286 26h43v23h-43zM339 27v18m6-18v18m6-18v18"/>
      <path className={s.pink} d="M294 40l6-6 7 6 8-7 8 5M278 81V133"/>
    </g>
    <path className={s.pink} d="M120 144h156M126 139l-7 5 7 4M270 139l7 5-7 4"/>
  </g>;
}

function Screen({ chart=false }: {chart?:boolean}) {
  return <>
    <path className={s.paper} d="M0 0L144 2L146 96 1 98ZM62 98l-4 14-21 4 78 1-25-6-4-13"/>
    <path d="M7 6L137 8V83L8 85ZM12 19h119M17 13h1m6 0h1m6 0h1"/>
    {chart ? <g>{[20,40,26,47,38].map((h,i)=><path key={i} className={s.bar} d={'M'+(21+22*i)+' 74v-'+h+'h11v'+h+'Z'}/>)}</g>
      : <><path d="M18 34l107-2M18 47h108M18 61l107-1M17 73h109M51 25l2 54M92 24l-1 54"/>
        <path className={s.scan} d="M14 30L131 29"/></>}
  </>;
}

function SceneDrawing({ course }: {course:Scene}) {
  switch(course) {
    case 'ki-von-anfang-an': return <>
      <g transform="translate(230 16) rotate(4 46 58)"><Paper/><path className={s.redact} d="M14 42L81 40M16 79L80 76"/></g>
      <g transform="translate(33 3)"><Pup/></g>
      <g transform="translate(350 25) scale(.93)"><Lock/></g>
    </>;
    case 'ki-technische-produktentwicklung': return <Gauge/>;
    case 'ki-im-buero': return <>
      <g transform="translate(37 34)"><Bubble/></g><Route/>
      <g transform="translate(343 13) rotate(5)"><Paper/></g>
      <g className={s.inspect}><Lens/></g>
    </>;
    case 'microsoft-365-copilot': return <>
      <g transform="translate(27 37) rotate(-12)"><Letter/></g>
      <g transform="translate(49 49)"><Letter/></g>
      <g transform="translate(70 69) rotate(7)"><Letter/></g><Route/>
      <g transform="translate(340 15)"><Pad/></g>
    </>;
    case 'copilot-fortgeschrittene': return <>
      <g transform="translate(28 17) rotate(-4)"><Paper/></g>
      <g transform="translate(76 76) rotate(4) scale(.83)"><Letter/></g>
      <g transform="translate(196 34)"><Bubble question/></g>
      <g transform="translate(353 18)"><Paper/><path className={s.ring} d="M13 68C-9 37 88 47 83 63Q81 78 14 67L8 59"/></g>
      <path className={s.fine} d="M145 60h40m128 0h28" strokeDasharray="5 6"/>
    </>;
    case 'eu-ai-act-datenschutz': return <>
      <g transform="translate(45 18)"><Paper/><path className={s.redact} d="M14 42L81 40M16 79L80 76"/></g>
      <g transform="translate(189 23)"><Lock/></g>
      <g transform="translate(340 16)"><Pad/></g>
    </>;
    case 'ki-fuer-fuehrungskraefte': return <>
      <g transform="translate(28 16)"><Pad/></g><g transform="translate(186 17)"><Timer/></g>
      <g transform="translate(343 15) rotate(5)"><Paper/></g>
      <path className={s.pink} d="M149 80h29m-19-9-11 9 10 8M301 80h24m-11-9 12 9-11 8"/>
    </>;
    case 'ki-workflows-automatisieren': return <>
      <g transform="translate(34 49)"><Letter/></g><path strokeDasharray="5 6" d="M133 79h42M303 79h32"/>
      <g transform="translate(218 61)"><Gear/></g>
      <g transform="translate(267 101) scale(-.74 .74)"><Gear/></g>
      <g transform="translate(344 32)"><Bubble question/></g>
    </>;
    case 'copilot-studio-agenten': return <>
      <g transform="translate(18 32)"><Bubble question/></g>
      <g transform="translate(182 28) rotate(-8)"><Paper/></g>
      <g transform="translate(207 15) rotate(3)"><Paper/></g>
      <g transform="translate(349 41)"><Bubble/></g>
      <g transform="translate(-116)"><g className={s.inspect}><Lens/></g></g>
    </>;
    case 'vibe-coding-apps-dashboards': return <>
      <g transform="translate(10 21)"><Screen/></g>
      <path className={s.pink} d="M183 78h110m-20-15 21 15-21 13"/>
      <g transform="translate(323 21)"><Screen chart/></g>
    </>;
    case 'handover': return <>
      <g transform="translate(21 20)"><GearInMachine/></g>
      <path className={s.fine} d="M173 82h134" strokeDasharray="7 6"/>
      <g transform="translate(218 32)"><Bubble question/></g>
      <g transform="translate(350 15)"><Pad/></g>
    </>;
    case 'overview': return <>
      <g transform="translate(6 6) scale(.94)"><Pup/></g>
      <g transform="translate(220 23)"><Bubble/></g>
      <g transform="translate(349 14) rotate(3)"><Pad/></g>
    </>;
  }
}

function GearInMachine() {
  return <>
    <path d="M4 13L145 9 147 109 7 111ZM13 21l94-3 2 82-95 2ZM117 22h20v42h-20Z"/>
    <path className={s.pink} d="M124 32h6m-6 10h6m-6 10h6"/>
    <g transform="translate(60 60) scale(.82)"><Gear/></g>
  </>;
}

const descriptions: Record<Scene,[string,string]> = {
  'ki-von-anfang-an': ['Ein Hund prüft eine Notiz mit der Lupe. Private Angaben werden verdeckt.', 'A dog inspects a note. Private details are covered.'],
  'ki-im-buero': ['Aus einer Chatnachricht entsteht ein Entwurf, den Sie prüfen.', 'A chat produces a draft for review.'],
  'ki-technische-produktentwicklung': ['Ein Messschieber fährt an den Absatz einer Welle.', 'A caliper moves to a shaft shoulder.'],
  'microsoft-365-copilot': ['Aus einem Mailverlauf entsteht eine Aufgabenliste.', 'An email thread becomes a task list.'],
  'copilot-fortgeschrittene': ['Ein Widerspruch zwischen Mail und Protokoll wird markiert.', 'A conflict between email and minutes is marked.'],
  'eu-ai-act-datenschutz': ['Vertrauliche Angaben werden vor der Übergabe abgedeckt.', 'Confidential details are covered before handover.'],
  'ki-fuer-fuehrungskraefte': ['Eine Stoppuhr vergleicht den Aufwand für zwei Aufgaben.', 'A stopwatch compares two tasks.'],
  'ki-workflows-automatisieren': ['Die Bearbeitung einer Mail hält für eine Rückfrage an.', 'An email workflow pauses for a question.'],
  'copilot-studio-agenten': ['Eine Lupe sucht die Quelle für eine Antwort.', 'A lens searches for a source.'],
  'vibe-coding-apps-dashboards': ['Aus einer Tabelle entsteht ein Dashboard.', 'A spreadsheet becomes a dashboard.'],
  handover: ['Welche Prüfaufträge stehen bei der Übergabe noch aus?', 'Which inspections are still pending?'],
  overview: ['Im Gespräch sammeln wir Aufgaben für die Schulung.', 'We collect training tasks in an interview.'],
};

export default function CourseFilm({course, en}: {course:Scene; en:boolean}) {
  return <SketchPlayer en={en} label={descriptions[course][en ? 1 : 0]}><SceneDrawing course={course}/></SketchPlayer>;
}
