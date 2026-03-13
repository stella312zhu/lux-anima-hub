import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1618593422919-6652eb784310?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0aWNhbCUyMGNlbGVzdGlhbCUyMGRhcmslMjBnb2xkJTIwbHV4dXJ5fGVufDF8fHx8MTc3MzM4OTM0N3ww&ixlib=rb-4.1.0&q=80&w=1080";

export function HeroSection() {
  const { t } = useTranslation();
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (lineRef.current) {
        lineRef.current.style.width = "120px";
      }
    }, 600);
    return () => clearTimeout(timeout);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        background: "#080808",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
      className="flex items-center justify-center"
    >
      {/* Background image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.18,
        }}
      />

      {/* Radial vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.85) 70%, rgba(8,8,8,1) 100%)",
        }}
      />

      {/* Gold top border line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #C9A84C, transparent)",
        }}
      />

      {/* Content */}
      <div
        style={{ position: "relative", zIndex: 10, textAlign: "center" }}
        className="px-8 max-w-5xl mx-auto"
      >
        {/* Eyebrow label */}
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            color: "#C9A84C",
            letterSpacing: "0.4em",
            fontSize: "0.65rem",
            fontWeight: 400,
            marginBottom: "2rem",
          }}
          className="uppercase"
        >
          {t("hero.eyebrow")}
        </p>

        {/* Brand name */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F5F0E8",
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            fontWeight: 300,
            letterSpacing: "0.18em",
            lineHeight: 1.05,
            marginBottom: "0",
          }}
        >
          LUX
        </h1>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C9A84C",
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            fontWeight: 300,
            letterSpacing: "0.18em",
            lineHeight: 1.05,
            marginBottom: "1.5rem",
          }}
        >
          ANIMA
        </h1>

        {/* Animated gold line */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "2rem",
          }}
        >
          <div
            ref={lineRef}
            style={{
              height: "1px",
              width: "0px",
              background:
                "linear-gradient(90deg, transparent, #C9A84C, transparent)",
              transition: "width 1.2s ease",
            }}
          />
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "rgba(232,213,163,0.8)",
            fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
            fontWeight: 300,
            letterSpacing: "0.08em",
            fontStyle: "italic",
            marginBottom: "1rem",
          }}
        >
          {t("hero.tagline")}
        </p>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            color: "rgba(201,168,76,0.55)",
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            fontWeight: 300,
            marginBottom: "3.5rem",
          }}
          className="uppercase"
        >
          Crystal · Chakra · Five Elements · Destiny
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("#craftsmanship")}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              background: "transparent",
              border: "1px solid #C9A84C",
              color: "#C9A84C",
              letterSpacing: "0.25em",
              fontSize: "0.65rem",
              padding: "14px 40px",
              cursor: "pointer",
              transition: "all 0.35s ease",
              textTransform: "uppercase",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "#C9A84C";
              el.style.color = "#080808";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "transparent";
              el.style.color = "#C9A84C";
            }}
          >
            {t("hero.cta1")}
          </button>
          <button
            onClick={() => scrollTo("#platform")}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              background: "transparent",
              border: "1px solid rgba(201,168,76,0.3)",
              color: "rgba(232,213,163,0.6)",
              letterSpacing: "0.25em",
              fontSize: "0.65rem",
              padding: "14px 40px",
              cursor: "pointer",
              transition: "all 0.35s ease",
              textTransform: "uppercase",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(201,168,76,0.6)";
              el.style.color = "rgba(232,213,163,0.9)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(201,168,76,0.3)";
              el.style.color = "rgba(232,213,163,0.6)";
            }}
          >
            {t("hero.cta2")}
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            color: "rgba(201,168,76,0.4)",
            fontSize: "0.55rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
      `}</style>
    </section>
  );
}
