import { germanDate } from '@/lib/seo/content-dates';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GermanOnlyNotice from '@/components/GermanOnlyNotice';
import { BlogPostingSchema, BreadcrumbSchema } from '@/components/StructuredData';
import { pageMetadata, SITE_URL } from '@/lib/seo/metadata';
import { PLANT_LAYOUT_ARTICLE as article } from '@/lib/data/plant-layout-article';
import styles from './article.module.css';

export const dynamic = 'force-static';
const path = `/blog/${article.slug}`;
const image = `${SITE_URL}/images/blog/${article.slug}/anlage.webp`;
const base = pageMetadata(path, 'de', 'Vom R&I-Schema zur 3D-Aufstellung im Anlagenbau | AImation', article.description);
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, type: 'article', publishedTime: article.date, authors: [`${SITE_URL}/facts/holger-peschke`], images: [{ url: image, width: 1440, height: 810, alt: '3D-Aufstellung mit zwei Pumpen und zwei Behältern' }] },
  twitter: { ...base.twitter, images: [image] },
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === 'en') return <GermanOnlyNotice namespace="enBlogNotice" href={path} />;
  return <>
    <BlogPostingSchema headline={article.title} description={article.description} datePublished={article.date} url={path} image={image} siteUrl={SITE_URL} />
    <BreadcrumbSchema items={[{ name: 'Startseite', url: '/' }, { name: 'Blog', url: '/blog' }, { name: article.title, url: path }]} />
    <Header />
    <main id="main-content" className={styles.page}>
      <article>
        <header className={`${styles.wrap} ${styles.hero}`}>
          <nav aria-label="Brotkrumennavigation">
            <a href="/blog">Blog</a> / Anlagenplanung</nav>
          <h1>{article.title}</h1>
          <p className={styles.lead}>Im Film stehen zwei Pumpen nebeneinander. Für diesen Artikel habe ich den Motor von P01A herausgegriffen und zwei Rohrführungen skizziert. Bei der kürzeren läuft das Rohr direkt hinter dem Motor vorbei. Die Pumpe passt an ihren Platz. Beim ersten Motorwechsel müsste der Monteur allerdings die Leitung ausbauen. Das würde ich gern wissen, bevor die Rohrleitung bestellt ist.</p>
          <p className={styles.meta}>Von <a rel="author" href="/facts/holger-peschke">Holger Peschke</a> · Fachartikel mit Video · <time dateTime={article.date}>Veröffentlicht am {germanDate(article.date)}</time>
          </p>
        </header>
        <figure className={`${styles.wrap} ${styles.cover}`}>
          <img src="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/anlage.webp" width="1440" height="810" alt="3D-Aufstellung aus dem AImation-Film: zwei erhöhte Behälter, zwei Pumpen und eine am Boden geführte Rücklaufleitung." />
          <figcaption>Eine mögliche Aufstellung aus meinem R&amp;I-Film. Die Hallenmaße sind für das Beispiel angenommen. <a href="/videos/ri-schema-zur-3d-anlage?t=81#video">Die Aufstellung im Film ansehen · 1:21</a>
          </figcaption>
        </figure>
        <div className={`${styles.wrap} ${styles.layout}`}>
          <nav className={styles.contents} aria-label="Inhalt">
            <b>Im Artikel</b>
            <a href="#schema">Das R&amp;I-Schema</a>
            <a href="#ortstermin">Skizze vor Ort</a>
            <a href="#regel">Die CAD-Regel</a>
            <a href="#vergleich">Zwei Varianten</a>
            <a href="#zeichnung">Die Zeichnung</a>
            <a href="#uebertragen">Weitere Anlagen</a>
            <a href="#fragen">Praxisfragen</a>
          </nav>
          <div className={styles.prose}>
            <section id="schema">
              <h2>Was das R&amp;I-Schema über die Aufstellung verrät</h2>
              <p>Im Rohrleitungs- und Instrumentenfließschema (R&amp;I-Schema) kann ich vom Behälter aus die Leitung bis zur Pumpe verfolgen. Ich sehe, wo die Armatur sitzt und an welcher Stelle der Füllstand gemessen wird. Für die Aufstellung fehlen mir noch Angaben aus der Halle. An welcher Wand kommt das Kühlwasser an? Wie viel Platz bleibt zwischen Pumpenfundament und vorhandener Trasse?</p>
              <p>Das erste 3D-Modell im Film übernimmt die Anordnung aus dem Schema. Es enthält 73 Bauteile, daraus stammt auch die erste Stückliste. Für die Beispielhalle habe ich eine andere Aufstellung gewählt. Die Behälter stehen erhöht, die beiden Pumpen nebeneinander. Das Kühlwasser kommt von der Wand. Der Anschluss versorgt weiterhin dieselbe Anlage, aber für den neuen Leitungsweg muss ich Rohrlängen und Bögen noch einmal zählen.</p>
              <figure className={styles.picture}>
                <img src="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/schema.webp" loading="lazy" width="1440" height="810" alt="Ausgangsschema aus dem Film mit den Verbindungen zwischen Behältern, Pumpen und Messstellen." />
                <figcaption>Im Schema folgen Sie der Verbindung. Im Modell können Sie zusätzlich nachsehen, ob neben der Pumpe Platz für den Ausbau bleibt. <a href="/videos/ri-schema-zur-3d-anlage?t=18#video">Vom Schema zum Modell · 0:18</a>
                </figcaption>
              </figure>
            </section>
            <section id="ortstermin">
              <h2>Was auf die Skizze vom Ortstermin gehört</h2>
              <p>Auf meine Skizze kommt zuerst eine Ecke, die sich später in der Halle wiederfinden lässt. In der Zeichnung unten heißt sie A. Von dieser Ecke bis zur Achse des Kühlwasseranschlusses sind als Beispiel 2&nbsp;400&nbsp;mm eingetragen, entlang der Wand gemessen. Wenn mehrere Stutzen aus derselben Wand kommen, lohnt sich ein Foto, auf dem genau dieser Anschluss markiert ist.</p>
              <figure className={`${styles.picture} ${styles.field}`}>
                <a href="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/baustellenskizze.svg" aria-label="Baustellenskizze vergrößern">
                  <img src="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/baustellenskizze.svg" loading="lazy" width="640" height="455" alt="Beispielskizze: 2 400 Millimeter von Bezugsecke A bis zur Anschlussachse, Anschlusshöhe offen, Ausbaufläche rechts vom Motor schraffiert." />
                </a>
                <figcaption>Der Pfeil hinter dem Motor zeigt die Ausbaurichtung. Wie weit der Freiraum reichen muss, klärt die Instandhaltung anhand der Pumpenunterlagen.</figcaption>
              </figure>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Beim Rundgang</th>
                      <th scope="col">Was die Konstruktion anschließend braucht</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Raum und Bestand</td>
                      <td>Bezugsecke, Bodenhöhe, Stützen, Unterzüge und vorhandene Trassen. Auch die Höhe unter dem niedrigsten Hindernis aufnehmen.</td>
                    </tr>
                    <tr>
                      <td>Anschlüsse</td>
                      <td>Kennzeichen, Achslage, Höhe und Anschlussrichtung. Planstand oder Foto dazuschreiben. Ungeprüfte Bestandsmaße als solche kennzeichnen.</td>
                    </tr>
                    <tr>
                      <td>Einbringung</td>
                      <td>Toröffnung, Engstelle und Transportweg bis zum Einbauplatz. Eine Baugruppe kann auf ihr Fundament passen und an der letzten Kurve davor hängen bleiben.</td>
                    </tr>
                    <tr>
                      <td>Bedienung und Service</td>
                      <td>Mit dem Betrieb den Handgriff durchgehen. Wer dreht das Ventil? Welches Teil wird herausgezogen? Wo stehen dabei Mensch, Werkzeug und Hebemittel?</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className={styles.afterTable}>Für den Wandanschluss fehlt in der Skizze noch die Höhe über Fertigfußboden. Die würde ich direkt am Stutzen als offen eintragen und mit dem Kollegen vor Ort klären, wer nachmisst. Bis dahin kann ich die Pumpen anders anordnen. Das Rohrstück bis zum Anschluss würde ich noch nicht zur Fertigung geben.</p>
            </section>
            <section id="regel">
              <h2>Wie aus Betriebserfahrung eine CAD-Regel wird</h2>
              <p>Für den Konstrukteur kann „zugänglich“ heißen, dass er mit dem Schlüssel an die Fußschrauben kommt. Wer den Motor wechselt, braucht Platz für den ganzen Motor. Bevor ich dafür eine Regel ins CAD einbaue, lasse ich mir von der Instandhaltung die Ausbaurichtung zeigen. Für P01A könnte die Vorgabe dann so lauten:</p>
              <blockquote>„Am Motor von P01A bleibt in Ausbaurichtung der vereinbarte Raum frei. Eine dauerhaft montierte Leitung darf diesen Raum nicht schneiden.“</blockquote>
              <p>Wie groß der freie Raum sein muss, entnimmt Ihr Team den Unterlagen zur Pumpe und dem vorgesehenen Ausbauablauf. Dazu gehört auch das Werkzeug, wenn es beim Lösen oder Herausziehen über den Motor hinausragt. Eine Zahl aus einer anderen Pumpenbaureihe würde ich dafür nicht übernehmen.</p>
              <p>Im CAD lässt sich dieser Platz als einfacher Körper hinter dem Motor einzeichnen. Ich richte ihn an der Motorachse aus und verknüpfe ihn mit der Pumpe. Verschiebe oder drehe ich P01A, bewegt sich der Körper mit. Das Regelwerk prüft, ob ein Rohr in diesen Raum ragt. Bei unverändertem Modell und denselben Regeln kommt derselbe Befund heraus. Fehlt das Ausbaumaß, bleibt dieser Prüfpunkt offen. Im Protokoll stehen Pumpentyp und Herkunft des Maßes, damit später klar ist, worauf die Prüfung beruht.</p>
            </section>
            <section id="vergleich">
              <h2>Gleiche Pumpe, anderer Leitungsverlauf</h2>
              <p>In beiden Skizzen sitzen die Leitungsenden an derselben Stelle. Die Schraffur zeigt, wohin der Motor beim Ausbau gezogen wird. Rohr und Motor liegen in diesem Beispiel auf gleicher Höhe.</p>
              <div className={styles.pair}>
                <figure>
                  <a href="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/variante-a.svg">
                    <img src="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/variante-a.svg" alt="Variante A: Eine gerade Rohrleitung quert den schraffierten Ausbauweg hinter dem Motor." width="490" height="244" loading="lazy" />
                  </a>
                  <figcaption>Die gerade Leitung versperrt den Ausbauweg.</figcaption>
                </figure>
                <figure>
                  <a href="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/variante-b.svg">
                    <img src="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/variante-b.svg" alt="Variante B: Die Leitung umgeht den schraffierten Raum mit einem seitlichen Versatz." width="490" height="244" loading="lazy" />
                  </a>
                  <figcaption>Mit dem Versatz lässt sich der Motor herausziehen. Die Leitung wird dafür länger.</figcaption>
                </figure>
              </div>
              <p>Für den Motorwechsel ist B die bessere der beiden Varianten. Die Rohrleitungsplanung hat damit etwas mehr Arbeit. Sie muss die zusätzlichen Bögen beim Druckverlust berücksichtigen und klären, wo die versetzte Leitung abgestützt wird. Bevor ich den Versatz zeichne, würde ich noch eine Möglichkeit mit der Montage durchgehen: Lässt sich die Pumpe so drehen, dass die kurze Leitung bleiben kann?</p>
              <p>Läge das Rohr einen Meter höher, sähe die Draufsicht genauso aus. Für den Motor könnte der Platz dann reichen. Ob auch das Hebezeug daran vorbeikommt, sieht man erst im Schnitt oder am 3D-Modell.</p>
            </section>
            <section id="zeichnung">
              <h2>Welches Maß kommt auf der Baustelle an?</h2>
              <p>Im Film ist die Montage in sechs Bauabschnitte aufgeteilt. Die Aufstellungszeichnung zeigt anschließend, wo die Aggregate stehen und von welchen Punkten aus ihre Lage bemaßt ist. Rückt P01A bei einer Änderung ein Stück zur Seite, muss das neue Maß auch bei dem Kollegen ankommen, der die Position auf dem Fundament anzeichnet. Vor der Ausgabe an die Baustelle gleiche ich den Änderungsstand von Zeichnung, Rohrliste und Montageunterlagen ab.</p>
              <figure className={styles.picture}>
                <a href="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/aufstellungszeichnung.webp">
                  <img src="/images/blog/baustellenskizze-ri-schema-3d-anlagenaufstellung/aufstellungszeichnung.webp" loading="lazy" width="1800" height="1272" alt="Aufstellungszeichnung des Filmbeispiels mit mehreren Ansichten der Anlage, Bemaßung und räumlicher Darstellung." />
                </a>
                <figcaption>Die Zeichnung gehört zur Beispielanlage mit angenommenen Hallenmaßen. Zum Lesen der Einzelheiten das Bild öffnen. <a href="/videos/ri-schema-zur-3d-anlage?t=122#video">Aufstellungszeichnung im Film · 2:02</a>
                </figcaption>
              </figure>
              <p>Vor der Freigabe lege ich Aufmaß, Modell und Zeichnung nebeneinander. Beim Kühlwasseranschluss aus der Skizze würde ich das nachgetragene Höhenmaß bis in die Zeichnung verfolgen. Dann bleibt eine Frage für die Montage: Kommt man mit dem Maßband an die Bezugsecke A noch heran, wenn der erste Behälter steht?</p>
            </section>
            <section id="uebertragen">
              <h2>Beim Wärmetauscher liegt der Engpass woanders</h2>
              <p>Bei einem Wärmetauscher mit ausziehbarem Rohrbündel würde ich beim Rundgang vor die Stirnseite schauen. Was steht dort in Ausziehrichtung? Bei einem Filter mit Wechsel von oben interessiert mich der Abstand zum nächsten Unterzug. Für ein vormontiertes Skid laufe ich den Weg vom Hallentor bis zum Fundament ab. Die engste Stelle kann schon die Kurve hinter dem Tor sein.</p>
              <p>Wenn Sie das an Ihrer Anlage ausprobieren möchten, genügt für den Einstieg ein Pumpenplatz. Bringen Sie den Ausschnitt aus dem R&amp;I-Schema und Ihre Skizze vom Ortstermin mit. Ihre Monteure wissen, welches Teil sie in welche Richtung ausbauen. Sie legen fest, wie viel Platz dafür frei bleiben muss. Ich baue diese Regel ins CAD ein. Dann schauen wir an Ihrer Rohrführung nach, wo es eng wird.</p>
              <a className={styles.jump} href="/#kontakt">Eine eigene Planungsregel besprechen →</a>
            </section>
            <section id="fragen">
              <h2>Fragen aus der Anlagenplanung</h2>
              <details open>
                <summary>Reicht eine Handy-Skizze für den ersten 3D-Entwurf?</summary>
                <p>Für einen Variantenvergleich kann sie reichen, wenn Bezugspunkt, Hauptmaße und feste Anschlüsse erkennbar sind. Markieren Sie geschätzte Maße direkt in der Skizze. Vor der Freigabe müssen die für den Einbau entscheidenden Maße geklärt sein.</p>
              </details>
              <details>
                <summary>Was passiert, wenn sich vor Ort ein Anschluss verschiebt?</summary>
                <p>Tragen Sie die neue Lage mit Datum und Bezugspunkt ins Aufmaß ein. Prüfen Sie danach die angeschlossenen Leitungen und die reservierten Freiräume im Modell. Wer draußen nach Zeichnung arbeitet, braucht das Blatt mit dem geänderten Maß.</p>
              </details>
              <details>
                <summary>Wer entscheidet über eine Ausnahme von der Regel?</summary>
                <p>Das entscheidet der fachlich Verantwortliche für die Änderung. Im Fall P01A sollte die Instandhaltung mit am Tisch sitzen. Muss beim Motorwechsel künftig ein Rohrstück ausgebaut werden, gehört dieser zusätzliche Schritt auch in die Wartungsunterlagen.</p>
              </details>
            </section>
            <section className={styles.small}>
              <h2>Zum Film und zu den Skizzen</h2>
              <p>Modell, Montagefolge und Aufstellungszeichnung stammen aus meinem Film. Die Baustellenskizze und die zwei Varianten am Motor habe ich für diesen Beitrag ergänzt. Das eingezeichnete Wandmaß ist ein Beispielwert.</p>
              <ul>
                <li>
                  <a href="/videos/ri-schema-zur-3d-anlage">Originalfilm „Vom R&amp;I-Schema zur Anlagenaufstellung in 3D“ · 2:24 Minuten</a>
                </li>
                <li>
                  <a href="https://dexpi.org/specifications/">DEXPI-Spezifikationen zum Austausch von Anlagen- und R&amp;I-Daten</a>
                </li>
                <li>
                  <a href="/blog/cad-am-handy-workstation">Weiterlesen: Von der Handskizze am Handy ins CAD</a>
                </li>
                <li>
                  <a href="/blog/ki-cad-modell-zeichnung-deterministisch-pruefen">Weiterlesen: Wie ich KI-Konstruktionen im CAD prüfe</a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
