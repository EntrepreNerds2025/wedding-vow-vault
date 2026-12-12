// The user enters Toronto wall time. Test both UTC offsets so the spring gap
// and autumn's repeated hour never produce a silent one-hour shift for guests.
export function torontoInstants(date: string, time: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d\d:\d\d$/.test(time)) return [];
  const wall = Date.parse(date + "T" + time + ":00Z");
  if (!Number.isFinite(wall)) return [];
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  return [4, 5].map((offset) => new Date(wall + offset * 3600000)).filter((d) => clock.format(d) === time);
}

export function guestTime(when: Date, zone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(when);
}
export function viewingLink(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    /* The link may still be incomplete. */
  }
  return "";
}

const utc = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
const escapeText = (s: string) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/[,;]/g, "\\$&");
// RFC 5545 lines are limited to 75 octets, including continuation spaces.
function fold(s: string) {
  const encoder = new TextEncoder();
  let output = "",
    length = 0;
  for (const c of s) {
    const bytes = encoder.encode(c).length;
    if (length + bytes > 75) {
      output += "\r\n ";
      length = 1;
    }
    output += c;
    length += bytes;
  }
  return output;
}
export function calendar(title: string, when: Date, minutes: number, link: string) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dream Streams//Guest Kit//EN",
    "BEGIN:VEVENT",
    "UID:" + crypto.randomUUID() + "@dreamstreams.ca",
    "DTSTAMP:" + utc(new Date()),
    "DTSTART:" + utc(when),
    "DTEND:" + utc(new Date(when.getTime() + minutes * 60000)),
    "SUMMARY:" + escapeText(title),
    "DESCRIPTION:" + escapeText("Watch online · " + link),
    "URL:" + link,
    "CLASS:PRIVATE",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
}
