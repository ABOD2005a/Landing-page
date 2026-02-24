import { useState, useEffect, useRef } from "react";

const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="16" fill="#0F172A" />
    <path
      d="M10 20 Q16 8 22 20"
      stroke="#DBEAFE"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="22" cy="20" r="3" fill="#3B82F6" />
    <circle cx="10" cy="20" r="2" fill="#DBEAFE" opacity="0.7" />
  </svg>
);

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M3 11L11 3M11 3H5M11 3V9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckCircle = ({ color = "#3B82F6" }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="8.5" stroke={color} />
    <path
      d="M5.5 9L8 11.5L12.5 7"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SparkleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6"/>
  </svg>
);

const LayersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
    <polyline points="2 17 12 22 22 17"/>
    <polyline points="2 12 12 17 22 12"/>
  </svg>
);

const WrenchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const PackageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

const TrendingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const services = [
  {
    icon: <SparkleIcon />,
    title: "Manufacturing & Assembly",
    desc: "High-capacity assembly solutions designed for diverse production needs and scalability.",
  },
  {
    icon: <LayersIcon />,
    title: "Tailored Production",
    desc: "Bespoke product development with flexible design and customization capabilities.",
  },
  {
    icon: <WrenchIcon />,
    title: "Quality Assurance",
    desc: "Rigorous testing protocols and systematic inspections to maintain premium standards.",
  },
  {
    icon: <ShieldIcon />,
    title: "Innovation & Tech",
    desc: "Cutting-edge manufacturing technologies and continuous process improvements.",
  },
  {
    icon: <PackageIcon />,
    title: "Logistics & Distribution",
    desc: "End-to-end packaging and shipping solutions for seamless delivery.",
  },
  {
    icon: <TrendingIcon />,
    title: "Strategic Advisory",
    desc: "Market intelligence and consulting services to drive informed business decisions.",
  },
];

const plans = [
  {
    name: "Basic",
    price: "$39",
    period: "/mo",
    desc: "Essential features to kickstart your manufacturing journey.",
    features: [
      "Up to 10K units monthly",
      "Round-the-clock support",
      "Production dashboard access",
      "Onboarding assistance",
    ],
    dark: false,
    cta: "Start Now",
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/mo",
    desc: "Complete access with premium capabilities for scaling operations.",
    features: [
      "Unlimited production capacity",
      "Personal account manager",
      "Tailored manufacturing solutions",
      "AI-powered optimization",
    ],
    dark: true,
    cta: "Start Now",
  },
];

const footerLinks = {
  Company: ["Our Story", "Client Portfolio", "Press & Media", "Event Calendar"],
  Industries: [
    "Food & Beverage",
    "Industrial Sectors",
    "Technology & Electronics",
    "Aerospace & Defense",
  ],
  Solutions: [
    "Manufacturing Platform",
    "Resource Planning",
    "Quality Systems",
    "Supply Chain Tools",
  ],
};

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const orbitIcons = [
  {
    name: "Notion",
    img: "https://cdn.simpleicons.org/notion/000000",
    ring: "outer",
    angle: 270,
  },
  {
    name: "Atlassian",
    img: "https://cdn.simpleicons.org/atlassian/0052CC",
    ring: "outer",
    angle: 321,
  },
  {
    name: "Framer",
    img: "https://cdn.simpleicons.org/framer/0055FF",
    ring: "outer",
    angle: 12,
  },
  {
    name: "Zapier",
    img: "https://cdn.simpleicons.org/zapier/FF4A00",
    ring: "outer",
    angle: 63,
  },
  {
    name: "Stripe",
    img: "https://cdn.simpleicons.org/stripe/635BFF",
    ring: "outer",
    angle: 141,
  },
  {
    name: "Figma",
    img: "https://cdn.simpleicons.org/figma/F24E1E",
    ring: "outer",
    angle: 192,
  },
  {
    name: "Slack",
    img: "https://cdn.simpleicons.org/slack/4A154B",
    ring: "outer",
    angle: 231,
  },
  {
    name: "Google",
    img: "https://cdn.simpleicons.org/google/4285F4",
    ring: "inner",
    angle: 315,
  },
  {
    name: "GitHub",
    img: "https://cdn.simpleicons.org/github/181717",
    ring: "inner",
    angle: 45,
  },
  {
    name: "Linear",
    img: "https://cdn.simpleicons.org/linear/5E6AD2",
    ring: "inner",
    angle: 135,
  },
  {
    name: "Vercel",
    img: "https://cdn.simpleicons.org/vercel/000000",
    ring: "inner",
    angle: 225,
  },
];

