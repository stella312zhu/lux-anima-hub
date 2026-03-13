import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "品牌", href: "#about" },
    { label: "水晶定制", href: "#craftsmanship" },
    { label: "命理服务", href: "#destiny" },
    { label: "数字平台", href: "#platform" },
    { label: "联系我们", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        fontFamily: "'Montserrat', sans-serif",
        transition: "background 0.5s ease, border-color 0.5s ease",
        background: scrolled
          ? "rgba(8,8,8,0.96)"
          : "transparent",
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
            灵魂之光
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10">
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
                className="hover:text-[#C9A84C] cursor-pointer uppercase"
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
        </div>
      )}
    </nav>
  );
}
