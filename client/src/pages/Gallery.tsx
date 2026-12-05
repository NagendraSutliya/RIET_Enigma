import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { Button } from "@/components/ui/button";
import { TechCorner } from "@/components/TechDecorations";
import { galleryArchivePhotos, homeSlides } from "@/data/momentsData";

type GalleryFilter = "archive" | "all" | "highlights";

interface DisplayPhoto {
  src: string;
  title: string;
  subtitle?: string;
}

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("archive");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const archiveItems: DisplayPhoto[] = galleryArchivePhotos.map((p) => ({
    src: p.image,
    title: p.label,
    subtitle: "ENIGMA Campus Moments",
  }));

  const highlightItems: DisplayPhoto[] = homeSlides.map((s) => ({
    src: s.image,
    title: s.caption,
    subtitle: s.tag,
  }));

  const visiblePhotos: DisplayPhoto[] =
    filter === "archive"
      ? archiveItems
      : filter === "highlights"
        ? highlightItems
        : [...archiveItems, ...highlightItems];

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-16 sm:pb-24 relative overflow-hidden">
        {/* Side architectural lines */}
        <div className="hidden lg:block pointer-events-none">
          <div className="absolute left-8 top-0 w-px h-full bg-border" />
          <div className="absolute right-8 top-0 w-px h-full bg-border" />
        </div>

        <div className="hidden sm:block pointer-events-none">
          <TechCorner position="tl" />
          <TechCorner position="tr" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-14 relative z-10">
          {/* Top Back Action */}
          <div className="mb-8">
            <Link href="/">
              <Button
                variant="outline"
                size="sm"
                className="rounded-none font-mono text-xs uppercase tracking-wider border-border hover:border-primary/60 hover:text-primary cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
              <Camera className="w-3.5 h-3.5 text-primary" />
              <span>
                <span className="text-primary">[</span> ENIGMA PHOTO ARCHIVE <span className="text-primary">]</span>
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-foreground mb-3">
              More Event <span className="text-primary">Moments</span>
            </h1>
            <p className="text-xs sm:text-sm font-mono text-muted-foreground max-w-xl mx-auto">
              Browse behind-the-scenes coding marathons, mentoring sessions, campus festivities, and winning memories.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => {
                setFilter("archive");
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                filter === "archive"
                  ? "bg-primary text-primary-foreground border-primary font-bold"
                  : "bg-card/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <Images className="w-3.5 h-3.5" />
              <span>Gallery Archive ({archiveItems.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setFilter("highlights");
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                filter === "highlights"
                  ? "bg-primary text-primary-foreground border-primary font-bold"
                  : "bg-card/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span>Homepage Highlights ({highlightItems.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                filter === "all"
                  ? "bg-primary text-primary-foreground border-primary font-bold"
                  : "bg-card/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span>All Photos ({archiveItems.length + highlightItems.length})</span>
            </button>
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={`${filter}-${photo.src}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative aspect-[4/3] overflow-hidden border border-border bg-card/40 hover:border-primary/60 transition-all duration-300 shadow-sm hover:shadow-xl text-left cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-end">
                    <span className="p-2 bg-black/70 border border-primary/50 text-primary">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    {photo.subtitle && (
                      <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-0.5">
                        {photo.subtitle}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm font-serif font-bold text-white line-clamp-1">
                      {photo.title}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedIndex !== null && visiblePhotos[selectedIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close photo preview"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 bg-white/10 hover:bg-primary text-white hover:text-primary-foreground border border-white/20 transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-white/10 hover:bg-primary text-white hover:text-primary-foreground border border-white/20 transition-colors cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div
            className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visiblePhotos[selectedIndex].src}
              alt={visiblePhotos[selectedIndex].title}
              className="max-h-[75vh] w-auto max-w-full object-contain border border-white/15 shadow-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 w-full max-w-3xl text-white">
              <div>
                {visiblePhotos[selectedIndex].subtitle && (
                  <p className="text-[11px] font-mono uppercase tracking-wider text-primary">
                    {visiblePhotos[selectedIndex].subtitle}
                  </p>
                )}
                <h3 className="text-sm sm:text-base font-serif font-bold">
                  {visiblePhotos[selectedIndex].title}
                </h3>
              </div>
              <span className="text-xs font-mono text-white/70">
                {selectedIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-white/10 hover:bg-primary text-white hover:text-primary-foreground border border-white/20 transition-colors cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      )}

      <FooterSection />
    </div>
  );
}