const IntegrationsOrbit = () => {
  const size = 420;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 155;
  const innerR = 88;
  const iconSize = 48;
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          borderRadius: 28,
          background: "#EFF6FF",
          padding: 24,
          position: "relative",
          aspectRatio: "1 / 1",
        }}
      >
        <svg
          viewBox={`0 0 ${size} ${size}`}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          <circle
            cx={cx}
            cy={cy}
            r={outerR}
            stroke="#BFDBFE"
            strokeWidth="1.5"
            strokeDasharray="6 5"
            fill="none"
          />
          <circle
            cx={cx}
            cy={cy}
            r={innerR}
            stroke="#BFDBFE"
            strokeWidth="1.5"
            strokeDasharray="6 5"
            fill="none"
          />
          <circle cx={cx} cy={cy} r={7} fill="#3B82F6" opacity="0.15" />
          <circle cx={cx} cy={cy} r={3.5} fill="#3B82F6" opacity="0.3" />
        </svg>
        {orbitIcons.map((icon, i) => {
          const r = icon.ring === "outer" ? outerR : innerR;
          const rad = (icon.angle * Math.PI) / 180;
          const leftPct = ((cx + r * Math.cos(rad)) / size) * 100;
          const topPct = ((cy + r * Math.sin(rad)) / size) * 100;
          return (
            <div
              key={i}
              title={icon.name}
              className="card-hover"
              style={{
                position: "absolute",
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: "translate(-50%, -50%)",
                width: iconSize,
                height: iconSize,
                borderRadius: 14,
                background: "white",
                boxShadow: "0 2px 14px rgba(59,130,246,0.10)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 10,
                cursor: "pointer",
                zIndex: 1,
              }}
            >
              <img
                src={icon.img}
                alt={icon.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = `<span style="font-size:14px;font-weight:700;color:#0F172A">${icon.name[0]}</span>`;
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function ForgemastLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="font-sans bg-white text-gray-900"
      style={{ fontFamily: "'Manrope', 'Segoe UI', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Manrope', sans-serif; }
        html { scroll-behavior: smooth; }
        .accent-glow { box-shadow: 0 0 32px 0 rgba(59,130,246,0.4); }
        .card-hover { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(15,23,42,0.10); }
        .btn-primary { background: #0F172A; color: #DBEAFE; transition: background 0.2s, transform 0.15s; }
        .btn-primary:hover { background: #1E3A5F; transform: translateY(-1px); }
        .btn-outline { border: 1.5px solid #0F172A; color: #0F172A; transition: background 0.2s, color 0.2s; }
        .btn-outline:hover { background: #0F172A; color: #DBEAFE; }
        .stat-card { background: #0F172A; color: white; }
        .stat-accent { background: #3B82F6; color: white; }
        .nav-link { color: #334155; font-weight: 500; transition: color 0.15s; }
        .nav-link:hover { color: #3B82F6; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes slide-in { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
        .float { animation: float 4s ease-in-out infinite; }
        .slide-in { animation: slide-in 0.7s ease forwards; }
      `}</style>

      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(255,255,255,0.97)"
            : "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled ? "1px solid rgba(15,23,42,0.07)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span
              className="font-bold text-xl tracking-tight"
              style={{ color: "#0F172A" }}
            >
              Forgemast
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <a key={item} href="#" className="nav-link text-sm">
                {item}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="text-sm font-medium nav-link">
              Live Demo
            </a>
            <a
              href="#"
              className="btn-primary text-sm font-semibold px-5 py-2 rounded-full"
            >
              Get Started
            </a>
          </div>
          <button
            className="md:hidden p-2 rounded-md"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-5 h-0.5 bg-gray-800 mb-1.5 rounded"></div>
            <div className="w-5 h-0.5 bg-gray-800 mb-1.5 rounded"></div>
            <div className="w-5 h-0.5 bg-gray-800 rounded"></div>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-5 pt-2 bg-white border-t border-gray-100">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="block py-2.5 text-sm font-medium text-gray-700"
              >
                {item}
              </a>
            ))}
            <a
              href="#"
              className="btn-primary block text-center text-sm font-semibold px-5 py-2 rounded-full mt-3"
            >
              Get Started
            </a>
          </div>
        )}
      </nav>

      <section
        className="pt-28 pb-20 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #f8faff 0%, #EFF6FF 45%, #f0f7ff 100%)",
        }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
            transform: "translate(30%,-30%)",
          }}
        ></div>
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #BFDBFE 0%, transparent 70%)",
            transform: "translate(-30%,30%)",
          }}
        ></div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 slide-in"
              style={{ background: "#DBEAFE", color: "#1E3A5F" }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse inline-block"
                style={{ background: "#3B82F6" }}
              ></span>
              Powering 900+ Manufacturing Leaders
            </div>
            <h1
              className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 slide-in"
              style={{ color: "#0F172A", animationDelay: "0.1s" }}
            >
              Next-Generation Manufacturing
              <br />
              <span style={{ color: "#3B82F6" }}>Powered by Innovation</span>
            </h1>
            <p
              className="text-base md:text-lg max-w-xl mx-auto mb-8 slide-in"
              style={{ color: "#64748B", animationDelay: "0.2s" }}
            >
              Advanced technology solutions that transform your operations and
              accelerate growth.
            </p>
            <div
              className="flex items-center justify-center gap-4 slide-in"
              style={{ animationDelay: "0.3s" }}
            >
              <a
                href="#"
                className="btn-primary text-sm font-semibold px-7 py-3 rounded-full"
              >
                Start Building
              </a>
              <a
                href="#"
                className="btn-outline text-sm font-semibold px-7 py-3 rounded-full"
              >
                View Demo
              </a>
            </div>
            <div
              className="flex items-center justify-center gap-2 mt-4 text-sm slide-in"
              style={{ color: "#64748B", animationDelay: "0.4s" }}
            >
              ⭐⭐⭐⭐⭐
              <span className="font-semibold" style={{ color: "#0F172A" }}>
                5.0
              </span>
              <span>across 900+ client reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              {
                val: "100+",
                label: "Trusted Partners & Enterprise Clients",
                accent: false,
              },
              {
                val: "1951+",
                label: "Completed Projects · Up 15% This Quarter",
                accent: false,
              },
              {
                val: "6+",
                label: "Years of Manufacturing Excellence",
                accent: false,
              },
              {
                val: "✦",
                label: "Maximize Output & Drive Peak Performance",
                accent: true,
              },
            ].map((s, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div
                  className={`rounded-2xl p-5 text-center card-hover ${s.accent ? "stat-accent" : "stat-card"}`}
                  style={{ minHeight: 110 }}
                >
                  <div className="text-2xl font-extrabold mb-1">{s.val}</div>
                  <div className="text-xs opacity-75 leading-tight">
                    {s.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ background: "#0F172A" }}>
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Comprehensive Manufacturing
                <br />
                Solutions at Scale
              </h2>
              <p
                className="text-sm max-w-md mx-auto"
                style={{ color: "#94A3B8" }}
              >
                Premium services engineered for efficiency and exceptional
                quality.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <FadeIn key={i} delay={0.08 * i}>
                <div
                  className="rounded-2xl p-6 card-hover cursor-pointer"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span style={{ color: "#93C5FD" }}>{s.icon}</span>
                    <span style={{ color: "#3B82F6" }}>
                      <ArrowUpRight />
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">
                    {s.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#94A3B8" }}
                  >
                    {s.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div
              className="rounded-3xl p-6 relative float"
              style={{
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                minHeight: 280,
              }}
            >
              <div
                className="text-xs mb-3 font-semibold uppercase tracking-wide"
                style={{ color: "#94A3B8" }}
              >
                Project Portfolio
              </div>
              <div className="flex items-end gap-2 mb-5">
                <span
                  className="text-3xl font-extrabold"
                  style={{ color: "#0F172A" }}
                >
                  1475
                </span>
                <span
                  className="text-xs font-semibold mb-1"
                  style={{ color: "#3B82F6" }}
                >
                  ↑ 8.4%
                </span>
              </div>
              {[
                { label: "Completed", val: 73, color: "#3B82F6" },
                { label: "Active", val: 15, color: "#0F172A" },
                { label: "Scheduled", val: 12, color: "#CBD5E1" },
              ].map((bar, i) => (
                <div key={i} className="mb-3">
                  <div
                    className="flex justify-between text-xs mb-1"
                    style={{ color: "#64748B" }}
                  >
                    <span>{bar.label}</span>
                    <span>{bar.val}%</span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: "#E2E8F0" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${bar.val}%`, background: bar.color }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="mt-5 flex items-end gap-1.5 justify-center">
                {[40, 65, 35, 80, 55, 90, 45].map((h, i) => (
                  <div
                    key={i}
                    className="w-5 rounded-t-md"
                    style={{
                      height: h,
                      background: i === 5 ? "#0F172A" : "#BFDBFE",
                    }}
                  ></div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <span
                  className="text-xl font-bold"
                  style={{ color: "#0F172A" }}
                >
                  1951+
                </span>
                <span className="text-xs ml-2" style={{ color: "#94A3B8" }}>
                  Total Deliveries · ↑15% growth
                </span>
              </div>
            </div>
          </FadeIn>

          <div>
            <FadeIn delay={0.1}>
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ color: "#0F172A" }}
              >
                Transform Your Operations
                <br />
                with Smart Manufacturing
              </h2>
              <p className="text-sm mb-8" style={{ color: "#64748B" }}>
                Our platform enhances productivity, reduces costs, and
                accelerates business expansion.
              </p>
            </FadeIn>
            {[
              {
                title: "Technology-Driven Quality",
                desc: "Leverage advanced systems to achieve superior product standards. Discover how we elevate your benchmarks.",
              },
              {
                title: "Streamlined Operations",
                desc: "Scale factory efficiency and output with our optimized workflows. See how cutting-edge tech maximizes your capabilities.",
              },
              {
                title: "Intelligent Automation",
                desc: "Harness AI capabilities to revolutionize your manufacturing processes and achieve superior outcomes.",
              },
            ].map((b, i) => (
              <FadeIn key={i} delay={0.15 * i}>
                <div className="flex gap-4 mb-6">
                  <div className="mt-1 flex-shrink-0">
                    <CheckCircle color="#3B82F6" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-sm mb-1"
                      style={{ color: "#0F172A" }}
                    >
                      {b.title}
                    </div>
                    <div
                      className="text-sm leading-relaxed"
                      style={{ color: "#64748B" }}
                    >
                      {b.desc}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ background: "#0F172A" }}>
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Solutions Designed for
                <br />
                Every Production Scale
              </h2>
              <p className="text-sm" style={{ color: "#94A3B8" }}>
                Flexible pricing that grows with your operations.
              </p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {plans.map((plan, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div
                  className="rounded-3xl p-8 card-hover"
                  style={{
                    background: plan.dark
                      ? "#1E3A5F"
                      : "rgba(255,255,255,0.04)",
                    border: plan.dark
                      ? "1px solid rgba(59,130,246,0.25)"
                      : "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="mb-2">
                    <span
                      className="text-sm font-semibold"
                      style={{ color: plan.dark ? "#93C5FD" : "#64748B" }}
                    >
                      {plan.name}
                    </span>
                  </div>
                  <p className="text-xs mb-5" style={{ color: "#94A3B8" }}>
                    {plan.desc}
                  </p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-extrabold text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm" style={{ color: "#94A3B8" }}>
                      {plan.period}
                    </span>
                  </div>
                  <button
                    className="w-full py-3 rounded-xl font-semibold text-sm mb-6 transition-all duration-200"
                    style={{
                      background: plan.dark
                        ? "#3B82F6"
                        : "rgba(255,255,255,0.08)",
                      color: "white",
                    }}
                  >
                    {plan.cta}
                  </button>
                  <div
                    className="text-xs font-semibold mb-3 uppercase tracking-wide"
                    style={{ color: "#475569" }}
                  >
                    What's included
                  </div>
                  {plan.features.map((f, j) => (
                    <div
                      key={j}
                      className="flex items-center gap-2.5 mb-2.5 text-sm"
                      style={{ color: "#CBD5E1" }}
                    >
                      <CheckCircle color={plan.dark ? "#3B82F6" : "#475569"} />
                      {f}
                    </div>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2}>
            <div
              className="rounded-3xl p-8 text-center card-hover"
              style={{
                background: "rgba(59,130,246,0.07)",
                border: "1px solid rgba(59,130,246,0.15)",
              }}
            >
              <div className="text-white font-bold text-lg mb-2">
                Professional
              </div>
              <p className="text-sm mb-5" style={{ color: "#94A3B8" }}>
                Built for expanding operations with advanced tools for maximum
                manufacturing output.
              </p>
              <button
                className="px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-200 accent-glow"
                style={{ background: "#3B82F6", color: "white" }}
              >
                Start Now
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ color: "#0F172A" }}
              >
                Trusted by Industry Leaders
                <br />
                Through Seamless Integration
              </h2>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "#64748B" }}
              >
                Connect effortlessly with our innovative platform, built to
                integrate with your current infrastructure, boost productivity,
                and propel your operations toward exceptional success.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
                style={{ background: "#DBEAFE", color: "#1E3A5F" }}
              >
                Partner With Us <ArrowUpRight />
              </a>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <IntegrationsOrbit />
          </FadeIn>
        </div>
      </section>

      <section className="py-20 px-6" style={{ background: "#1E3A5F" }}>
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              From Concept to Launch
              <br />
              in Record Time
            </h2>
            <p className="text-sm mb-8" style={{ color: "#93C5FD" }}>
              Accelerate production cycles with our platform. Minimize delays
              and optimize spending. Lead the industry.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm"
              style={{ background: "#3B82F6", color: "white" }}
            >
              Partner With Us <ArrowUpRight />
            </a>
          </div>
        </FadeIn>
      </section>

      <footer className="py-16 px-6" style={{ background: "#0A1628" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-10 mb-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Logo />
              <span className="font-bold text-white text-lg">Forgemast</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "#475569" }}>
              Our solutions drive seamless production. Reach out to learn more.
            </p>
            <div className="flex gap-3 mt-5">
              {["𝕏", "in", "f"].map((icon, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-pointer"
                  style={{ background: "rgba(59,130,246,0.15)" }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <div className="text-white font-semibold text-sm mb-4">
                {section}
              </div>
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-xs mb-2.5 transition-colors"
                  style={{ color: "#475569" }}
                  onMouseEnter={(e) => (e.target.style.color = "#93C5FD")}
                  onMouseLeave={(e) => (e.target.style.color = "#475569")}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
          <div>
            <div className="text-white font-semibold text-sm mb-4">Connect</div>
            <a
              href="mailto:hello@forgemast.com"
              className="text-xs"
              style={{ color: "#475569" }}
            >
              hello@forgemast.com
            </a>
          </div>
        </div>
        <div
          className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: "#1E293B" }}
        >
          <span className="text-xs" style={{ color: "#334155" }}>
            © 2024 Forgemast. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a href="#" className="text-xs" style={{ color: "#334155" }}>
              Terms of Service
            </a>
            <a href="#" className="text-xs" style={{ color: "#334155" }}>
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}