export default function PracticeExamples({ en }: { en: boolean }) {
  return (
    <section id="praxisbeispiele" aria-label={en ? "AI in design and mechatronics" : "KI in Konstruktion und Mechatronik"}>
      <div className="engineering-wrap proofgrid">
        <div className="purpose">
          <small>{en ? "How we work with you" : "So arbeitet AImation mit Ihnen"}</small>
          <h2>{en ? "Does AI pay off for your " : "Lohnt sich KI für Ihre "}<span className="highlight">{en ? "team?" : "Entwicklung?"}</span></h2>
          <p>{en ? "We connect AI to your engineering tools to draft designs to your standards and check dimensions. We test one recurring task with your team in a four-week pilot. We compare time and errors with your current workflow, including review and corrections. The test report helps you decide whether the time saved justifies the cost." : "Wir binden KI in Ihre Entwicklungswerkzeuge ein. Sie erstellt Entwürfe nach Ihren Werksnormen und prüft Maße, bevor Fehler teuer werden. Im vierwöchigen Pilotprojekt automatisieren wir mit Ihrem Team eine Aufgabe, etwa den Vergleich von Zeichnung und CAD-Modell. Wir messen den Aufwand bis zur Freigabe, einschließlich Prüfung und Nacharbeit. So sehen Sie, ob sich der Einsatz rechnet."}</p>
          <a href="#prozess">{en ? "See the steps and prices ↓" : "Ablauf und Preise ansehen ↓"}</a>
        </div>
        <article>
          <small>{en ? "Shaft · In-house CAD test" : "Welle · Eigener CAD-Test"}</small>
          <h2>{en ? "The length is right. The " : "Die Gesamtlänge stimmt. Der "}<span className="highlight">{en ? "groove" : "Einstich"}</span>{en ? " is misplaced." : " sitzt falsch."}</h2>
          <p>{en ? "Two sections of the shaft were off by the same amount in opposite directions. A rule checked each section against the drawing and caught the error before machining." : "Ein Absatz war zu lang, der andere um denselben Betrag zu kurz. Eine Prüfregel verglich jeden Absatz mit der Zeichnung. So fiel der Fehler auf, bevor die Welle auf der Drehmaschine lag."}</p>
          <a href="#wellentest">{en ? "See the test results and times ↓" : "Messwerte und Zeitversuch ansehen ↓"}</a>
        </article>
        <article>
          <small>{en ? "Flap actuator · Design concept" : "Klappenantrieb · Konzept"}</small>
          <h2>{en ? "A new signal can change the " : "Ein neues Signal verändert das "}<span className="highlight">{en ? "housing." : "Gehäuse."}</span></h2>
          <p>{en ? "The customer needs to know when the flap is closed. Adding a sensor affects the circuit board, connector and housing. Checking these interfaces together can prevent changes to the mould." : "Der Kunde will wissen, ob die Klappe geschlossen ist. Ein zusätzlicher Sensor betrifft Platine, Stecker und Gehäuse. Wer die Schnittstellen vor der Bestellung prüft, kann sich einen teuren Umbau des Spritzgusswerkzeugs sparen."}</p>
          <button id="showMold" type="button" aria-haspopup="dialog">{en ? "How the connector opening is moulded ↗" : "Steckerfenster im Spritzguss ansehen ↗"}</button>
        </article>
      </div>
    </section>
  );
}
