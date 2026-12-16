import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

const api = () => (window as Window & { turnstile?: Turnstile }).turnstile;
let loading: Promise<Turnstile> | undefined;

function loadWidget() {
  const ready = api();
  if (ready) return Promise.resolve(ready);
  if (loading) return loading;
  loading = new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      reject(new Error("Could not load the spam check"));
    };
    const timer = window.setTimeout(fail, 12000);
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timer);
      const widget = api();
      if (widget) resolve(widget);
      else fail();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      fail();
    };
    document.head.appendChild(script);
  }).catch(error => {
    loading = undefined;
    throw error;
  });
  return loading;
}

export function useInquiryCheck() {
  const enabled = import.meta.env.VITE_INQUIRY_ROUTE === "independent";
  const sitekey = import.meta.env.VITE_INQUIRY_TURNSTILE_SITE_KEY?.trim();
  const ref = useRef<HTMLDivElement>(null);
  const [token, setToken] = useState("");
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    if (!sitekey) {
      setFailed(true);
      return;
    }
    let active = true;
    let remove: (() => void) | undefined;
    const failure = () => {
      if (active) {
        setToken("");
        setFailed(true);
      }
    };
    loadWidget().then(widget => {
      if (!active || !ref.current) return;
      const id = widget.render(ref.current, {
        sitekey, action: "dreamstreams_inquiry", size: "flexible",
        "response-field": false,
        callback: (proof: string) => {
          if (!active) return;
          setFailed(false);
          setToken(proof);
        },
        "expired-callback": () => { if (active) setToken(""); },
        "error-callback": failure,
        "timeout-callback": failure,
        "unsupported-callback": failure,
      });
      remove = () => widget.remove(id);
    }).catch(failure);
    return () => {
      active = false;
      remove?.();
    };
  }, [enabled, sitekey, attempt]);

  function reset() {
    if (!enabled || !sitekey) return;
    setToken("");
    setFailed(false);
    setAttempt(previous => previous + 1);
  }
  return { enabled, ref, token, failed, reset, canRetry: Boolean(sitekey) };
}
