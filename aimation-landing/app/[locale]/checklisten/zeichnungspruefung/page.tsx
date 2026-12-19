import { setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { BreadcrumbSchema } from '@/components/StructuredData';
import { reviewCount, reviewImage, reviewPath } from '@/lib/data/drawing-review';
import { localizedPath } from '@/lib/seo/locales';
import { pageMetadata, SITE_URL } from '@/lib/seo/metadata';
import ReviewForm from './ReviewForm';
import s from './review.module.css';

type Props = { params: Promise<{ locale: string }> };
const alt = {
  de: 'FreeCAD-Zeichnung einer abgestuften Welle mit Passungen und vergrößerten Freistichen',
  en: 'FreeCAD drawing of a stepped shaft with fit callouts and enlarged views of the reliefs',
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const en = locale === 'en';
  const base = pageMetadata(reviewPath, locale,
    en ? 'Engineering drawing review checklist | AImation' : 'Technische Zeichnung prüfen | Checkliste zum Drucken | AImation',
    en ? `Review an engineering drawing in ${reviewCount} steps. Compare the CAD revision, dimensions, fits and datums, then print the checklist or save it as a PDF.`
       : `Technische Zeichnung in ${reviewCount} Schritten prüfen. Vergleichen Sie CAD-Stand, Maße, Passungen und Bezüge. Checkliste direkt ausfüllen und als PDF speichern.`);
  const image = { url: SITE_URL + reviewImage, width: 1920, height: 1080, alt: alt[en ? 'en' : 'de'] };
  return { ...base, openGraph: { ...base.openGraph, images: [image] }, twitter: { ...base.twitter, images: [image.url] } };
}

export default async function DrawingReviewPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const en = locale === 'en';
  const path = (route: string) => localizedPath(route, locale);
  const label = en ? 'Drawing review checklist' : 'Checkliste zur Zeichnungsprüfung';
  return <>
    <BreadcrumbSchema items={[
      { name: 'AImation', url: path('/') },
      { name: 'AI2CAD', url: path('/ai2cad') },
      { name: label, url: path(reviewPath) },
    ]} />
    <Header />
    <main id="main-content" className={s.page}>
      <nav className={s.breadcrumb} aria-label={en ? 'Breadcrumb' : 'Brotkrumennavigation'}>
        <Link href={path('/')}>AImation</Link> / <Link href={path('/ai2cad')}>AI2CAD</Link> / {label}
      </nav>
      <div className={s.intro}>
        <div>
          <p className="technical-label">AImation · {en ? 'Review sheet' : 'Prüfprotokoll'} · {reviewCount} {en ? 'checks' : 'Prüfpunkte'}</p>
          <h1>{en ? <>Engineering drawing <span className="highlight">checklist</span></> : <>Technische Zeichnung <span className="highlight">prüfen</span></>}</h1>
          <p className={s.lead}>{en
            ? 'The total length of our W01 shaft was correct at 262 mm. Two sections measured 26 and 22 mm where each should have measured 24 mm. Use the checklist to compare your drawing with the model, one feature at a time.'
            : 'Die Welle W01 war genau 262 mm lang. Zwei Absätze maßen 26 und 22 mm, beide sollten 24 mm lang sein. Mit dieser Checkliste vergleichen Sie Ihre Zeichnung Merkmal für Merkmal mit dem Modell.'}</p>
        </div>
        <figure>
          <Image src={reviewImage} width={1920} height={1080} priority unoptimized alt={alt[en ? 'en' : 'de']} />
          <figcaption><Link href={path('/ai2cad/technische-zeichnung') + '?t=72#video'}>{en ? 'FreeCAD demo · Bearing seat at 1:12' : 'FreeCAD-Demo · Lagersitz bei 1:12 ansehen'} ↗</Link></figcaption>
        </figure>
      </div>
      <p className={s.instructions}>{en
        ? 'Select a status for each item. Print the blank sheet or save your results before leaving. Your selections stay in this tab and disappear on reload.'
        : 'Wählen Sie für jeden Punkt einen Status. Sie können das leere Blatt drucken oder den ausgefüllten Stand sichern. Ihre Auswahl bleibt in diesem Tab und geht beim Neuladen verloren.'}</p>
      <ReviewForm en={en} />
      <p className={s.note}>{en
        ? 'AImation · Holger Peschke · Review aid for machined parts. Add your company and project requirements. Engineering approval is a separate decision.'
        : 'AImation · Holger Peschke · Arbeitshilfe für Drehteile. Ergänzen Sie Ihre Werksvorgaben und projektspezifischen Anforderungen. Über die Freigabe entscheidet die verantwortliche Konstruktion.'}</p>
      <aside className={s.follow}>
        <h2>{en ? 'Which checks keep coming back?' : 'Welche Prüfschritte wiederholen sich?'}</h2>
        <p>{en ? 'Pick a drawing and three dimensions that often need rechecking. A pilot can compare the time needed to find and correct errors.' : 'Wählen Sie eine Zeichnung und drei Maße, die Ihr Team regelmäßig nachprüft. Im Pilot vergleichen wir, wie lange es dauert, Abweichungen zu finden und zu klären.'}</p>
        <Link href="/blog/ki-cad-modell-zeichnung-deterministisch-pruefen" hrefLang="de">{en ? 'See the 20 shaft test runs (German)' : 'Die 20 Prüfläufe an Wellen ansehen'} ↗</Link>
        <Link href={path('/zusammenarbeit') + '#pilot'}>{en ? 'Plan a drawing review pilot' : 'Pilot zur Zeichnungsprüfung planen'} ↗</Link>
      </aside>
    </main>
    <Footer />
  </>;
}
