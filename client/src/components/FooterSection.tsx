import {
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Terminal,
  ArrowUpRight,
  ArrowUp,
  Calendar,
  Trophy,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLocation } from "wouter";
import { setPendingSectionId, scrollToSectionById } from "@/lib/navigation";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Tracks", href: "#tracks" },
  { name: "Schedule", href: "#schedule" },
  { name: "Judges", href: "#speakers" },
  { name: "Prizes", href: "#prizes" },
  { name: "Sponsors", href: "#sponsors" },
  { name: "Rules", href: "#rules" },
  { name: "FAQ", href: "#faq" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/school/riet-jaipur/",
    icon: Linkedin,
    hoverClass: "hover:border-primary/60 hover:text-primary hover:bg-primary/5",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/RIET_JAIPUR",
    icon: Twitter,
    hoverClass: "hover:border-primary/60 hover:text-primary hover:bg-primary/5",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/riet_official?igsh=MmJobzltNHd3cXJu",
    icon: Instagram,
    hoverClass: "hover:border-primary/60 hover:text-primary hover:bg-primary/5",
  },
  {
    name: "WhatsApp Community",
    href: "https://chat.whatsapp.com/Edu1sqGp4HFHzk3t9A0VUG?s=cl&p=a&iam=2",
    icon: FaWhatsapp,
    hoverClass:
      "hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-500/5",
  },
];

export default function FooterSection() {
  const [location, setLocation] = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const isHomePage = location === "/" || location === "" || location === "/template-1";

    if (isHomePage) {
      scrollToSectionById(id);
      window.history.pushState(null, "", href);
    } else {
      setPendingSectionId(id);
      setLocation("/");
    }
  };

  return (
    <footer className="bg-background border-t border-border relative overflow-hidden">
      {/* Side architectural lines matching all other sections */}
      <div className="hidden lg:block pointer-events-none">
        <div className="absolute left-8 top-0 w-px h-full bg-border" />
        <div className="absolute right-8 top-0 w-px h-full bg-border" />
      </div>

      {/* Subtle grid pattern - hidden on mobile for cleaner look */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none hidden sm:block">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-14 pt-12 sm:pt-14 lg:pt-16 pb-6 sm:pb-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 sm:pb-12 items-start">
          {/* Column 1: Brand & Event Info */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-7 h-7 rounded bg-primary/10 border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">
                  <Terminal className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-black text-foreground flex items-baseline tracking-tight">
                  <span>ENIGMA</span>
                  <span className="text-2xl sm:text-[26px] font-black text-primary font-mono ml-0.5 leading-none">
                    2.0
                  </span>
                </h3>
              </div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary/90 font-semibold">
                Presented by RIET Jaipur
              </p>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono pt-1">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>24-Hour Hackathon · 17–18 Dec 2026</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Trophy className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>Cash + Swags + Certificates + Perks</span>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2.5">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      aria-label={social.name}
                      className={`w-9 h-9 rounded-md border border-border bg-card/50 flex items-center justify-center text-muted-foreground transition-all duration-200 ${social.hoverClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              Quick Links
            </h4>
            <nav aria-label="Footer Quick Links" className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleQuickLinkClick(e, link.href)}
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors py-0.5 cursor-pointer"
                >
                  <span className="text-primary/50 group-hover:text-primary font-mono text-[10px] transition-colors">
                    &gt;
                  </span>
                  <span>{link.name}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact & Community */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href="mailto:enigma@rietjaipur.ac.in"
                className="flex items-center gap-2.5 p-2.5 rounded-md border border-border bg-card/40 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all group"
              >
                <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                <span className="break-all font-mono text-xs group-hover:text-primary transition-colors">
                  enigma@rietjaipur.ac.in
                </span>
              </a>

              <a
                href="https://chat.whatsapp.com/Edu1sqGp4HFHzk3t9A0VUG?s=cl&p=a&iam=2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-2.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/15 hover:border-emerald-500/50 transition-all font-mono text-xs"
              >
                <span className="flex items-center gap-2.5">
                  <FaWhatsapp className="w-4 h-4 flex-shrink-0" />
                  <span className="font-semibold">Join WhatsApp Group</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
              </a>

              <div className="flex items-start gap-2.5 text-xs text-muted-foreground pt-1 leading-relaxed">
                <MapPin className="w-4 h-4 flex-shrink-0 text-primary mt-0.5" />
                <span>
                  Rajasthan Institute of Engineering &amp; Technology, Bhankrota, Ajmer Road, Jaipur
                </span>
              </div>
            </div>
          </div>

          {/* Column 4: Venue & Map */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              Venue
            </h4>
            <div className="w-full h-32 rounded-md border border-border bg-muted/40 overflow-hidden mb-2.5 shadow-xs">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6077.468903267517!2d75.69150961657478!3d26.88213732533714!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4b160ee1e697%3A0x6ee599da3001ec94!2sRajasthan%20Institute%20of%20Engineering%20%26%20Technology%2C%20Jaipur!5e1!3m2!1sen!2sin!4v1795439762845!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="RIET Jaipur Location"
              />
            </div>
            <a
              href="https://maps.app.goo.gl/PT6MCh5aX6fNos2N6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors group"
            >
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="text-center sm:text-left font-mono">
            © 2026 ENIGMA 2.0 – RIET Jaipur. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card/40 hover:border-primary/50 hover:text-primary font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
