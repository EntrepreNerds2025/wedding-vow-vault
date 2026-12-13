import { useState, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { getContactPath } from "@/lib/contact-cta";
import { labels, routes, services, Service, planQuery, readPlan } from "@/lib/coverage";
import { Brand } from "./Brand";

export const Header = ({ channel }: { channel?: Service }) => {
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const isForm = pathname.startsWith("/contact");
  const query = new URLSearchParams(search);
  const brief =
    pathname === "/plan" ||
    (pathname === "/films" && query.get("service") === channel && (query.has("add") || query.has("tier")))
      ? planQuery(readPlan(query))
      : "";
  const filmService =
    channel ??
    services.find((s) => pathname === routes[s] || pathname === "/contact/" + s) ??
    (pathname === "/pricing" || pathname === "/services/weddings" ? "weddings" : "corporate");
  const filmSearch = brief || "?service=" + filmService;
  const destination = channel ? "/contact/" + channel + brief : getContactPath(pathname);
  const plannerService = services.find((s) => pathname === "/contact/" + s);
  const plannerPath = plannerService ? "/plan" + (search || "?service=" + plannerService) : "/plan";
  const nav = (
    <>
      {services.map((s) => (
        <NavLink key={s} to={routes[s]}>
          {s === "corporate" ? "Events" : labels[s]}
        </NavLink>
      ))}
      {(channel === "corporate" || pathname === "/corporate-events") && (
        <NavLink to={"/event-revenue" + brief}>Event revenue</NavLink>
      )}
      <NavLink to={"/films" + filmSearch}>Films</NavLink>
      <NavLink to="/about">About</NavLink>
    </>
  );
  return (
    <header
      className={"mast " + (pathname === "/home" ? "overlay " : "") + (open ? "opened" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap mast-inner">
        <Brand />
        <nav aria-label="Main navigation">{nav}</nav>
        <div className="mast-right">
          <a className="hotline" href="tel:+16478329775" aria-label="Call 647-832-9775">
            <Phone size={16} />
            <span>647-832-9775</span>
          </a>
          <Link className="pill paper small" to={isForm ? plannerPath : destination}>
            {isForm ? "Planner" : "Get a quote"}
            <ArrowUpRight size={16} />
          </Link>
          <button
            className="menu-btn"
            ref={trigger}
            aria-expanded={open}
            aria-controls="directory"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" id="directory" onClick={() => setOpen(false)}>
          <Link to="/home">Home</Link>
          {nav}
          <Link to="/plan">Stream planner</Link>
          <Link to="/guest-kit">Guest invitations</Link>
          <Link to="/contact">Contact</Link>
          <a href="tel:+16478329775">647-832-9775</a>
        </nav>
      )}
    </header>
  );
};
