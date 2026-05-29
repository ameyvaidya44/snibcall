"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const helpCommands = [
  {
    command: "/s.call",
    description: "Initiate or accept a cross-server call",
    usage: "/s.call @server #channel",
    category: "Calls",
    color: "#ff2d78",
  },
  {
    command: "/s.hangup",
    description: "End the current active call",
    usage: "/s.hangup",
    category: "Calls",
    color: "#ff2d78",
  },
  {
    command: "/s.skip",
    description: "Skip an incoming call request",
    usage: "/s.skip",
    category: "Calls",
    color: "#ff6ba8",
  },
  {
    command: "/s.friend",
    description: "Send a friend request to another server",
    usage: "/s.friend @server",
    category: "Social",
    color: "#9b30ff",
  },
  {
    command: "/s.accept",
    description: "Accept a pending friend request",
    usage: "/s.accept @server",
    category: "Social",
    color: "#9b30ff",
  },
  {
    command: "/s.block",
    description: "Block a server from contacting you",
    usage: "/s.block @server",
    category: "Admin",
    color: "#c084fc",
  },
  {
    command: "/s.unblock",
    description: "Remove a server from your block list",
    usage: "/s.unblock @server",
    category: "Admin",
    color: "#c084fc",
  },
  {
    command: "/s.help",
    description: "Display all available commands",
    usage: "/s.help",
    category: "Info",
    color: "#ff2d78",
  },
];

const categories = ["All", "Calls", "Social", "Admin", "Info"];

export default function CommandsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredCommand, setHoveredCommand] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? helpCommands
      : helpCommands.filter((c) => c.category === activeCategory);

  return (
    <section
      id="commands"
      className="section-padding"
      style={{
        position: "relative",
        zIndex: 3,
        background: "rgba(5,5,8,0.55)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
      }}
    >
      {/* Subtle radial tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 50% at 30% 50%, rgba(255,45,120,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-custom" ref={ref}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
          className="commands-grid"
        >
          {/* Left: s.help visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="badge" style={{ marginBottom: "20px" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M6 5v4M6 3.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Commands
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "16px",
              }}
            >
              <span style={{ color: "rgba(240,230,255,0.9)" }}>Everything at</span>
              <br />
              <span className="gradient-text">your fingertips.</span>
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "rgba(240,230,255,0.5)",
                lineHeight: 1.65,
                marginBottom: "32px",
                maxWidth: "380px",
              }}
            >
              Simple slash commands that feel natural. No complex setup, no
              configuration files — just type and connect.
            </p>

            {/* s.help card */}
            <div
              style={{
                background: "rgba(0,0,0,0.6)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              {/* Terminal header */}
              <div
                style={{
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <div style={{ display: "flex", gap: "6px" }}>
                  {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                    <div
                      key={c}
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: c,
                        opacity: 0.8,
                      }}
                    />
                  ))}
                </div>
                <span
                  style={{
                    marginLeft: "8px",
                    fontSize: "12px",
                    color: "rgba(240,230,255,0.3)",
                    fontFamily: "monospace",
                  }}
                >
                  Discord — #general
                </span>
              </div>

              {/* Command output */}
              <div style={{ padding: "20px" }}>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: "13px",
                    lineHeight: 1.8,
                  }}
                >
                  <div style={{ color: "rgba(240,230,255,0.4)", marginBottom: "12px" }}>
                    <span style={{ color: "#ff2d78" }}>you</span>
                    <span style={{ color: "rgba(240,230,255,0.2)" }}> — Today at 3:14 PM</span>
                  </div>
                  <div
                    style={{
                      color: "#c084fc",
                      marginBottom: "16px",
                      fontSize: "14px",
                    }}
                  >
                    /s.help
                  </div>
                  <div
                    style={{
                      background: "rgba(155,48,255,0.08)",
                      border: "1px solid rgba(155,48,255,0.2)",
                      borderRadius: "12px",
                      padding: "16px",
                    }}
                  >
                    <div
                      style={{
                        color: "#9b30ff",
                        fontWeight: 700,
                        marginBottom: "12px",
                        fontSize: "14px",
                      }}
                    >
                      🚀 CosmoDeX Commands
                    </div>
                    {helpCommands.slice(0, 4).map((cmd) => (
                      <div
                        key={cmd.command}
                        style={{
                          display: "flex",
                          gap: "12px",
                          marginBottom: "8px",
                          alignItems: "baseline",
                        }}
                      >
                        <span style={{ color: cmd.color, minWidth: "90px" }}>
                          {cmd.command}
                        </span>
                        <span style={{ color: "rgba(240,230,255,0.4)", fontSize: "12px" }}>
                          {cmd.description}
                        </span>
                      </div>
                    ))}
                    <div
                      style={{
                        color: "rgba(240,230,255,0.25)",
                        fontSize: "12px",
                        marginTop: "8px",
                      }}
                    >
                      +{helpCommands.length - 4} more commands...
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Command list */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Category filter */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginBottom: "24px",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "6px 16px",
                    borderRadius: "100px",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    background:
                      activeCategory === cat
                        ? "linear-gradient(135deg, #ff2d78, #9b30ff)"
                        : "rgba(255,255,255,0.04)",
                    border:
                      activeCategory === cat
                        ? "1px solid transparent"
                        : "1px solid rgba(255,255,255,0.08)",
                    color:
                      activeCategory === cat
                        ? "white"
                        : "rgba(240,230,255,0.5)",
                    boxShadow:
                      activeCategory === cat
                        ? "0 4px 20px rgba(255,45,120,0.3)"
                        : "none",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Commands */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <AnimatePresence mode="popLayout">
                {filtered.map((cmd, i) => (
                  <motion.div
                    key={cmd.command}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    onMouseEnter={() => setHoveredCommand(cmd.command)}
                    onMouseLeave={() => setHoveredCommand(null)}
                    style={{
                      padding: "16px 20px",
                      borderRadius: "14px",
                      background:
                        hoveredCommand === cmd.command
                          ? `${cmd.color}08`
                          : "rgba(255,255,255,0.02)",
                      border: `1px solid ${
                        hoveredCommand === cmd.command
                          ? `${cmd.color}30`
                          : "rgba(255,255,255,0.05)"
                      }`,
                      cursor: "default",
                      transition: "all 0.25s ease",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    {/* Command name */}
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: cmd.color,
                        minWidth: "100px",
                        flexShrink: 0,
                      }}
                    >
                      {cmd.command}
                    </div>

                    {/* Description */}
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "rgba(240,230,255,0.75)",
                          marginBottom: "2px",
                        }}
                      >
                        {cmd.description}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "rgba(240,230,255,0.3)",
                          fontFamily: "monospace",
                        }}
                      >
                        {cmd.usage}
                      </div>
                    </div>

                    {/* Category badge */}
                    <div
                      style={{
                        padding: "3px 10px",
                        borderRadius: "100px",
                        fontSize: "11px",
                        fontWeight: 600,
                        background: `${cmd.color}12`,
                        color: cmd.color,
                        flexShrink: 0,
                      }}
                    >
                      {cmd.category}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .commands-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
