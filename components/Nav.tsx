"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_LINKS_LEFT  = ["System", "Rooms"];
const NAV_LINKS_RIGHT = ["App", "Pricing"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onPaper = scrolled;

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-[100]"
      style={{
        backgroundColor: onPaper ? "var(--color-paper)" : "transparent",
        transition: "background-color 400ms ease",
      }}
    >
      {/* Issue line — small-caps serif, broadsheet reference */}
      <div
        className="hidden md:block text-center"
        style={{
          borderBottom: `1px solid ${onPaper ? "var(--color-rule)" : "rgba(245,240,232,0.14)"}`,
          padding: "5px 0",
          transition: "border-color 400ms",
        }}
      >
        <span
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "0.60rem",
            fontVariant: "small-caps",
            letterSpacing: "0.20em",
            color: onPaper ? "var(--color-ink-3)" : "rgba(245,240,232,0.38)",
            transition: "color 400ms",
          }}
        >
          0neManRiot Home Automation · Hermosa Beach, CA · Est.&nbsp;2024
        </span>
      </div>

      {/* Masthead row — left links | centered wordmark | right links + CTA */}
      <nav
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          padding: "0 clamp(2rem, 6vw, 6rem)",
          height: "52px",
        }}
      >
        {/* Left links */}
        <ul
          className="hidden md:flex items-center gap-8"
          style={{ listStyle: "none" }}
        >
          {NAV_LINKS_LEFT.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                data-cursor
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontSize: "0.60rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.24em",
                  color: onPaper ? "var(--color-ink-2)" : "rgba(245,240,232,0.62)",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Center wordmark */}
        <a
          href="#"
          data-cursor
          style={{ textAlign: "center", textDecoration: "none" }}
        >
          <span
            style={{
              fontFamily: "var(--font-poppins)",
              fontWeight: 900,
              fontSize: "clamp(1.05rem, 2.2vw, 1.6rem)",
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              color: onPaper ? "var(--color-ink)" : "var(--color-paper)",
              transition: "color 400ms",
            }}
          >
            AURA
          </span>
        </a>

        {/* Right links + typographic CTA */}
        <div className="hidden md:flex items-center justify-end gap-8">
          {NAV_LINKS_RIGHT.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              data-cursor
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "0.60rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.24em",
                color: onPaper ? "var(--color-ink-2)" : "rgba(245,240,232,0.62)",
                textDecoration: "none",
                transition: "color 200ms",
              }}
            >
              {link}
            </a>
          ))}
          {/* Typographic CTA — word + underline, no button box */}
          <a
            href="#contact"
            data-cursor
            style={{
              fontFamily: "var(--font-poppins)",
              fontSize: "0.60rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.24em",
              color: onPaper ? "var(--color-accent)" : "var(--color-paper)",
              borderBottom: `1px solid ${onPaper ? "var(--color-accent)" : "rgba(245,240,232,0.50)"}`,
              paddingBottom: "2px",
              textDecoration: "none",
              transition: "color 200ms, border-color 200ms",
            }}
          >
            Get&nbsp;a&nbsp;Demo&nbsp;→
          </a>
        </div>
      </nav>

      {/* Double rule — thin then thick, editorial broadsheet convention */}
      <div
        style={{
          height: "1px",
          backgroundColor: onPaper ? "var(--color-rule)" : "rgba(245,240,232,0.12)",
          transition: "background-color 400ms",
        }}
      />
      <div
        style={{
          height: "3px",
          marginTop: "2px",
          backgroundColor: onPaper ? "var(--color-ink)" : "rgba(245,240,232,0.22)",
          transition: "background-color 400ms",
        }}
      />
    </motion.header>
  );
}
