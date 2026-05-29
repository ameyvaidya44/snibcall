"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Server A runs s.call",
    description:
      "An admin or user on Server A initiates a call using the s.call command. The bot registers the intent and broadcasts a call request across the network.",
    code: "/s.call @ServerB #general",
    accent: "#ff2d78",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 14l3 3 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Server B runs s.call",
    description:
      "Server B receives the incoming call notification. A user accepts with s.call and the connection is established between both servers.",
    code: "/s.call accept",
    accent: "#9b30ff",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 14h20M14 4l10 10-10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Messages relay both ways",
    description:
      "Once connected, all messages flow bidirectionally. Each message carries the sender's server identity, making conversations clear and contextual.",
    code: "// Messages relay in real-time",
    accent: "#c084fc",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 10h20M4 18h20M10 4l-6 10 6 10M18 4l6 10-6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="how-it-works"
      className="section-padding"
      style={{
        position: "relative",
        zIndex: 3,
        /* Slightly more opaque — animation is near its end here */
        background: "rgba(5,5,8,0.65)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      {/* Subtle tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,45,120,0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <div className="badge" style={{ marginBottom: "20px" }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            How It Works
          </div>
          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}
          >
            <span style={{ color: "rgba(240,230,255,0.9)" }}>Three steps to</span>
            <br />
            <span className="gradient-text-reverse">cosmic connection.</span>
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "rgba(240,230,255,0.5)",
              maxWidth: "440px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Simple commands, powerful results. Get two servers talking in under a minute.
          </p>
        </motion.div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
            position: "relative",
          }}
        >
          {/* Connector line (desktop) */}
          <div
            style={{
              position: "absolute",
              top: "60px",
              left: "calc(16.67% + 24px)",
              right: "calc(16.67% + 24px)",
              height: "1px",
              background:
                "linear-gradient(90deg, #ff2d78, #9b30ff, #c084fc)",
              opacity: 0.3,
              pointerEvents: "none",
              display: "none", // shown via media query workaround
            }}
            className="connector-line"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="step-card"
            >
              {/* Step number + icon */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    background: `${step.accent}15`,
                    border: `1px solid ${step.accent}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: step.accent,
                    flexShrink: 0,
                  }}
                >
                  {step.icon}
                </div>
                <span
                  style={{
                    fontSize: "48px",
                    fontWeight: 900,
                    color: `${step.accent}20`,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "rgba(240,230,255,0.95)",
                  marginBottom: "12px",
                  letterSpacing: "-0.02em",
                }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: "15px",
                  color: "rgba(240,230,255,0.5)",
                  lineHeight: 1.65,
                  marginBottom: "20px",
                }}
              >
                {step.description}
              </p>

              {/* Code snippet */}
              <div
                style={{
                  background: "rgba(0,0,0,0.5)",
                  border: `1px solid ${step.accent}20`,
                  borderRadius: "10px",
                  padding: "12px 16px",
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: "13px",
                  color: step.accent,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ color: "rgba(240,230,255,0.2)" }}>$</span>
                {step.code}
                <span
                  style={{
                    marginLeft: "auto",
                    width: "6px",
                    height: "14px",
                    background: step.accent,
                    borderRadius: "1px",
                    animation: "blink 1.2s step-end infinite",
                  }}
                />
              </div>

              {/* Arrow connector (mobile) */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "24px",
                    color: "rgba(240,230,255,0.15)",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4v12M4 10l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Visual diagram */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: "80px",
            padding: "48px",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0",
            flexWrap: "wrap",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Background glow */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(155,48,255,0.06) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {/* Server A */}
          <ServerNode label="Server A" color="#ff2d78" side="left" />

          {/* Connection line */}
          <div
            style={{
              flex: 1,
              minWidth: "120px",
              maxWidth: "300px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              padding: "0 24px",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "2px",
                background: "linear-gradient(90deg, #ff2d78, #9b30ff)",
                borderRadius: "1px",
                position: "relative",
              }}
            >
              {/* Animated dot */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#c084fc",
                  boxShadow: "0 0 12px #c084fc",
                  animation: "travel 2s linear infinite",
                }}
              />
            </div>
            <span
              style={{
                fontSize: "11px",
                color: "rgba(240,230,255,0.3)",
                fontFamily: "monospace",
                letterSpacing: "0.05em",
              }}
            >
              RELAY ACTIVE
            </span>
          </div>

          {/* Server B */}
          <ServerNode label="Server B" color="#9b30ff" side="right" />

          <style>{`
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0; }
            }
            @keyframes travel {
              0% { left: 0%; }
              100% { left: 100%; }
            }
          `}</style>
        </motion.div>
      </div>
    </section>
  );
}

function ServerNode({
  label,
  color,
  side,
}: {
  label: string;
  color: string;
  side: "left" | "right";
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "20px",
          background: `${color}15`,
          border: `1.5px solid ${color}40`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 30px ${color}20`,
        }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="4" y="8" width="28" height="20" rx="4" stroke={color} strokeWidth="1.5" />
          <path d="M12 16h12M12 20h8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="27" cy="12" r="2" fill={color} />
        </svg>
      </div>
      <div
        style={{
          padding: "6px 16px",
          borderRadius: "100px",
          background: `${color}10`,
          border: `1px solid ${color}25`,
          fontSize: "13px",
          fontWeight: 600,
          color: color,
          fontFamily: "monospace",
        }}
      >
        {label}
      </div>
    </div>
  );
}
