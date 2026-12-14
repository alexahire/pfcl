import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// ─── Types ───────────────────────────────────────────────
export interface SlideData {
    title: string;
    description: string;
    image: string;
    alt: string;
    buttonText: string;
    path: string;
}

function normalizeImagePath(src: string) {
    if (!src) return "/images/slider/slider0.png";
    if (src.startsWith("http") || src.startsWith("/") || src.startsWith("data:")) {
        return src;
    }
    return `/${src}`;
}

interface HeroSliderProps {
    slides: SlideData[];
    autoPlayInterval?: number;       // ms  (default 5000)
    height?: string;                  // Tailwind height class
    overlayOpacity?: string;          // e.g. "bg-black/50"
    accentColor?: string;             // Tailwind color prefix e.g. "green"
}

// ─── Component ───────────────────────────────────────────
const HeroSlider: React.FC<HeroSliderProps> = ({
    slides,
    autoPlayInterval = 5000,
    height = "h-[75vh] min-h-[520px]",
    overlayOpacity = "bg-black/50",
    accentColor = "green",
}) => {
    const [currentSlide, setCurrentSlide] = useState<number>(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

    // ── Helpers ──────────────────────────────────────────
    const totalSlides = slides.length;

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, [totalSlides]);

    const prevSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }, [totalSlides]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
        // pause auto-play briefly when user clicks a dot
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 6000);
    };

    // ── Auto-play ────────────────────────────────────────
    useEffect(() => {
        if (!isAutoPlaying) return;

        const id = window.setInterval(nextSlide, autoPlayInterval);
        return () => window.clearInterval(id);
    }, [isAutoPlaying, autoPlayInterval, nextSlide]);

    // ── Keyboard navigation ──────────────────────────────
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prevSlide();
            if (e.key === "ArrowRight") nextSlide();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [nextSlide, prevSlide]);

    // ── Touch / swipe support ────────────────────────────
    const [touchStart, setTouchStart] = useState<number | null>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.touches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStart === null) return;
        const diff = touchStart - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? nextSlide() : prevSlide();
        }
        setTouchStart(null);
    };

    // ── Render ───────────────────────────────────────────
    return (
        <section className="relative" aria-label="Hero Slider">
            <div
                className={`relative ${height} overflow-hidden bg-gray-900`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {/* ── Slides Track ── */}
                <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {slides.map((slide, index) => (
                        <div key={index} className="relative min-w-full h-full">
                            {/* Background Image */}
                            <img
                                src={normalizeImagePath(slide.image)}
                                alt={slide.alt || slide.title}
                                loading={index === 0 ? "eager" : "lazy"}
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            {/* Overlay */}
                            <div className={`absolute inset-0 ${overlayOpacity}`} />

                            {/* Content */}
                            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-16 sm:px-20">
                                <div
                                    className={`max-w-2xl text-white transition-all duration-700 delay-200 ${index === currentSlide
                                            ? "translate-y-0 opacity-100"
                                            : "translate-y-8 opacity-0"
                                        }`}
                                >
                                    {/* Title — first slide gets <h1>, rest get <h2> */}
                                    {index === 0 ? (
                                        <h1 className="mb-4 whitespace-pre-line text-4xl font-black leading-tight sm:text-5xl lg:text-6xl drop-shadow-lg">
                                            {slide.title}
                                        </h1>
                                    ) : (
                                        <h2 className="mb-4 whitespace-pre-line text-4xl font-black leading-tight sm:text-5xl lg:text-6xl drop-shadow-lg">
                                            {slide.title}
                                        </h2>
                                    )}

                                    <p className="mb-8 max-w-xl text-base text-gray-100 sm:text-lg drop-shadow">
                                        {slide.description}
                                    </p>

                                    <Link
                                        to={slide.path}
                                        className={`inline-flex items-center gap-2 rounded-xl bg-${accentColor}-700 px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-${accentColor}-800`}
                                    >
                                        {slide.buttonText}
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Left Arrow ── */}
                <button
                    onClick={() => {
                        prevSlide();
                        setIsAutoPlaying(false);
                        setTimeout(() => setIsAutoPlaying(true), 6000);
                    }}
                    aria-label="Previous slide"
                    className="absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all hover:bg-white/30 hover:scale-110"
                >
                    <ChevronLeft size={24} />
                </button>

                {/* ── Right Arrow ── */}
                <button
                    onClick={() => {
                        nextSlide();
                        setIsAutoPlaying(false);
                        setTimeout(() => setIsAutoPlaying(true), 6000);
                    }}
                    aria-label="Next slide"
                    className="absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all hover:bg-white/30 hover:scale-110"
                >
                    <ChevronRight size={24} />
                </button>

                {/* ── Dots ── */}
                <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={currentSlide === index ? "true" : "false"}
                            className={`h-3 rounded-full transition-all duration-300 ${currentSlide === index
                                    ? `w-9 bg-${accentColor}-500 shadow-lg`
                                    : "w-3 bg-white/60 hover:bg-white"
                                }`}
                        />
                    ))}
                </div>

                {/* ── Progress Bar ── */}
                <div className="absolute bottom-0 left-0 z-20 h-1 w-full bg-white/10">
                    <div
                        className={`h-full bg-${accentColor}-500 transition-all duration-300`}
                        style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
                    />
                </div>
            </div>
        </section>
    );
};

export default HeroSlider;