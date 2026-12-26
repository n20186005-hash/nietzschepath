import Link from "next/link";
import { mapGuideCopy, mapGuidePaths, type MapLocale } from "../content/mapGuide";

const card = "rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-white/5 md:p-8";
const sectionTitle = "font-serif text-3xl text-black dark:text-white";
const linkStyle = "underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

function SourceLinks({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
      {links.map(({ label, href }) => (
        <li key={href}><a className={linkStyle} href={href}>{label}</a></li>
      ))}
    </ul>
  );
}

export default function MapGuide({ locale }: { locale: MapLocale }) {
  const copy = mapGuideCopy[locale];
  const otherLocale = locale === "fr" ? "en" : "fr";

  return (
    <section id="itineraires" aria-labelledby="map-guide-title" className="space-y-8">
      <header className={card}>
        <Link className={linkStyle} href={mapGuidePaths[otherLocale]} hrefLang={otherLocale} lang={otherLocale}>
          {otherLocale === "en" ? "English" : "Français"}
        </Link>
        <h2 id="map-guide-title" className={`mt-4 ${sectionTitle}`}>{copy.heading}</h2>
        <p className="mt-4 leading-7">{copy.intro}</p>
        <nav aria-label={copy.heading}>
          <ol className="mt-5 list-decimal space-y-3 pl-6">
            {copy.routes.map(({ id, title }) => (
              <li key={id}><a className={linkStyle} href={`#${id}`}>{title}</a></li>
            ))}
          </ol>
        </nav>
      </header>

      {copy.routes.map(({ id, title, plan, stops, advice, sources }) => (
        <article key={id} id={id} className={card}>
          <h3 className={sectionTitle}>{title}</h3>
          <p className="mt-4 leading-7">{plan}</p>
          <ol className="mt-5 list-decimal space-y-4 pl-6 leading-7">
            {stops.map((stop) => (
              <li key={stop.name}>
                <strong>{stop.name}</strong>
                <p>{stop.description}</p>
                {"link" in stop && stop.link && <Link className={linkStyle} href={stop.link.href}>{stop.link.label}</Link>}
              </li>
            ))}
          </ol>
          <p className="mt-5 leading-7">{advice}</p>
          <SourceLinks links={sources} />
        </article>
      ))}

      <section className={card}>
        <h3 className={sectionTitle}>{copy.tipsHeading}</h3>
        <ul className="mt-5 list-disc space-y-3 pl-6 leading-7">
          {copy.tips.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
        <SourceLinks links={copy.resources} />
      </section>

      <section className={card}>
        <h3 className={sectionTitle}>{copy.faqHeading}</h3>
        <dl className="mt-5 space-y-5 leading-7">
          {copy.faq.map(({ question, answer }) => (
            <div key={question}><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>
          ))}
        </dl>
      </section>
    </section>
  );
}
