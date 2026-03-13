const CRYSTAL_IMG =
  "https://images.unsplash.com/photo-1665786533500-a1849261fb42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWV0aHlzdCUyMGNyeXN0YWwlMjBoZWFsaW5nJTIwc3RvbmVzJTIwZGFya3xlbnwxfHx8fDE3NzMzODkzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080";

const pillars = [
  {
    num: "01",
    title: "晶石甄选",
    desc: "每一颗水晶皆经严格筛选，从产地到能量品质层层把关，确保为您呈现最纯粹的天然灵石。",
  },
  {
    num: "02",
    title: "命理定制",
    desc: "融合脉轮体系与东方五行哲学，结合个人命理信息，为每位客户量身设计专属能量配置。",
  },
  {
    num: "03",
    title: "匠心工艺",
    desc: "每一串手串均由工匠手工穿制，细节处理一丝不苟，将美学与灵性完美融合于方寸之间。",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      style={{ background: "#080808", position: "relative" }}
      className="py-32 px-8"
    >
      {/* Top gold divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "80px",
          background:
            "linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-6 mb-16">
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
            About Us
          </span>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text */}
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#F5F0E8",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 300,
                lineHeight: 1.3,
                letterSpacing: "0.04em",
                marginBottom: "2rem",
              }}
            >
              灵性与奢华的
              <br />
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>
                极致交汇
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(232,213,163,0.65)",
                fontSize: "0.82rem",
                lineHeight: "2",
                letterSpacing: "0.04em",
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              Lux Anima，拉丁语意为"灵魂之光"。我们相信，每个人都拥有独一无二的能量频率，而天然水晶正是这种频率最忠实的共鸣载体。
            </p>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: "rgba(232,213,163,0.55)",
                fontSize: "0.82rem",
                lineHeight: "2",
                letterSpacing: "0.04em",
                fontWeight: 300,
              }}
            >
              我们将西方脉轮体系与东方五行哲学融于一体，以命理学为蓝本，为每一位客户打造专属的高级定制水晶手串，让灵性力量以最优雅的形式陪伴日常。
            </p>
          </div>

          {/* Image */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: "-16px",
                left: "-16px",
                right: "16px",
                bottom: "16px",
                border: "1px solid rgba(201,168,76,0.2)",
                pointerEvents: "none",
              }}
            />
            <img
              src={CRYSTAL_IMG}
              alt="Crystal healing stones"
              style={{
                width: "100%",
                height: "420px",
                objectFit: "cover",
                filter: "brightness(0.85) saturate(0.9)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 60%)",
              }}
            />
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <div
              key={p.num}
              style={{
                borderTop: "1px solid rgba(201,168,76,0.25)",
                paddingTop: "2rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "rgba(201,168,76,0.3)",
                  fontSize: "2.5rem",
                  fontWeight: 300,
                  display: "block",
                  marginBottom: "1rem",
                  letterSpacing: "0.05em",
                }}
              >
                {p.num}
              </span>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#E8D5A3",
                  fontSize: "1.3rem",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                  marginBottom: "0.75rem",
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: "rgba(232,213,163,0.5)",
                  fontSize: "0.75rem",
                  lineHeight: "1.9",
                  fontWeight: 300,
                  letterSpacing: "0.03em",
                }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
