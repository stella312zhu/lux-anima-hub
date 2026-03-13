import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../../i18n";

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const navLinks = [
    { label: t("nav.brand"), href: "#about" },
    { label: t("nav.craftsmanship"), href: "#craftsmanship" },
    { label: t("nav.destiny"), href: "#destiny" },
    { label: t("nav.platform"), href: "#platform" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) ||
    LANGUAGES.find((l) => i18n.language.startsWith(l.code)) ||
    LANGUAGES[0];

  const isRTL = i18n.language === "ar";

  return (
    <nav
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        fontFamily: "'Montserrat', sans-serif",
        transition: "background 0.5s ease, border-color 0.5s ease",
        background: scrolled ? "rgba(8,8,8,0.96)" : "transparent",
        borderBottom: scrolled
          ? "1px solid rgba(201,168,76,0.2)"
          : "1px solid transparent",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex flex-col items-start gap-0 cursor-pointer"
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C9A84C",
              letterSpacing: "0.25em",
              fontSize: "1.35rem",
              fontWeight: 500,
            }}
          >
            LUX ANIMA
          </span>
          <span
            style={{
              color: "rgba(201,168,76,0.55)",
              letterSpacing: "0.35em",
              fontSize: "0.52rem",
              fontWeight: 300,
            }}
          >
            {t("nav.subtitle")}
          </span>
        </button>

        {/* Desktop Links + Lang Switcher */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  style={{
                    color: "rgba(232,213,163,0.75)",
                    letterSpacing: "0.12em",
                    fontSize: "0.72rem",
                    fontWeight: 400,
                    transition: "color 0.3s",
                  }}
                  className="cursor-pointer uppercase"
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "#C9A84C")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color =
                      "rgba(232,213,163,0.75)")
                  }
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Language Switcher */}
          <div ref={langRef} style={{ position: "relative" }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{
                color: "#C9A84C",
                fontSize: "0.62rem",
                letterSpacing: "0.15em",
                border: "1px solid rgba(201,168,76,0.35)",
                padding: "5px 12px",
                cursor: "pointer",
                background: "transparent",
                transition: "border-color 0.3s",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(201,168,76,0.7)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(201,168,76,0.35)";
              }}
            >
              {currentLang.label}
              <span style={{ fontSize: "0.5rem", opacity: 0.6 }}>▼</span>
            </button>

            {langOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 8px)",
                  right: 0,
                  background: "rgba(8,8,8,0.97)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  minWidth: "100px",
                  zIndex: 100,
                }}
              >
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      i18n.changeLanguage(lang.code);
                      setLangOpen(false);
                    }}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: "8px 14px",
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                      color:
                        i18n.language === lang.code
                          ? "#C9A84C"
                          : "rgba(232,213,163,0.6)",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        i18n.language === lang.code
                          ? "#C9A84C"
                          : "rgba(232,213,163,0.6)";
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-[5px] cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                background: "#C9A84C",
                width: i === 1 ? "18px" : "24px",
                height: "1px",
                display: "block",
                transition: "all 0.3s",
                marginLeft: i === 1 ? "auto" : "0",
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(8,8,8,0.98)",
            borderTop: "1px solid rgba(201,168,76,0.15)",
          }}
          className="md:hidden absolute top-full left-0 right-0 px-8 py-6"
        >
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  style={{
                    color: "rgba(232,213,163,0.8)",
                    letterSpacing: "0.15em",
                    fontSize: "0.75rem",
                  }}
                  className="uppercase cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Language Switcher */}
          <div
            style={{
              marginTop: "1.5rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(201,168,76,0.1)",
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  i18n.changeLanguage(lang.code);
                  setMenuOpen(false);
                }}
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.1em",
                  padding: "4px 10px",
                  border: `1px solid ${i18n.language === lang.code ? "rgba(201,168,76,0.6)" : "rgba(201,168,76,0.2)"}`,
                  color:
                    i18n.language === lang.code
                      ? "#C9A84C"
                      : "rgba(232,213,163,0.5)",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
