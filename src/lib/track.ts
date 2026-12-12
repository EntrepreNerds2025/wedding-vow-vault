import { services, readPlan, routes } from "./coverage";

// Consumers can listen locally without receiving the URL, invitation or form data.
export function trackAction(event: "phone_tap" | "inquiry_accepted") {
  const path = window.location.pathname;
  const service =
    services.find((s) => path.endsWith(routes[s]) || path.endsWith("/contact/" + s)) ??
    (path.endsWith("/event-revenue") || path.endsWith("/plan") || path.endsWith("/home")
      ? readPlan(new URLSearchParams(location.search)).service
      : "general");
  const device = matchMedia("(max-width:760px)").matches ? "mobile" : "desktop";
  window.dispatchEvent(new CustomEvent("dreamstreams:action", { detail: { event, service, device } }));
}
