"use client";

/**
 * HeroSection
 * -----------
 * A tall scroll-spacer that gives the global ScrollAnimation canvas its
 * first "chapter" of scroll distance.  The hero copy is pinned via
 * position:sticky so it stays visible while the user scrolls through the
 * first portion of the animation, then naturally scrolls away as the
 * content sections take over.
 *
 * Height = 300vh  →  the user must scroll 3 full viewport heights just to
 * leave the hero, giving the animation plenty of room before Features.
 */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",   // exactly one viewport — no empty gap below
        zIndex: 3,
      }}
    >
      {/* Hero copy fills the viewport */}
      <div
        style={{
          position: "relative",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 48 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            textAlign: "center",
            padding: "0 24px",
            maxWidth: "820px",
            pointerEvents: "auto",
          }}
        >
          {/* ── Beta badge ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: mounted ? 1 : 0, scale: mounted ? 1 : 0.85 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "100px",
              background: "rgba(255,45,120,0.10)",
              border: "1px solid rgba(255,45,120,0.30)",
              marginBottom: "32px",
            }}
          >
            {/* Pulsing dot */}
            <span style={{ position: "relative", display: "inline-flex" }}>
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#ff2d78",
                  boxShadow: "0 0 8px #ff2d78",
                  display: "block",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  inset: "-3px",
                  borderRadius: "50%",
                  background: "rgba(255,45,120,0.4)",
                  animation: "ping-slow 2s cubic-bezier(0,0,0.2,1) infinite",
                }}
              />
            </span>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#ff6ba8",
              }}
            >
              v1 Public Beta
            </span>
          </motion.div>

          {/* ── Headline ── */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 32 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(44px, 7.5vw, 92px)",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              marginBottom: "22px",
              background:
                "linear-gradient(135deg, #ffffff 0%, #f0e6ff 38%, #c084fc 68%, #ff2d78 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            A tiny phone for
            <br />
            your server.
          </motion.h1>

          {/* ── Description ── */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
            transition={{ duration: 0.9, delay: 0.70, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              lineHeight: 1.68,
              color: "rgba(240,230,255,0.62)",
              maxWidth: "520px",
              margin: "0 auto 40px",
              fontWeight: 400,
            }}
          >
            Cross-server voice calls, webhook identity, and real-time
            communication for Discord bots — connecting worlds across the cosmos.
          </motion.p>

          {/* ── CTAs ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a href="#cta" className="btn-primary">
              <span
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1L10.5 6H15L11 9.5L12.5 15L8 12L3.5 15L5 9.5L1 6H5.5L8 1Z"
                    fill="currentColor"
                  />
                </svg>
                Invite to Server
              </span>
            </a>
            <a href="#how-it-works" className="btn-secondary">
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M6 8l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                See How It Works
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: mounted ? 1 : 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          style={{
            position: "absolute",
            bottom: "44px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(240,230,255,0.30)",
            }}
          >
            Scroll to explore
          </span>
          {/* Mouse icon */}
          <div
            style={{
              width: "24px",
              height: "38px",
              borderRadius: "12px",
              border: "1.5px solid rgba(255,255,255,0.14)",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              padding: "6px",
            }}
          >
            <div
              className="animate-scroll-bounce"
              style={{
                width: "4px",
                height: "8px",
                borderRadius: "2px",
                background: "linear-gradient(180deg, #ff2d78, #9b30ff)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
