"use client";

/* Ft4 Dense colophon — typographic back-matter, paper-dark ground */

const PRODUCT_LINKS = [
  { label: "Project Aura Monitor",      href: "#" },
  { label: "DIY Kit — $249",            href: "#" },
  { label: "Pre-Assembled — $499",      href: "#" },
  { label: "Whole-Home Estate",         href: "#" },
  { label: "Home Assistant",            href: "#" },
];

const COMPANY_LINKS = [
  { label: "About",    href: "#" },
  { label: "Blog",     href: "#" },
  { label: "Privacy",  href: "#" },
  { label: "Terms",    href: "#" },
];

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-poppins)",
  fontWeight: 700,
  fontSize: "0.58rem",
  textTransform: "uppercase",
  letterSpacing: "0.22em",
  color: "var(--color-warm-soft)",
  marginBottom: "0.8rem",
};

const LINK_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-poppins)",
  fontSize: "0.70rem",
  fontWeight: 400,
  color: "var(--color-rule-dark)",
  textDecoration: "none",
  display: "block",
  marginBottom: "0.45rem",
  transition: "color 200ms",
};

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-paper-dark)",
        borderTop: "1px solid var(--color-rule-dark)",
      }}
    >
      <div
        className="max-w-[1440px] mx-auto px-8 md:px-16"
        style={{
          paddingTop: "var(--space-3xl)",
          paddingBottom: "var(--space-xl)",
        }}
      >
        {/* Top: wordmark + tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
            borderBottom: "1px solid var(--color-rule-dark)",
            paddingBottom: "var(--space-xl)",
            marginBottom: "var(--space-xl)",
          }}
          className="md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-poppins)",
                fontWeight: 900,
                fontSize: "clamp(1.75rem, 4vw, 3.25rem)",
                letterSpacing: "-0.04em",
                color: "var(--color-paper)",
                lineHeight: 1,
                marginBottom: "0.45rem",
              }}
            >
              AURA
            </p>
            <p
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                fontSize: "0.78rem",
                color: "var(--color-rule-dark)",
                letterSpacing: "0.02em",
              }}
            >
              Home automation that answers to you.
            </p>
          </div>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "0.58rem",
              fontVariant: "small-caps",
              letterSpacing: "0.16em",
              color: "var(--color-rule-dark)",
            }}
          >
            Hermosa&nbsp;Beach, CA · 2024–2026
          </p>
        </div>

        {/* Colophon grid — position statement + product + company + contact */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          style={{ marginBottom: "var(--space-2xl)" }}
        >
          {/* Position statement */}
          <div className="col-span-2">
            <p style={LABEL_STYLE}>The Position</p>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontSize: "0.75rem",
                lineHeight: 1.72,
                color: "var(--color-rule-dark)",
                maxWidth: "360px",
              }}
            >
              Local, open-source, no-cloud home automation. Every device talks
              to each other. Nothing talks to a server.{" "}
              <em style={{ color: "var(--color-warm-soft)" }}>
                El mero mero.
              </em>
            </p>
          </div>

          {/* Product links */}
          <div>
            <p style={LABEL_STYLE}>Product</p>
            <ul style={{ listStyle: "none" }}>
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-cursor
                    className="colophon-link"
                    style={LINK_STYLE}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + contact */}
          <div>
            <p style={LABEL_STYLE}>Company</p>
            <ul style={{ listStyle: "none", marginBottom: "1.5rem" }}>
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-cursor
                    className="colophon-link"
                    style={LINK_STYLE}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "0.65rem",
                lineHeight: 1.7,
                color: "var(--color-rule-dark)",
              }}
            >
              david@0nemanriot.com
              <br />
              Hermosa Beach, CA
            </p>
          </div>
        </div>

        {/* Colophon bottom line */}
        <div
          style={{
            borderTop: "1px solid var(--color-rule-dark)",
            paddingTop: "1.25rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "0.55rem",
              fontVariant: "small-caps",
              letterSpacing: "0.16em",
              color: "var(--color-rule-dark)",
            }}
          >
            © 2026 0neManRiot · All rights reserved
          </p>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "0.55rem",
              fontVariant: "small-caps",
              letterSpacing: "0.14em",
              color: "var(--color-rule-dark)",
            }}
          >
            Made with intent · Designed by 0neManRiot
          </p>
        </div>
      </div>
    </footer>
  );
}
