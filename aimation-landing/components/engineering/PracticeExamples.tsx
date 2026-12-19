export default function PracticeExamples({ en }: { en: boolean }) {
  return (
    <section id="praxisbeispiele" aria-label={en ? "AI in design and mechatronics" : "KI in Konstruktion und Mechatronik"}>
      <div className="engineering-wrap purpose">
        <small>{en ? 'How we work with you' : 'So arbeitet AImation mit Ihnen'}</small>
        <h2>{en ? 'Does AI pay off for your ' : 'Lohnt sich KI für Ihre '}<span className="highlight">{en ? 'team?' : 'Entwicklung?'}</span></h2>
        <p>{en
          ? 'We automate one recurring task in your engineering tools, using your own standards. Over four weeks, we measure how much time your team saves, including review and rework.'
          : 'Wir automatisieren eine wiederkehrende Aufgabe in Ihren Entwicklungswerkzeugen nach Ihren Werksnormen. Im vierwöchigen Pilotprojekt messen wir, wie viel Zeit Sie einschließlich Prüfung und Nacharbeit sparen.'}</p>
        <a href="#prozess">{en ? 'See the steps and prices ↓' : 'Ablauf und Preise ansehen ↓'}</a>
      </div>
    </section>
  );
}
