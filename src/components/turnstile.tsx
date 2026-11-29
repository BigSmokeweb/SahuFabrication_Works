"use client";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      tabindex: number;
      "response-field": boolean;
      size: "flexible";
    },
  ) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}
export function Turnstile({
  siteKey,
  nonce,
  onToken,
  resetCount,
}: {
  siteKey: string;
  nonce?: string;
  onToken: (token: string) => void;
  resetCount: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const api = window.turnstile;
    if (!ready || !api || !container.current) return;
    widget.current = api.render(container.current, {
      sitekey: siteKey,
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
      tabindex: 0,
      "response-field": false,
      size: "flexible",
    });
    return () => {
      if (widget.current !== undefined) api.remove(widget.current);
      widget.current = undefined;
    };
  }, [ready, siteKey, onToken]);
  useEffect(() => {
    if (widget.current !== undefined) window.turnstile?.reset(widget.current);
  }, [resetCount]);
  return (
    <div role="group" aria-labelledby="security-check-label">
      <p id="security-check-label">Security check</p>
      <div ref={container} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        nonce={nonce}
        onReady={() => setReady(true)}
        onError={() => onToken("")}
      />
    </div>
  );
}
