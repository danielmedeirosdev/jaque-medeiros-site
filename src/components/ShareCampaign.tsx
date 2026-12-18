"use client";

import { useEffect, useState } from "react";
import { SocialIcon } from "@/components/SocialIcon";

type ShareCampaignProps = {
  url: string;
  title: string;
  text: string;
};

function ShareGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 4l16 16M20 4 4 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
      // Navegadores sem Clipboard API: seleciona o campo para cópia manual.
      const field = document.getElementById("share-url") as HTMLInputElement | null;
      field?.select();
      try {
        if (document.execCommand("copy")) setCopied(true);
      } catch {
        /* o campo fica selecionado para o usuário copiar */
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
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <div className="share-box">
      <label className="sr-only" htmlFor="share-url">
        Link para compartilhar
      </label>
      <div className="share-field">
        <input
          id="share-url"
          className="share-input"
          type="text"
          value={url.replace(/^https?:\/\/(www\.)?/, "")}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
        <button type="button" className="share-copy-btn" onClick={copyLink}>
          {copied ? "Copiado!" : "Copiar link"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? "Link copiado para a área de transferência." : ""}
      </p>
      <div className="share-grid">
        <a className="share-btn share-btn-whatsapp" href={whatsappHref} {...external}>
          <SocialIcon id="whatsapp" />
          WhatsApp
        </a>
        <a className="share-btn" href={facebookHref} {...external}>
          <SocialIcon id="facebook" />
          Facebook
        </a>
        {canNativeShare ? (
          <button type="button" className="share-btn" onClick={nativeShare}>
            <ShareGlyph />
            Mais opções
          </button>
        ) : (
          <a className="share-btn" href={xHref} {...external}>
            <XGlyph />X
          </a>
        )}
      </div>
    </div>
  );
}
