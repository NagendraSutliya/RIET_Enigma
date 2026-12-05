import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Camera, Images, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { TechCorner } from "./TechDecorations";
import { homeSlides } from "@/data/momentsData";

export default function EventCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % homeSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + homeSlides.length) % homeSlides.length);
  };

  // Auto-play slideshow every 5 seconds (pauses on mouse hover)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % homeSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="moments" ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden border-t border-border">
      {/* Tech corner decorations */}
      <div className="hidden sm:block">
        <TechCorner position="tl" />
        <TechCorner position="tr" />
        <TechCorner position="bl" />
        <TechCorner position="br" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-8 sm:mb-12 lg:mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
            <Camera className="w-3.5 h-3.5 text-primary" />
            <span>
              <span className="text-primary">[</span> EVENT GALLERY <span className="text-primary">]</span>
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-foreground mb-3" data-testid="text-event-moments-title">
            Event Moments
          </h2>
          <p className="text-xs sm:text-sm font-mono text-muted-foreground max-w-xl mx-auto">
            Relive the high-voltage energy, sleepless coding sprints, and triumph of ENIGMA hackathons.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className={`relative max-w-5xl mx-auto group transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Card className="overflow-hidden border border-border hover:border-primary/50 bg-card/80 shadow-2xl transition-all duration-500 rounded-none">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] md:aspect-[16/8] overflow-hidden bg-black/40">
              <img
                src={homeSlides[currentSlide].image}
                alt={homeSlides[currentSlide].caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-105"
                data-testid={`img-carousel-${currentSlide}`}
                key={currentSlide}
              />

              {/* Top Meta Tag */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2">
                <span className="px-3 py-1 bg-black/75 border border-primary/40 text-primary font-mono text-[10px] sm:text-xs uppercase tracking-widest backdrop-blur-md">
                  {homeSlides[currentSlide].tag}
                </span>
                {/* <span className="px-2.5 py-1 bg-black/65 border border-white/15 text-white/80 font-mono text-[10px] sm:text-xs backdrop-blur-md">
                  {currentSlide + 1} / {homeSlides.length}
                </span> */}
              </div>

              {/* Bottom Gradient Scrim, Caption & Bottom-Right Gallery Button */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-8 lg:p-10 z-20">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
                  <div className="max-w-2xl">
                    <h3 className="text-lg sm:text-3xl lg:text-4xl font-serif font-bold text-white mb-1 sm:mb-2 tracking-tight drop-shadow-md" data-testid="text-carousel-caption">
                      {homeSlides[currentSlide].caption}
                    </h3>
                    <p className="text-[11px] sm:text-base text-white/80 drop-shadow line-clamp-2 sm:line-clamp-none">
                      {homeSlides[currentSlide].description}
                    </p>
                  </div>

                  <Link href="/gallery" className="self-end sm:self-auto flex-shrink-0">
                    <Button
                      size="sm"
                      className="rounded-none font-mono uppercase tracking-wider text-[10px] sm:text-xs px-3.5 py-2 h-auto bg-black/75 hover:bg-primary border border-primary/70 text-white hover:text-primary-foreground backdrop-blur-md transition-all duration-300 shadow-lg group/gallery cursor-pointer"
                      data-testid="button-more-images"
                    >
                      <Images className="w-3.5 h-3.5 mr-1.5 text-primary group-hover/gallery:text-primary-foreground transition-colors" />
                      <span>More Images</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover/gallery:translate-x-0.5 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-3 sm:px-5 pointer-events-none z-20">
            <Button
              size="icon"
              variant="outline"
              className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-none border border-border bg-background/80 hover:bg-primary hover:border-primary text-foreground hover:text-primary-foreground backdrop-blur-md transition-all duration-300 shadow-lg"
              onClick={prevSlide}
              data-testid="button-carousel-prev"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <Button
              size="icon"
              variant="outline"
              className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-none border border-border bg-background/80 hover:bg-primary hover:border-primary text-foreground hover:text-primary-foreground backdrop-blur-md transition-all duration-300 shadow-lg"
              onClick={nextSlide}
              data-testid="button-carousel-next"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Thumbnail / Dot Previews */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-6">
            {homeSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`transition-all duration-300 cursor-pointer ${
                  index === currentSlide
                    ? "w-10 sm:w-14 h-2 bg-primary shadow-[0_0_10px_rgba(34,197,94,0.6)]"
                    : "w-3 sm:w-4 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
                onClick={() => setCurrentSlide(index)}
                data-testid={`button-carousel-dot-${index}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
