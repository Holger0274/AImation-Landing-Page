export default function PracticeExamples({ en }: { en: boolean }) {
  return (
    <section id="praxisbeispiele" aria-label={en ? "AI in design and mechatronics" : "KI in Konstruktion und Mechatronik"}>
      <div className="engineering-wrap purpose">
        <small>{en ? 'How we work with you' : 'So arbeitet AImation mit Ihnen'}</small>
        <h2>{en ? 'Does AI pay off for your ' : 'Lohnt sich KI für Ihre '}<span className="highlight">{en ? 'team?' : 'Entwicklung?'}</span></h2>
        <p>{en
          ? 'In a four-week pilot, we automate one recurring task using your design rules and company standards. We measure how much time your team saves, including review and rework.'
          : 'Im vierwöchigen Pilotprojekt automatisieren wir eine wiederkehrende Aufgabe nach Ihren Konstruktionsregeln und Werksnormen. Wir messen, wie viel Zeit Ihr Team einschließlich Prüfung und Nacharbeit spart.'}</p>
        <a href="#prozess">{en ? 'See the steps and prices ↓' : 'Ablauf und Preise ansehen ↓'}</a>
      </div>
    </section>
  );
}
