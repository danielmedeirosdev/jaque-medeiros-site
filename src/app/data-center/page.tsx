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
  const [prefeitura, camara, mp] = dataCenter.recipients;

  return (
    <article className="campaign-page">
      <header className="campaign-hero">
        <h1 className="campaign-title">{dataCenter.title}</h1>
        <p className="campaign-lead">{dataCenter.summary}</p>
        <div className="campaign-hero-actions">
          <SignButton className="btn btn-light" />
          <a href="#compartilhe" className="btn btn-ghost-light">
            Compartilhar
          </a>
        </div>
      </header>

      <div className="campaign-body">
        <section className="campaign-block" aria-labelledby="campaign-why">
          <h2 id="campaign-why" className="campaign-heading">
            Por que assinar
          </h2>
          <p className="campaign-prose">
            A manifestação é dirigida à {prefeitura}, à {camara} e ao {mp}.
          </p>
          {dataCenter.context.map((paragraph) => (
            <p key={paragraph} className="campaign-prose">
              {paragraph}
            </p>
          ))}
          <p className="campaign-prose">{dataCenter.concerns}</p>
          <blockquote className="campaign-quote">{dataCenter.right}</blockquote>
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
      </div>

      <section className="campaign-sign-band" aria-labelledby="campaign-sign">
        <h2 id="campaign-sign" className="campaign-sign-title">
          Some sua voz
        </h2>
        <p className="campaign-sign-text">
          A assinatura é feita pelo formulário oficial da manifestação, no Google Forms.
        </p>
        <SignButton className="btn btn-light" />
      </section>

      <div className="campaign-body">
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
