import type { Metadata } from "next";
import Link from "next/link";
import { ShareCampaign } from "@/components/ShareCampaign";
import { dataCenter } from "@/content/dataCenter";

export const metadata: Metadata = {
  title: dataCenter.title,
  description: dataCenter.summary,
  alternates: {
    canonical: dataCenter.path,
  },
  openGraph: {
    title: dataCenter.title,
    description: dataCenter.summary,
    url: dataCenter.path,
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: dataCenter.title,
    description: dataCenter.summary,
  },
};

function SignButton({ className }: { className: string }) {
  return (
    <a
      href={dataCenter.formUrl}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {dataCenter.signLabel}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (abre o formulário em nova aba)</span>
    </a>
  );
}

export default function DataCenterPage() {
  return (
    <article className="campaign-page">
      <header className="campaign-hero">
        <p className="kicker kicker-on-dark">{dataCenter.kicker}</p>
        <h1 className="campaign-title">{dataCenter.title}</h1>
        <p className="campaign-lead">{dataCenter.summary}</p>
        <div className="hero-actions">
          <SignButton className="btn btn-light campaign-sign" />
          <a href="#compartilhe" className="btn btn-ghost-light">
            Compartilhar
          </a>
        </div>
      </header>

      <div className="campaign-body">
        <section className="campaign-block" aria-labelledby="campaign-to">
          <h2 id="campaign-to" className="campaign-heading">
            A quem se dirige
          </h2>
          <ul className="campaign-recipients">
            {dataCenter.recipients.map((recipient) => (
              <li key={recipient}>{recipient}</li>
            ))}
          </ul>
        </section>

        <section className="campaign-block" aria-labelledby="campaign-why">
          <h2 id="campaign-why" className="campaign-heading">
            Por que assinar
          </h2>
          {dataCenter.context.map((paragraph) => (
            <p key={paragraph} className="campaign-prose">
              {paragraph}
            </p>
          ))}
          <p className="campaign-prose">
            A manifestação pede atenção especial aos impactos sobre:
          </p>
          <ul className="campaign-concerns">
            {dataCenter.concerns.map((concern) => (
              <li key={concern}>{concern}</li>
            ))}
          </ul>
          <p className="campaign-right">{dataCenter.right}</p>
        </section>

        <section className="campaign-block" aria-labelledby="campaign-demands">
          <h2 id="campaign-demands" className="campaign-heading">
            O que a manifestação reivindica
          </h2>
          <ol className="campaign-demands">
            {dataCenter.demands.map((demand) => (
              <li key={demand}>{demand}</li>
            ))}
          </ol>
        </section>

        <section className="campaign-sign-band" aria-labelledby="campaign-sign">
          <h2 id="campaign-sign" className="campaign-heading campaign-heading-light">
            Some sua voz
          </h2>
          <p className="campaign-prose campaign-prose-light">
            A assinatura é feita pelo formulário oficial da manifestação, no
            Google Forms.
          </p>
          <SignButton className="btn btn-light campaign-sign" />
        </section>

        <section
          id="compartilhe"
          className="campaign-block campaign-share"
          aria-labelledby="campaign-share"
        >
          <h2 id="campaign-share" className="campaign-heading">
            Compartilhe nas redes
          </h2>
          <p className="campaign-prose">
            Quanto mais gente souber, mais forte fica o pedido por transparência.
            Envie este link para amigos, grupos e vizinhança.
          </p>
          <ShareCampaign
            url={dataCenter.pageUrl}
            title={dataCenter.title}
            text={dataCenter.shareText}
          />
        </section>

        <p className="campaign-back">
          <Link href="/">← Voltar ao início</Link>
        </p>
      </div>
    </article>
  );
}
