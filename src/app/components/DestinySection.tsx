const DESTINY_IMG =
  "https://images.unsplash.com/photo-1706544898657-03261b19c21d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb2xvZ3klMjBudW1lcm9sb2d5JTIwY2VsZXN0aWFsJTIwY2hhcnQlMjBkYXJrfGVufDF8fHx8MTc3MzM4OTM1MHww&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    title: "八字命盘解读",
    desc: "以出生年月日时为据，解析天干地支与五行格局，洞察命格走势与潜在能量密码。",
  },
  {
    title: "紫微斗数",
    desc: "运用传统紫微斗数体系，绘制个人命盘，精准分析人生格局、事业、感情与财运走向。",
  },
  {
    title: "水晶能量配伍",
    desc: "结合命理分析结果，为客户提供专业的水晶能量配伍建议，以矿石能量辅助命运调和。",
  },
  {
    title: "年运流年分析",
    desc: "依据当年太岁与命盘互动，分析年度运势重点，提供趋吉避凶的实用指引。",
  },
];

export function DestinySection() {
  return (
    <section
      id="destiny"
      style={{
        background: "#070707",
        position: "relative",
        overflow: "hidden",
      }}
      className="py-32 px-8"
    >
      {/* Background image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${DESTINY_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.07,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(7,7,7,1) 40%, rgba(7,7,7,0.6) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto" style={{ position: "relative" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <div>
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
                Destiny
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#F5F0E8",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 300,
                letterSpacing: "0.04em",
                lineHeight: 1.3,
                marginBottom: "1.5rem",
              }}
            >
              命理学
              <br />
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>
                洞见命运之道
              </span>
            </h2>

            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(232,213,163,0.55)",
                fontSize: "0.8rem",
                lineHeight: "2.1",
                fontWeight: 300,
                letterSpacing: "0.04em",
                marginBottom: "2rem",
              }}
            >
              命理学并非束缚，而是一面镜子——帮助你看清自身的能量格局，顺势而为，在人生的洪流中找到属于自己的航道。
            </p>

            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(232,213,163,0.45)",
                fontSize: "0.78rem",
                lineHeight: "2",
                fontWeight: 300,
                letterSpacing: "0.03em",
                marginBottom: "3rem",
              }}
            >
              Lux Anima 的命理服务融合传统东方玄学与现代能量观念，为您提供深度个人化的解读体验，并将命理洞见直接转化为水晶能量的具体配伍方案。
            </p>

            <button
              style={{
                fontFamily: "'Montserrat', sans-serif",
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
              预约命理咨询
            </button>
          </div>

          {/* Right: service grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ border: "1px solid rgba(201,168,76,0.15)" }}>
            {services.map((svc, i) => (
              <div
                key={svc.title}
                style={{
                  padding: "2rem",
                  background: "rgba(8,8,8,0.7)",
                  borderRight: i % 2 === 0 ? "1px solid rgba(201,168,76,0.15)" : "none",
                  borderBottom: i < 2 ? "1px solid rgba(201,168,76,0.15)" : "none",
                  transition: "background 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(201,168,76,0.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(8,8,8,0.7)";
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "1px",
                    background: "#C9A84C",
                    marginBottom: "1.2rem",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#E8D5A3",
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    letterSpacing: "0.06em",
                    marginBottom: "0.75rem",
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: "rgba(232,213,163,0.45)",
                    fontSize: "0.72rem",
                    lineHeight: "1.9",
                    fontWeight: 300,
                    letterSpacing: "0.02em",
                  }}
                >
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
