import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Facebook, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { getContactPath } from "@/lib/contact-cta";
import Logo from "@/assets/Dream_Streams_Logo.png";

const pricingSubItems = [
  { label: "Weddings", path: "/pricing" },
  { label: "Funerals", path: "/funerallivestreaming" },
];

const navItems = [
  { label: "HOME", path: "/home" },
  { label: "EVENTS", path: "/corporate-events" },
  { label: "MEMORIAL SERVICES", path: "/funerallivestreaming" },
  { label: "WEDDINGS", path: "/weddings" },
  { label: "ABOUT", path: "/about" },
  { label: "PRICING", path: "/pricing", hasDropdown: true, subItems: pricingSubItems },
  { label: "FAQ", path: "/faq" },
  { label: "PORTFOLIO", path: "/portfolio" },
  { label: "TESTIMONIALS", path: "/testimonials" },
  { label: "CONTACT US", path: "/contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const quotePath = getContactPath(pathname);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/home" className="flex-shrink-0" aria-label="Dream Streams home">
            <img src={Logo} alt="Dream Streams" className="h-12 md:h-16 w-auto" />
          </Link>

          <div className="hidden lg:flex items-center gap-3">
            <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
              <Link to={quotePath}>Request a quote</Link>
            </Button>
            <a href="https://www.facebook.com/dreamstreams.ca" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-accent transition-colors" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        <nav className="hidden lg:flex items-center justify-center gap-0 border-t border-border" aria-label="Main navigation">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <DropdownMenu key={item.path}>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 px-2.5 py-3 text-xs font-body font-medium text-foreground/80 hover:text-accent transition-colors outline-none">
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[200px]">
                  {item.subItems?.map((sub) => (
                    <DropdownMenuItem
                      key={sub.path}
                      className="cursor-pointer font-body text-sm"
                      onClick={() => navigate(sub.path)}
                    >
                      {sub.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                className="px-2.5 py-3 text-xs font-body font-medium text-foreground/80 hover:text-accent transition-colors"
                activeClassName="text-accent"
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border" aria-label="Mobile navigation">
            <div className="flex flex-col gap-2">
              {navItems.map((item) =>
                item.hasDropdown ? (
                  <div key={item.path}>
                    <button
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-body font-medium text-foreground/80 hover:text-accent hover:bg-muted rounded-md transition-colors"
                      onClick={() => setOpenDropdown(openDropdown === item.path ? null : item.path)}
                      aria-expanded={openDropdown === item.path}
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.path ? "rotate-180" : ""}`} />
                    </button>
                    {openDropdown === item.path && (
                      <div className="ml-4 flex flex-col gap-1">
                        {item.subItems?.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            className="px-4 py-2 text-sm font-body text-foreground/60 hover:text-accent hover:bg-muted rounded-md transition-colors"
                            activeClassName="text-accent bg-muted"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="px-4 py-3 text-sm font-body font-medium text-foreground/80 hover:text-accent hover:bg-muted rounded-md transition-colors"
                    activeClassName="text-accent bg-muted"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                )
              )}
              <div className="flex items-center gap-4 px-4 pt-4 mt-2 border-t border-border">
                <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
                  <Link to={quotePath} onClick={() => setIsMenuOpen(false)}>Request a quote</Link>
                </Button>
                <a href="https://www.facebook.com/dreamstreams.ca" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-accent transition-colors" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
