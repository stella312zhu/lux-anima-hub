import { useTranslation } from "react-i18next";

const WUXING_IMG =
  "https://images.unsplash.com/photo-1763994683525-885156ac4aa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW5nJTIwc2h1aSUyMGZpdmUlMjBlbGVtZW50cyUyMHdhdGVyJTIwZmlyZSUyMHdvb2R8ZW58MXx8fHwxNzczMzg5MzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080";

const platforms = [
  {
    id: "membership",
    label: "Member",
    titleKey: "platform.memberTitle",
    titleEnKey: "platform.memberTitleEn",
    descKey: "platform.memberDesc",
    detailKey: "platform.memberDetail",
    status: "active",
    statusTextKey: "platform.memberCta",
    href: "https://vip.planet077.com",
    icon: "M",
  },
  {
    id: "wuxing",
    label: "Five Elements",
    titleKey: "platform.wuxingTitle",
    titleEnKey: "platform.wuxingTitleEn",
    descKey: "platform.wuxingDesc",
    detailKey: "platform.wuxingDetail",
    status: "active",
    statusTextKey: "platform.wuxingCta",
    href: "https://wuxing-tools.pages.dev/",
    icon: "五",
  },
  {
    id: "mbti",
    label: "MBTI",
    titleKey: "platform.mbtiTitle",
    titleEnKey: "platform.mbtiTitleEn",
    descKey: "platform.mbtiDesc",
    detailKey: "platform.mbtiDetail",
    status: "coming",
    statusTextKey: "platform.mbtiCta",
    href: null,
    icon: "M·B",
  },
];

export function PlatformSection() {
  const { t } = useTranslation();
  return (
    <section
      id="platform"
      style={{ background: "#080808", position: "relative" }}
      className="py-32 px-8"
    >
      {/* Decorative line top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto">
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
            Digital Platform
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F5F0E8",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 300,
              letterSpacing: "0.04em",
            }}
          >
            {t("platform.title")}
            <span style={{ color: "#C9A84C" }}> {t("platform.titleAccent")}</span>
          </h2>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: "rgba(232,213,163,0.4)",
              fontSize: "0.72rem",
              letterSpacing: "0.06em",
              fontWeight: 300,
              maxWidth: "320px",
            }}
          >
            {t("platform.subtitle")}
          </p>
        </div>

        {/* Platform cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${platform.status === "coming" ? "rgba(201,168,76,0.1)" : "rgba(201,168,76,0.22)"}`,
                padding: "2.5rem",
                position: "relative",
                transition: "border-color 0.3s, background 0.3s",
                cursor: platform.status === "coming" ? "default" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (platform.status !== "coming") {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,168,76,0.5)";
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(201,168,76,0.04)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  platform.status === "coming"
                    ? "rgba(201,168,76,0.1)"
                    : "rgba(201,168,76,0.22)";
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(255,255,255,0.02)";
              }}
            >
              {/* Status badge */}
              {platform.status === "coming" && (
                <div
                  style={{
                    position: "absolute",
                    top: "1.5rem",
                    right: "1.5rem",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    color: "rgba(201,168,76,0.5)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    padding: "3px 10px",
                    textTransform: "uppercase",
                  }}
                >
                  Coming Soon
                </div>
              )}

              {/* Icon */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  border: `1px solid ${platform.status === "coming" ? "rgba(201,168,76,0.15)" : "rgba(201,168,76,0.35)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "2rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color:
                      platform.status === "coming"
                        ? "rgba(201,168,76,0.35)"
                        : "#C9A84C",
                    fontSize: "1.1rem",
                    fontWeight: 400,
                  }}
                >
                  {platform.icon}
                </span>
              </div>

              {/* Label */}
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: "rgba(201,168,76,0.45)",
                  fontSize: "0.58rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "0.6rem",
                }}
              >
                {platform.label}
              </span>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color:
                    platform.status === "coming"
                      ? "rgba(245,240,232,0.4)"
                      : "#F5F0E8",
                  fontSize: "1.5rem",
                  fontWeight: 400,
                  letterSpacing: "0.05em",
                  marginBottom: "0.4rem",
                }}
              >
                {t(platform.titleKey)}
              </h3>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "rgba(201,168,76,0.35)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  marginBottom: "1.5rem",
                  fontStyle: "italic",
                }}
              >
                {t(platform.titleEnKey)}
              </p>

              {/* Divider */}
              <div
                style={{
                  width: "32px",
                  height: "1px",
                  background:
                    platform.status === "coming"
                      ? "rgba(201,168,76,0.2)"
                      : "#C9A84C",
                  marginBottom: "1.5rem",
                }}
              />

              {/* Desc */}
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: "rgba(232,213,163,0.5)",
                  fontSize: "0.73rem",
                  lineHeight: "1.9",
                  fontWeight: 300,
                  letterSpacing: "0.02em",
                  marginBottom: "0.8rem",
                }}
              >
                {t(platform.descKey)}
              </p>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: "rgba(232,213,163,0.35)",
                  fontSize: "0.7rem",
                  lineHeight: "1.85",
                  fontWeight: 300,
                  letterSpacing: "0.02em",
                  marginBottom: "2rem",
                }}
              >
                {t(platform.detailKey)}
              </p>

              {/* CTA */}
              {platform.status === "active" ? (
                <a
                  href={platform.href || "#"}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#C9A84C",
                    fontSize: "0.62rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    transition: "gap 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.gap = "14px";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.gap = "8px";
                  }}
                >
                  {t(platform.statusTextKey)}
                  <span style={{ fontSize: "0.9rem" }}>→</span>
                </a>
              ) : (
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "rgba(201,168,76,0.3)",
                    fontSize: "0.62rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {t(platform.statusTextKey)}
                </div>
              )}

              {/* QR placeholder for mini programs */}
              {platform.id === "mbti" && (
                <div
                  style={{
                    marginTop: "1.5rem",
                    width: "72px",
                    height: "72px",
                    border: "1px solid rgba(201,168,76,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: "rgba(201,168,76,0.2)",
                      fontSize: "0.45rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      textAlign: "center",
                      lineHeight: "1.6",
                    }}
                  >
                    小程序码
                    <br />
                    待上线
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Five elements image accent */}
        <div
          style={{
            marginTop: "6rem",
            position: "relative",
            overflow: "hidden",
            height: "220px",
          }}
        >
          <img
            src={WUXING_IMG}
            alt="Five Elements"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 40%",
              filter: "brightness(0.3) saturate(0.6)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(8,8,8,0.9) 0%, transparent 40%, rgba(8,8,8,0.9) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "rgba(201,168,76,0.7)",
                fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                fontWeight: 300,
                letterSpacing: "0.15em",
                fontStyle: "italic",
              }}
            >
              金 · 木 · 水 · 火 · 土
            </p>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(201,168,76,0.3)",
                fontSize: "0.6rem",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
              }}
            >
              Metal · Wood · Water · Fire · Earth
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
