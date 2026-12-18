import Link from "next/link";
import { dataCenter } from "@/content/dataCenter";

export function DataCenterHighlight() {
  return (
    <section className="campaign-highlight" aria-labelledby="campaign-highlight-title">
      <div className="campaign-highlight-inner">
        <div className="campaign-highlight-copy">
          <p className="kicker kicker-on-dark">{dataCenter.kicker}</p>
          <h2 id="campaign-highlight-title" className="campaign-highlight-title">
            {dataCenter.title}
          </h2>
          <p className="campaign-highlight-text">{dataCenter.summary}</p>
        </div>
        <div className="campaign-highlight-actions">
          <a
            href={dataCenter.formUrl}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {dataCenter.signLabel}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (abre o formulário em nova aba)</span>
          </a>
          <Link href={dataCenter.path} className="btn btn-ghost-light">
            Saiba mais e compartilhe
          </Link>
        </div>
      </div>
    </section>
  );
}
