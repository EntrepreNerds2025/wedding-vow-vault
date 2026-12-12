export function getContactPath(pathname: string): string {
  if (pathname === "/event-revenue" || pathname === "/corporate-events" || pathname === "/contact/corporate") {
    return "/contact/corporate";
  }

  if (["/funerallivestreaming", "/contact/funerals", "/contact2"].includes(pathname)) {
    return "/contact/funerals";
  }

  if (["/weddings", "/pricing", "/services/weddings", "/contact/weddings"].includes(pathname)) {
    return "/contact/weddings";
  }

  return "/contact";
}
