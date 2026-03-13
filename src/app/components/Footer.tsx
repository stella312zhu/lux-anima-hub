const footerLinks = [
  {
    heading: "产品与服务",
    links: [
      { label: "脉轮水晶系列", href: "#craftsmanship" },
      { label: "五行水晶系列", href: "#craftsmanship" },
      { label: "命理咨询", href: "#destiny" },
      { label: "高级定制", href: "#craftsmanship" },
    ],
  },
  {
    heading: "数字平台",
    links: [
      { label: "会员中心", href: "#platform" },
      { label: "五行测试", href: "#platform" },
      { label: "MBTI 小程序（即将上线）", href: "#platform" },
    ],
  },
  {
    heading: "关于品牌",
    links: [
      { label: "品牌理念", href: "#about" },
      { label: "联系我们", href: "#contact" },
    ],
  },
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      style={{
        background: "#050505",
        borderTop: "1px solid rgba(201,168,76,0.15)",
      }}
    >
      {/* Contact strip */}
      <div
        style={{
          borderBottom: "1px solid rgba(201,168,76,0.1)",
          padding: "4rem 2rem",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#F5F0E8",
                fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
                fontWeight: 300,
                letterSpacing: "0.06em",
                marginBottom: "0.5rem",
              }}
            >
              开启您的
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>
                {" "}灵性之旅
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(232,213,163,0.4)",
                fontSize: "0.75rem",
                letterSpacing: "0.06em",
                fontWeight: 300,
              }}
            >
              预约一对一咨询，定制属于您的能量手串
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              style={{
                fontFamily: "'Montserrat', sans-serif",
                background: "#C9A84C",
                border: "1px solid #C9A84C",
                color: "#080808",
                letterSpacing: "0.22em",
                fontSize: "0.62rem",
                padding: "14px 36px",
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "transparent";
                el.style.color = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#C9A84C";
                el.style.color = "#080808";
              }}
            >
              立即预约
            </button>
            <button
              style={{
                fontFamily: "'Montserrat', sans-serif",
                background: "transparent",
                border: "1px solid rgba(201,168,76,0.3)",
                color: "rgba(232,213,163,0.6)",
                letterSpacing: "0.22em",
                fontSize: "0.62rem",
                padding: "14px 36px",
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(201,168,76,0.55)";
                el.style.color = "rgba(232,213,163,0.9)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(201,168,76,0.3)";
                el.style.color = "rgba(232,213,163,0.6)";
              }}
            >
              微信咨询
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#C9A84C",
                  letterSpacing: "0.25em",
                  fontSize: "1.3rem",
                  fontWeight: 500,
                  display: "block",
                }}
              >
                LUX ANIMA
              </span>
              <span
                style={{
                  color: "rgba(201,168,76,0.4)",
                  letterSpacing: "0.35em",
                  fontSize: "0.5rem",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 300,
                }}
              >
                灵魂之光
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(232,213,163,0.35)",
                fontSize: "0.7rem",
                lineHeight: "1.9",
                fontWeight: 300,
                letterSpacing: "0.03em",
              }}
            >
              以晶石为媒，以命理为镜，
              <br />
              照见内在之光，成就灵性生活美学。
            </p>
            {/* Decorative divider */}
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(201,168,76,0.3)",
                margin: "1.5rem 0",
              }}
            />
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(201,168,76,0.35)",
                fontSize: "0.62rem",
                letterSpacing: "0.12em",
                fontWeight: 300,
              }}
            >
              Crystal · Chakra · Five Elements
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h4
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: "rgba(201,168,76,0.65)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  marginBottom: "1.5rem",
                }}
              >
                {col.heading}
              </h4>
              <ul style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        color: "rgba(232,213,163,0.35)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.05em",
                        fontWeight: 300,
                        cursor: "pointer",
                        background: "none",
                        border: "none",
                        padding: 0,
                        textAlign: "left",
                        transition: "color 0.3s",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color =
                          "rgba(232,213,163,0.35)";
                      }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(201,168,76,0.1)",
            marginTop: "4rem",
            paddingTop: "2rem",
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: "rgba(232,213,163,0.2)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              fontWeight: 300,
            }}
          >
            &copy; 2025 Lux Anima. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "rgba(201,168,76,0.2)",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              fontStyle: "italic",
            }}
          >
            Lux ex crystallo, anima ex stellis.
          </p>
        </div>
      </div>
    </footer>
  );
}
