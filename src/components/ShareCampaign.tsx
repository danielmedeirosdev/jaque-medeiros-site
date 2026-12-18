"use client";

import { useEffect, useState } from "react";

type ShareCampaignProps = {
  url: string;
  title: string;
  text: string;
};

export function ShareCampaign({ url, title, text }: ShareCampaignProps) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Fallback para navegadores sem Clipboard API: seleciona o campo.
      const field = document.getElementById("share-url") as HTMLInputElement | null;
      field?.select();
      try {
        if (document.execCommand("copy")) setCopied(true);
      } catch {
        /* o usuário ainda pode copiar manualmente o campo selecionado */
      }
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, text, url });
    } catch {
      /* cancelado pelo usuário */
    }
  }

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="share-box">
      <label className="share-label" htmlFor="share-url">
        Link para compartilhar
      </label>
      <div className="share-copy">
        <input
          id="share-url"
          className="share-input"
          type="text"
          value={url}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
        <button type="button" className="btn btn-outline share-copy-btn" onClick={copyLink}>
          {copied ? "Link copiado!" : "Copiar link"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? "Link copiado para a área de transferência." : ""}
      </p>
      <div className="share-actions">
        {canNativeShare ? (
          <button type="button" className="btn btn-primary" onClick={nativeShare}>
            Compartilhar
          </button>
        ) : null}
        <a className="btn btn-outline" href={whatsappHref} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a className="btn btn-outline" href={facebookHref} target="_blank" rel="noopener noreferrer">
          Facebook
        </a>
        <a className="btn btn-outline" href={xHref} target="_blank" rel="noopener noreferrer">
          X
        </a>
      </div>
    </div>
  );
}
