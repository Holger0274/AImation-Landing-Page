import type { WorkshopTopic } from '@/lib/data/workshop-plans';
import s from './WorkshopDiagram.module.css';

function Shaft({ en }: { en: boolean }) {
  // 6 drawing units per mm. Show only the two adjoining shaft sections.
  return <figure className={s.diagram}>
    <figcaption>{en ? 'W01 · Detail · Dimensions in mm' : 'W01 · Ausschnitt · Maße in mm'}</figcaption>
    <svg role="img" aria-label={en ? 'Drawing 24 plus 24 mm. CAD 26 plus 22 mm. Both total 48 mm.' : 'Zeichnung 24 plus 24 mm. CAD 26 plus 22 mm. Beide ergeben 48 mm.'}
      viewBox="0 0 320 210" className={s.shaft}>
      {[24, 26].map((first, i) => {
        const x = 16 + first * 6;
        return <g key={first} transform={`translate(0 ${i * 103})`}>
          <text x="16" y="16">{i ? 'CAD' : en ? 'Drawing' : 'Zeichnung'}</text>
          <text x="304" y="16" textAnchor="end">48 mm</text>
          <path d={`M16 28 H${x} V36 H304 V56 H${x} V64 H16 Z`} fill="var(--surface-raised)" stroke="var(--blueprint)"/>
          <path d="M5 46 H315" stroke="var(--dim)" strokeDasharray="12 3 2 3" />
          <path d={`M16 67 V82 M${x} 60 V82 M304 59 V82 M16 77 H304`} stroke="var(--dim)" fill="none" />
          {[16, x, 304].map(point => <path key={point} d={`M${point-4} 81 l8 -8`} stroke="currentColor"/>)}
          <text x={(16 + x) / 2} y="95" textAnchor="middle">{first}</text>
          <text x={(304 + x) / 2} y="95" textAnchor="middle">{48 - first}</text>
        </g>;
      })}
      <path d="M160 28 V167" stroke="var(--blueprint)" strokeDasharray="3 3" />
      <path d="M160 131 h12 v36 h-12 Z" fill="var(--blueprint)" opacity=".32"/>
    </svg>
  </figure>;
}

function Quantities({ en }: { en: boolean }) {
  return <figure className={s.diagram}>
    <figcaption>{en ? 'Order lines · units' : 'Auftragszeilen · Stück'}</figcaption>
    {[40, 40, 20].map((value, i) => <div key={i} className={s.bar}>
      <span>{i === 2 ? 'B' : 'A'}</span>
      <span style={{ width: value / 40 * 100 + '%' }} />
      <strong>{value}</strong>
    </div>)}
  </figure>;
}

export default function WorkshopDiagram({ slug, en }: { slug: WorkshopTopic; en: boolean }) {
  if (slug === 'ki-technische-produktentwicklung') return <Shaft en={en}/>;
  if (slug === 'ki-von-anfang-an') return <figure className={s.diagram}>
    <figcaption>{en ? 'Sample chat · First message' : 'Beispielchat · Ihre erste Nachricht'}</figcaption>
    <p className="ml-6 rounded-lg bg-surface-raised p-3">{en ? 'Write a handover note. Spare parts on the left shelf. Tomorrow’s delivery is unconfirmed.' : 'Schreib eine Schichtnotiz. Ersatzteile im Regal links. Lieferung morgen noch offen.'}</p>
    <p className="mt-4 text-sm text-muted">{en ? 'Reply' : 'Antwort'}</p>
    <p className="mt-1">{en ? 'The spare parts are on the left shelf. Tomorrow’s delivery is still unconfirmed.' : 'Die Ersatzteile liegen im Regal links. Die Lieferung für morgen ist noch offen.'}</p>
  </figure>;
  if (slug === 'vibe-coding-apps-dashboards') return <figure className={s.diagram}>
    <figcaption>{en ? 'Prototype · 2 marked overdue' : 'Prototyp · 2 als überfällig markiert'}</figcaption>
    <table className="w-full text-left text-sm">
      <thead><tr><th>{en ? 'Job' : 'Auftrag'}</th><th>{en ? 'Due' : 'Frist'}</th><th>Status</th></tr></thead>
      <tbody>{[10, 11, 12].map((day, i) => <tr key={day} className="border-t border-line">
        <th scope="row" className="py-2">W0{i+1}</th><td>{en ? day+' May' : day+'. Mai'}</td>
        <td>{i === 1 ? en ? 'Done' : 'Erledigt' : en ? 'Open' : 'Offen'}</td>
      </tr>)}</tbody>
    </table>
  </figure>;
  if (slug === 'excel') return <Quantities en={en}/>;
  if (slug !== 'ki-workflows-automatisieren' && slug !== 'copilot-studio-agenten') return null;
  const agent = slug === 'copilot-studio-agenten';
  const labels = agent
    ? (en ? ['Policy covers the request?', 'Cite policy', 'Ask dispatch'] : ['Regel in der Quelle gefunden?', 'Quelle nennen', 'Versand fragen'])
    : (en ? ['Quantity unambiguous?', 'For approval', 'Ask customer'] : ['Menge eindeutig?', 'Zur Freigabe', 'Rückfrage']);
  return <figure className={s.diagram}>
    <figcaption>{agent ? (en ? 'Agent decision' : 'Prüfung im Agenten') : (en ? 'Order check' : 'Auftragsprüfung')}</figcaption>
    <div className={s.decision}>{labels[0]}</div>
    <div className={s.branches}>
      {[en ? 'Yes' : 'Ja', en ? 'No' : 'Nein'].map((answer, i) => <div key={answer}>
        <span>{answer}</span><strong>{labels[i + 1]}</strong>
      </div>)}
    </div>
  </figure>;
}
