import WorkshopDiagram from '@/components/visuals/WorkshopDiagram';
import { OfficeIcon } from './WorkshopIcon';
import s from './TopicPage.module.css';

export default function CopilotModules({ en, advanced = false }: { en: boolean; advanced?: boolean }) {
  const activities = [
    ['outlook', 'Outlook', advanced
      ? en ? 'Analyse an entire email thread. Identify the last agreed date and flag conflicting messages.' : 'Analysieren Sie einen langen E-Mail-Thread. Belegen Sie den letzten vereinbarten Termin und markieren Sie abweichende Aussagen.'
      : en ? 'Summarise the email thread. Which date did the customer ask for and what was promised?' : 'Fassen Sie einen E-Mail-Verlauf zusammen. Welchen Termin wünscht der Kunde, welchen haben Sie zugesagt?'],
    ['teams', en ? 'Teams and task management' : 'Teams und Aufgabenmanagement', advanced
      ? en ? 'Cross-check the transcript against the email thread. List owners, deadlines and sources. Flag missing assignments.' : 'Gleichen Sie das Teams-Transkript mit den Mails ab. Erfassen Sie Aufgaben mit Zuständigkeit, Frist und Fundstelle. Wo fehlt eine Zusage?'
      : en ? 'Read a meeting transcript with Copilot. Check who agreed to do what by when.' : 'Werten Sie mit Copilot ein kurzes Transkript aus. Prüfen Sie im Wortlaut, wer welche Aufgabe bis wann übernimmt.'],
    ['excel', 'Excel', advanced
      ? en ? 'Test a formula that detects duplicate export lines without removing valid positions.' : 'Testen Sie eine Formel, die doppelte Exportzeilen erkennt. Bleiben zwei echte Positionen desselben Auftrags erhalten?'
      : en ? 'Compare available stock against the order. Recalculate one quantity by hand.' : 'Vergleichen Sie Lagerbestand und Bestellung. Rechnen Sie eine Menge von Hand nach.'],
    ['powerpoint', 'PowerPoint', advanced
      ? en ? 'Show the verified figures in a decision slide. Separate confirmed quantities from outstanding approvals.' : 'Erstellen Sie eine Entscheidungsfolie mit geprüften Zahlen aus Excel. Trennen Sie zugesagte Mengen von offenen Freigaben.'
      : en ? 'Create a slide showing quantity, date and open question. Check it against the email.' : 'Zeigen Sie Menge, Termin und offene Frage auf einer Folie. Prüfen Sie den Text an der Kundenmail.'],
  ] as const;
  return <section className={`${s.section} ${s.split}`} id="kurs-copilot">
    <div>
      <p className={s.eyebrow}>Microsoft 365 Copilot</p>
      <h2>{advanced ? en ? 'From conflicting messages to a decision' : 'Welche Zusage gilt noch?' : en ? 'From enquiry to project update' : 'Von der Kundenmail zur Projektfolie'}</h2>
      <p>{en ? 'We select the applications and exercises in staff interviews. We can focus entirely on one task if that is where the team loses time.' : 'In den Interviews klären wir, welche Anwendungen Ihr Team nutzt. Wenn die meiste Zeit für die Suche in E-Mails draufgeht, können wir allein daran einen ganzen Vormittag arbeiten.'}</p>
      {advanced && <div id="excel" className="mt-6 scroll-mt-28">
        <h3>{en ? 'Excel with Copilot · 60 or 100 units?' : 'Excel mit Copilot · 60 oder 100 Stück?'}</h3>
        <WorkshopDiagram slug="excel" en={en}/>
        <details className="training-course-details">
          <summary>{en ? 'Check the total' : 'Summe prüfen'}<span aria-hidden="true">+</span></summary>
          <p>{en ? 'Check the line IDs. If A is a duplicate, the total is 60. Two distinct positions bring it to 100.' : 'Prüfen Sie die Positionsnummern. Ist A doppelt exportiert, sind es 60 Stück. Sind es zwei getrennte Positionen, stimmt die Summe von 100.'}</p>
        </details>
      </div>}
    </div>
    <div className={s.plateRows}>{activities.map(([app, name, task]) => (
      <div key={app}><OfficeIcon app={app}/><div><strong>{name}</strong><p>{task}</p></div></div>
    ))}</div>
  </section>;
}
