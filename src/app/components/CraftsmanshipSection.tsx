import { useTranslation } from "react-i18next";

const BRACELET_IMG =
  "https://images.unsplash.com/photo-1546956923-f6ba9089ccde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjcnlzdGFsJTIwYnJhY2VsZXQlMjBkYXJrJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzMzODkzNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080";

const JEWELRY_IMG =
  "https://images.unsplash.com/photo-1758995115659-06a6cb5787eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwZ29sZCUyMGJsYWNrJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzMzODkzNTB8MA&ixlib=rb-4.1.0&q=80&w=1080";

export function CraftsmanshipSection() {
  const { t } = useTranslation();

  const collections = [
    {
      tag: t("craftsmanship.chakraTag"),
      tagEn: t("craftsmanship.chakraTagEn"),
      title: t("craftsmanship.chakraTitle"),
      subtitle: t("craftsmanship.chakraSubtitle"),
      desc: t("craftsmanship.chakraDesc"),
      stones: t("craftsmanship.chakraStones").split(","),
      img: BRACELET_IMG,
    },
    {
      tag: t("craftsmanship.wuxingTag"),
      tagEn: t("craftsmanship.wuxingTagEn"),
      title: t("craftsmanship.wuxingTitle"),
      subtitle: t("craftsmanship.wuxingSubtitle"),
      desc: t("craftsmanship.wuxingDesc"),
      stones: t("craftsmanship.wuxingStones").split(","),
      img: JEWELRY_IMG,
    },
  ];

  return (
    <section
      id="craftsmanship"
      style={{ background: "#0a0909", position: "relative" }}
      className="py-32 px-8"
    >
      {/* Background texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="max-w-7xl mx-auto" style={{ position: "relative" }}>
        {/* Header */}
        <div className="flex items-center gap-6 mb-6">
          <div
            style={{
              height: "1px",
              width: "48px",
              background: "#C9A84C",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: "#C9A84C",
              letterSpacing: "0.35em",
              fontSize: "0.62rem",
              fontWeight: 400,
            }}
            className="uppercase"
          >
            Craftsmanship
          </span>
        </div>

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F5F0E8",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 300,
            letterSpacing: "0.04em",
            marginBottom: "4rem",
          }}
        >
          {t("craftsmanship.heading")}
          <span style={{ color: "#C9A84C" }}> {t("craftsmanship.headingAccent")}</span>
        </h2>

        {/* Collections */}
        <div className="flex flex-col gap-20">
          {collections.map((col, idx) => (
            <div
              key={col.tag}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Image */}
              <div style={{ order: idx % 2 === 1 ? 2 : 1, position: "relative" }}>
                <img
                  src={col.img}
                  alt={col.title}
                  style={{
                    width: "100%",
                    height: "480px",
                    objectFit: "cover",
                    filter: "brightness(0.8) saturate(0.85)",
                  }}
                />
                {/* Gold corner accents */}
                <div
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: idx % 2 === 0 ? "auto" : "-10px",
                    right: idx % 2 === 0 ? "-10px" : "auto",
                    width: "40px",
                    height: "40px",
                    borderTop: "1px solid #C9A84C",
                    borderRight: idx % 2 === 0 ? "1px solid #C9A84C" : "none",
                    borderLeft: idx % 2 === 1 ? "1px solid #C9A84C" : "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "-10px",
                    left: idx % 2 === 1 ? "auto" : "-10px",
                    right: idx % 2 === 1 ? "-10px" : "auto",
                    width: "40px",
                    height: "40px",
                    borderBottom: "1px solid #C9A84C",
                    borderLeft: idx % 2 === 1 ? "none" : "1px solid #C9A84C",
                    borderRight: idx % 2 === 1 ? "1px solid #C9A84C" : "none",
                  }}
                />
                {/* Tag overlay */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "2rem",
                    left: idx % 2 === 1 ? "auto" : "2rem",
                    right: idx % 2 === 1 ? "2rem" : "auto",
                    background: "rgba(8,8,8,0.85)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    padding: "8px 18px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: "#C9A84C",
                      fontSize: "0.6rem",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                    }}
                  >
                    {col.tagEn}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ order: idx % 2 === 1 ? 1 : 2 }}>
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: "#C9A84C",
                    fontSize: "0.6rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "1.2rem",
                  }}
                >
                  {col.tag}
                </span>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#F5F0E8",
                    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                    fontWeight: 300,
                    letterSpacing: "0.06em",
                    marginBottom: "0.5rem",
                  }}
                >
                  {col.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "rgba(201,168,76,0.6)",
                    fontSize: "1rem",
                    fontStyle: "italic",
                    letterSpacing: "0.05em",
                    marginBottom: "1.5rem",
                  }}
                >
                  {col.subtitle}
                </p>
                <div
                  style={{
                    width: "40px",
                    height: "1px",
                    background: "#C9A84C",
                    marginBottom: "1.5rem",
                  }}
                />
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: "rgba(232,213,163,0.55)",
                    fontSize: "0.78rem",
                    lineHeight: "2",
                    fontWeight: 300,
                    letterSpacing: "0.03em",
                    marginBottom: "2rem",
                  }}
                >
                  {col.desc}
                </p>

                {/* Stones */}
                <div>
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: "rgba(201,168,76,0.5)",
                      fontSize: "0.58rem",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {t("craftsmanship.stonesLabel")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {col.stones.map((stone) => (
                      <span
                        key={stone}
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          border: "1px solid rgba(201,168,76,0.25)",
                          color: "rgba(232,213,163,0.6)",
                          fontSize: "0.65rem",
                          padding: "4px 12px",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {stone}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    marginTop: "2.5rem",
                    background: "transparent",
                    border: "1px solid #C9A84C",
                    color: "#C9A84C",
                    letterSpacing: "0.22em",
                    fontSize: "0.62rem",
                    padding: "13px 36px",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    transition: "all 0.3s ease",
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
                  {t("craftsmanship.cta")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
