import { Award, Users, Sparkles, Clock, MapPin, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { TechCorner } from "./TechDecorations";

interface ProfilePerson {
  name: string;
  tagline?: string;
  role: string;
  image: string;
  badge: string;
  panelFooterLabel: string;
  panelLocationLabel: string;
  brief?: string;
  fullDescription?: string;
}

const judges: ProfilePerson[] = [
  {
    name: "Dr. Mandeep Singh",
    tagline: '"The AlgaeMan"',
    role: "Associate Professor, UEM Jaipur | Co-Founder, CEO & CTO, E-Neuf",
    image: "/dr_mandeep_singh.jpg",
    badge: "Hackathon Judge",
    panelFooterLabel: "Enigma 2.0 Evaluation Panel",
    panelLocationLabel: "UEM Jaipur",
    brief:
      "Cleantech innovator & mechanical engineer specializing in biological carbon capture & circular bioenergy.",
    fullDescription:
      'Dr. Mandeep Singh, widely known as "The AlgaeMan," is a cleantech innovator, entrepreneur, and mechanical engineer specializing in biological carbon capture, microalgal biotechnology, and circular waste valorization. He is working as an Associate Professor at UEM, Jaipur. As the co-founder, CEO, and CTO of E-Neuf Green Solutions and E-Neuf Energy, he directs the commercialization of decentralized environmental remediation technologies, industrial decarbonization, and bioenergy platforms. Complementing his industrial leadership, he mentors Agri-Upchar, an agritech venture delivering engineered, crop-residue-derived biochar to revitalize depleted soils, boost organic carbon, and curtail synthetic fertilizer runoff. His flagship research encompasses the Integrated Phycoremediation-Biochar Circular System (IPBCS), a large-scale bi-phasic system treating agricultural groundwater leachate, and the MicroTree project, an IoT-enabled urban photobioreactor for ambient particulate capture and point-source carbon sequestration. A CII-certified Carbon Footprint professional holding a Ph.D. in mechanical engineering, Dr. Singh combines thermal-fluid sciences with applied biotechnology to build scalable, market-driven solutions for global environmental resilience.',
  },
  {
    name: "Vikram Singh",
    role: "Tech Lead, Hackingly",
    image: "/Vikram_singh.jpeg",
    badge: "Hackathon Judge",
    panelFooterLabel: "Enigma 2.0 Evaluation Panel",
    panelLocationLabel: "Hackingly",
    brief: "Leads engineering at Hackingly, turning ideas into scalable products.",
  },
];

const mentors: ProfilePerson[] = [
  {
    name: "Aakash",
    tagline: "MNIT Gold Medalist · 25+ Yrs Tech Entrepreneur",
    role: "Founder & CEO — Aha 3D Innovations | Aha Automotive Innovations",
    image: "/Aakash.jpeg",
    badge: "Hackathon Mentor",
    panelFooterLabel: "Enigma 2.0 Mentorship Panel",
    panelLocationLabel: "Jaipur, Rajasthan",
    brief:
      "Builder of India's first indigenous 3D printer & 1:1 scale 3D-printed EV concept, spanning embedded systems, industrial 3D printing & automotive electronics.",
    fullDescription:
      "Aakash is an MNIT Jaipur alumnus (B.Tech ECE Gold Medalist, 2002) and technology entrepreneur with 25+ years of experience across embedded systems, industrial 3D printing, and automotive electronics. He is the Founder & Managing Director of Aha 3D Innovations Pvt. Ltd. (building India's first indigenous 3D printer Reality 3D with early customers like Adobe India, ISRO Mangalyaan team & DRDO MTRDC, one of the world's largest 3D printers Aha Star, and India's first 1:1 scale 3D-printed EV concept Q-Car) and Founder & CEO of Aha Automotive Innovations (creator of NexCruise & CAR.OS). Earlier, he worked across C-DOT, Mentor Graphics, and Vihaan Networks and built research robots at IIT Jodhpur. Honored with the COSIDICI National Award for Outstanding Entrepreneur, India SME 100 Award, and ACMA Excellence Award 2026, he is also Founding President of the Indian Additive Manufacturing Forum (IAMF) and an experienced hackathon jury member and startup mentor.",
  },
  {
    name: "Yuvraj Khursija",
    role: "AI Backend Engineer, Hackingly",
    image: "/Yuvraj.jpeg",
    badge: "Hackathon Mentor",
    panelFooterLabel: "Enigma 2.0 Mentorship Panel",
    panelLocationLabel: "Hackingly",
    brief: "Turning experimental prompts into production-grade APIs and scalable backend systems.",
  },
  {
    name: "Deepak Jha",
    role: "Full Stack Developer, Hackingly",
    image: "/Deepak.jpeg",
    badge: "Hackathon Mentor",
    panelFooterLabel: "Enigma 2.0 Mentorship Panel",
    panelLocationLabel: "Hackingly",
  },
];

interface ProfileBioCardProps {
  person: ProfilePerson;
  badgeIcon: "award" | "mentor";
  isExpanded: boolean;
  onToggle: () => void;
}

function ProfileBioCard({ person, badgeIcon, isExpanded, onToggle }: ProfileBioCardProps) {
  const BadgeIcon = badgeIcon === "award" ? Award : Lightbulb;
  const hasFullBio = Boolean(person.fullDescription);

  return (
    <div
      className={`bg-card/40 border border-border p-6 sm:p-8 text-center group hover:border-primary/50 transition-all duration-300 relative flex flex-col justify-center shadow-sm min-h-[460px] ${
        hasFullBio ? "cursor-pointer" : ""
      }`}
      onClick={hasFullBio ? onToggle : undefined}
    >
      {/* Default Card Content */}
      <div className="flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-mono uppercase tracking-wider mb-4">
          <BadgeIcon className="w-3.5 h-3.5" />
          <span>{person.badge}</span>
        </div>

        {/* Image */}
        <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center text-primary mb-4 overflow-hidden group-hover:scale-105 transition-transform duration-300 shadow-md">
          <img
            src={person.image}
            alt={person.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Name & Tagline */}
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
          {person.name}
        </h3>
        {person.tagline && (
          <p className="text-xs sm:text-sm font-mono text-primary font-semibold mt-1">
            {person.tagline}
          </p>
        )}
        <p className="text-[11px] sm:text-xs font-mono text-muted-foreground mt-1 max-w-xs">
          {person.role}
        </p>

        <div className="my-3.5 h-px w-12 bg-border group-hover:bg-primary transition-colors duration-300" />

        {/* Brief Intro */}
        {person.brief && (
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-center px-1 max-w-sm">
            {person.brief}
          </p>
        )}
      </div>

      {/* Pop-like Message Card on the Side (only rendered when fullDescription exists) */}
      {hasFullBio && (
        <div
          className={`absolute z-50 rounded-2xl bg-card/98 sm:bg-background/98 backdrop-blur-xl p-5 sm:p-6 text-left shadow-[0_20px_50px_rgba(0,0,0,0.85)] border-2 border-primary/70 flex flex-col justify-between transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]
            /* Desktop: pop out to the right side of the card without covering it */
            md:top-0 md:left-[calc(100%+16px)] md:w-[380px] lg:w-[420px] md:min-h-[460px] md:origin-left
            /* Invisible hover bridge to eliminate cursor gap */
            before:hidden md:before:block before:content-[''] before:absolute before:-left-5 before:top-0 before:w-5 before:h-full
            /* Mobile: card overlay */
            max-md:inset-2 max-md:origin-center
            ${
              isExpanded
                ? "scale-100 opacity-100 pointer-events-auto"
                : "scale-90 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 group-hover:pointer-events-auto"
            }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
        >
          {/* Speech Pointer Notch pointing to the left card on desktop */}
          <div className="hidden md:block absolute -left-[9px] top-12 w-4 h-4 bg-background/98 border-l-2 border-b-2 border-primary/70 rotate-45 pointer-events-none" />

          <div className="flex items-center justify-between pb-3 border-b border-border/70">
            <div className="flex items-center gap-2.5">
              <img
                src={person.image}
                alt={person.name}
                className="w-10 h-10 rounded-full object-cover object-top border border-primary/50 shadow-sm flex-shrink-0"
              />
              <div>
                <h4 className="text-sm font-bold text-foreground leading-tight flex flex-wrap items-center gap-1.5">
                  <span>{person.name}</span>
                  {person.tagline && (
                    <span className="text-[10px] font-mono text-primary font-normal">{person.tagline}</span>
                  )}
                </h4>
                <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
                  {person.role}
                </p>
              </div>
            </div>
          </div>

          <div className="my-3 space-y-2 text-xs text-foreground/90 leading-relaxed font-sans overflow-y-auto pr-1 max-h-[300px]">
            <p>{person.fullDescription}</p>
          </div>

          <div className="pt-2.5 border-t border-border/60 text-[10px] font-mono text-muted-foreground flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              <span>{person.panelFooterLabel}</span>
            </span>
            <span className="text-primary font-semibold">{person.panelLocationLabel}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SpeakersSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const toggleBio = (key: string) => {
    setExpandedKey(expandedKey === key ? null : key);
  };

  return (
    <section id="speakers" ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
      {/* Tech decorations - hidden on mobile */}
      <div className="hidden sm:block">
        <TechCorner position="tr" />
        <TechCorner position="bl" />
      </div>

      {/* Side lines - hidden on mobile */}
      <div className="hidden lg:block">
        <div className="absolute left-8 top-0 w-px h-full bg-border" />
        <div className="absolute right-8 top-0 w-px h-full bg-border" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* ========================================================= */}
        {/* SECTION 1: JUDGES */}
        {/* ========================================================= */}
        <div id="judges" className="scroll-mt-24">
          <div className={`text-center mb-10 sm:mb-14 transition-opacity duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-2 sm:mb-3">
              <span className="text-primary">/*</span> Evaluation Panel <span className="text-primary">*/</span>
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-foreground">
              Judges
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-3 max-w-xl mx-auto">
              Distinguished researchers, innovators, and industry leaders assessing hackathon solutions on innovation, architecture, and real-world impact.
            </p>
          </div>

          {/* Judges Grid */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {judges.map((judge, idx) => (
              <ProfileBioCard
                key={judge.name}
                person={judge}
                badgeIcon="award"
                isExpanded={expandedKey === `judge-${idx}`}
                onToggle={() => toggleBio(`judge-${idx}`)}
              />
            ))}
          </div>

          {/* Upcoming Judges Banner */}
          <div className="max-w-4xl mx-auto mt-6 sm:mt-8">
            <div className="bg-card/30 border border-border p-6 sm:p-7 group hover:border-primary/50 transition-all flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold">
                      Panel In Progress
                    </span>
                    <span className="text-muted-foreground/40">•</span>
                    <span className="text-xs font-mono text-primary font-semibold">
                      To Be Announced
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    More Judges Joining Soon
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1 max-w-xl">
                    Distinguished researchers, CTOs, and founders from premier organizations joining the official evaluation board shortly.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-md border border-border/80 bg-background/60 text-xs font-mono text-muted-foreground flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>Revealing Soon</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION DIVIDER */}
        {/* ========================================================= */}
        <div className="my-16 sm:my-20 h-px bg-border max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 -translate-x-1/2 -top-3 px-4 bg-background font-mono text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Sprint Mentorship</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 2: MENTORS */}
        {/* ========================================================= */}
        <div id="mentors" className="scroll-mt-24">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-2 sm:mb-3">
              <span className="text-primary">/*</span> Technical Guidance <span className="text-primary">*/</span>
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-foreground">
              Mentors
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-3 max-w-xl mx-auto">
              Senior engineers and specialists offering 1-on-1 code reviews, architectural advice, and pitch guidance throughout the 24-hour sprint.
            </p>
          </div>

          {/* Mentors Grid - all 3 mentors in one line */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {/* Confirmed Mentor Cards */}
            {mentors.map((mentor, idx) => (
              <ProfileBioCard
                key={mentor.name}
                person={mentor}
                badgeIcon="mentor"
                isExpanded={expandedKey === `mentor-${idx}`}
                onToggle={() => toggleBio(`mentor-${idx}`)}
              />
            ))}
          </div>

          {/* More Industry Mentors Banner */}
          <div className="max-w-5xl mx-auto mt-6 sm:mt-8">
            <div className="bg-card/30 border border-border p-6 sm:p-7 group hover:border-primary/50 transition-all flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Users className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold">
                      Sprint Support
                    </span>
                    <span className="text-muted-foreground/40">•</span>
                    <span className="text-xs font-mono text-primary font-semibold">
                      To Be Announced
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    More Industry Mentors
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1 max-w-xl">
                    Mentors from leading MNCs and high-growth startups assisting teams with debugging, API integrations, and architecture validation.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-md border border-border/80 bg-background/60 text-xs font-mono text-muted-foreground flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>Announcing Soon</span>
              </div>
            </div>
          </div>

          {/* Dedicated Mentorship Round Schedule Banner */}
          <div className="max-w-5xl mx-auto mt-6 sm:mt-8">
            <div className="bg-card/30 border border-border p-6 sm:p-7 group hover:border-primary/50 transition-all flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold">
                      Event Schedule
                    </span>
                    <span className="text-muted-foreground/40">•</span>
                    <span className="text-xs font-mono text-primary font-semibold">
                      Day 1 · 5:30 PM (1st) &amp; 11:00 PM (2nd)
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    Mentoring Rounds
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1 max-w-xl">
                    Every team receives dedicated evaluation and guidance in their assigned code rooms to refine their prototype before the midnight sprint.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-md border border-border/80 bg-background/60 text-xs font-mono text-muted-foreground flex-shrink-0">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>Code Rooms (RIET Campus)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
