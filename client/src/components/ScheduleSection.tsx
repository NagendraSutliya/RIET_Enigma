import { useState } from "react";
import {
  Clock,
  Calendar,
  MapPin,
  Coffee,
  Utensils,
  Award,
  Zap,
  Code,
  CheckCircle,
  FileText,
  Lightbulb,
  Music,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface TimelineEvent {
  time: string;
  code: string;
  title: string;
  description: string;
  location: string;
  icon: LucideIcon;
  highlight?: boolean;
}

const day1Events: TimelineEvent[] = [
  {
    time: "12:00 PM",
    code: "MILESTONE_01 // CHECK_IN",
    title: "Entry Starts & Room / Space Allotment",
    description: "Check-in opens for all participating teams with room and workspace allotments.",
    location: "RIET Campus",
    icon: CheckCircle,
  },
  {
    time: "3:00 PM",
    code: "MILESTONE_02 // PROBLEM_LIVE",
    title: "Problem Statements Live",
    description: "Official problem statements go live on the website and official community groups.",
    location: "Website & Official Groups",
    icon: Zap,
    highlight: true,
  },
  {
    time: "3:30 PM",
    code: "MILESTONE_03 // SUBMISSION",
    title: "Problem Statement Submission by Teams",
    description: "Teams finalize and submit their selected problem statement.",
    location: "Code Rooms",
    icon: FileText,
  },
  {
    time: "5:30 PM",
    code: "MILESTONE_04 // MENTOR_01",
    title: "1st Mentoring Round",
    description: "First mentoring round for problem validation, technical direction, and architecture feedback.",
    location: "Code Rooms",
    icon: Lightbulb,
  },
  {
    time: "6:30 PM – 7:30 PM",
    code: "MILESTONE_05 // INAUGURAL",
    title: "Inaugural Ceremony & Motivation Speech",
    description: "Official inaugural ceremony featuring motivating sessions from the Jury and Mentors.",
    location: "RIET / SGI Campus",
    icon: Award,
    highlight: true,
  },
  {
    time: "7:30 PM – 9:30 PM",
    code: "MILESTONE_06 // CULTURE",
    title: "Band & DJ Night",
    description: "Live band performance and DJ night to unwind and recharge with fellow hackers.",
    location: "SGI Main Ground",
    icon: Music,
    highlight: true,
  },
  {
    time: "8:00 PM",
    code: "MILESTONE_07 // DINNER",
    title: "Dinner Starts",
    description: "Hot dinner served to fuel teams through the overnight build sprint.",
    location: "Food Court",
    icon: Utensils,
  },
  {
    time: "11:00 PM",
    code: "MILESTONE_08 // MENTOR_02",
    title: "2nd Mentoring Round",
    description: "Second mentoring check-in for debugging, code refinement, and pre-evaluation guidance.",
    location: "Code Rooms",
    icon: Lightbulb,
  },
  {
    time: "12:00 AM",
    code: "MILESTONE_09 // ROUND_01",
    title: "1st Round of Hackathon",
    description: "First official hackathon round — midnight evaluation of initial builds and progress.",
    location: "Code Rooms",
    icon: Code,
    highlight: true,
  },
];

const day2Events: TimelineEvent[] = [
  {
    time: "7:00 AM – 8:00 AM",
    code: "MILESTONE_10 // BREAKFAST",
    title: "Breakfast",
    description: "Morning breakfast served for all participants before Day 2 evaluations.",
    location: "Food Court",
    icon: Coffee,
  },
  {
    time: "10:00 AM",
    code: "MILESTONE_11 // ROUND_02",
    title: "2nd Round of Hackathon",
    description: "Second evaluation round to shortlist the finalist teams.",
    location: "Code Rooms",
    icon: Code,
    highlight: true,
  },
  {
    time: "11:00 AM",
    code: "MILESTONE_12 // SHORTLIST",
    title: "Top 10 Finalists Announced",
    description: "Official listing of the Top 10 finalist teams published on the website and groups.",
    location: "Website & Official Groups",
    icon: Zap,
    highlight: true,
  },
  {
    time: "11:30 AM – 1:30 PM",
    code: "MILESTONE_13 // FINAL_PPT",
    title: "PPT Presentation of Final Teams",
    description: "Top 10 finalist teams deliver their final presentations and live demos before the jury.",
    location: "Seminar Hall",
    icon: Award,
    highlight: true,
  },
  {
    time: "1:30 PM",
    code: "MILESTONE_14 // TOP_3",
    title: "Top 3 Finalists Announcement",
    description: "Declaration of the Top 3 winning teams of ENIGMA 2.0.",
    location: "Seminar Hall",
    icon: Trophy,
    highlight: true,
  },
  {
    time: "2:00 PM",
    code: "MILESTONE_15 // PODIUM",
    title: "Prize Distribution",
    description: "Awards ceremony celebrating winners with cash prizes, swags, certificates, and closing remarks.",
    location: "Seminar Hall",
    icon: Trophy,
    highlight: true,
  },
];

export default function ScheduleSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();
  const [activeDay, setActiveDay] = useState<"day1" | "day2">("day1");

  const events = activeDay === "day1" ? day1Events : day2Events;

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
      {/* Minimal decorations - hidden on mobile */}
      <div className="hidden lg:block pointer-events-none">
        <div className="absolute left-8 top-0 w-px h-full bg-border" />
        <div className="absolute right-8 top-0 w-px h-full bg-border" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-10 sm:mb-12 transition-opacity duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] mb-3 sm:mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>17–18 Dec 2026 · 3:00 PM – 3:00 PM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-foreground tracking-tight">
            Event <span className="text-primary">Timeline &amp; Schedule</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground font-mono mt-3 max-w-xl mx-auto">
            Every milestone meticulously planned for the 24-hour ENIGMA 2.0 hackathon experience.
          </p>
        </div>

        {/* Day Selector Segmented Toggle */}
        <div className="flex items-center justify-center mb-10 sm:mb-14">
          <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1 bg-card/60 border border-border shadow-xs">
            <button
              type="button"
              onClick={() => setActiveDay("day1")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
                activeDay === "day1"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>DAY 1: 17 DEC 2026</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveDay("day2")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
                activeDay === "day2"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>DAY 2: 18 DEC 2026</span>
            </button>
          </div>
        </div>

        {/* Center-Aligned Alternating Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Vertical Line */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-border" />

          <div className="space-y-6 sm:space-y-8">
            {events.map((event, idx) => {
              const Icon = event.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={`${activeDay}-${event.code}`}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 transition-opacity duration-500 ${
                    isEven ? "sm:flex-row-reverse" : ""
                  } ${isVisible ? "opacity-100" : "opacity-0"}`}
                  style={{ transitionDelay: isVisible ? `${idx * 50}ms` : "0ms" }}
                >
                  {/* Content Card */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0 ${isEven ? "sm:text-right" : "sm:text-left"}`}>
                    <div
                      className={`group bg-card/40 backdrop-blur-sm border p-5 shadow-sm transition-all duration-300 hover:border-primary/60 hover:shadow-md ${
                        event.highlight ? "border-primary/35" : "border-border"
                      }`}
                    >
                      <div className={`flex flex-wrap items-center gap-2 mb-2 ${isEven ? "sm:justify-end" : "sm:justify-start"}`}>
                        <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-mono font-bold border border-primary/30">
                          {event.time}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                          <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{event.location}</span>
                        </span>
                      </div>

                      <div className="text-[10px] font-mono uppercase tracking-wider text-primary/75 mb-1">
                        {event.code}
                      </div>

                      <h3 className="text-base sm:text-lg font-serif font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div
                    className={`absolute left-4 sm:left-1/2 -translate-x-1/2 top-5 sm:top-auto flex items-center justify-center w-8 h-8 bg-background border-2 z-10 shadow-sm ${
                      event.highlight ? "border-primary text-primary" : "border-primary/60 text-primary/80"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
