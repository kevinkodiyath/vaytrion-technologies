/* global React */
const { useState } = React;

function TopNav() {
  const [open, setOpen] = useState(null);
  const items = [
    { k: "platform", label: "Platform" },
    { k: "product", label: "Aegis Graph" },
    { k: "pricing", label: "Pricing" },
    { k: "docs", label: "Docs" },
    { k: "company", label: "Company" },
  ];
  return (
    <header style={nav.wrap}>
      <div style={nav.inner}>
        <a href="#" style={nav.brand}>
          <img src="../../assets/vaytrion-logo.svg" style={{height: 30}} alt="Vaytrion" />
        </a>
        <nav style={nav.links}>
          {items.map(it => (
            <a key={it.k} href={`#${it.k}`} style={nav.link}
               onMouseEnter={() => setOpen(it.k)} onMouseLeave={() => setOpen(null)}>
              {it.label}
            </a>
          ))}
        </nav>
        <div style={{flex: 1}} />
        <a href="#" style={nav.signin}>Sign in</a>
        <a href="#demo" style={nav.cta}>Get a demo<span style={{marginLeft:6}}>→</span></a>
      </div>
    </header>
  );
}

const nav = {
  wrap: {
    position: "sticky", top: 0, zIndex: 20,
    background: "rgba(255,255,255,0.78)", backdropFilter: "blur(14px)",
    borderBottom: "1px solid var(--border)",
  },
  inner: {
    maxWidth: 1360, margin: "0 auto", padding: "14px 28px",
    display: "flex", alignItems: "center", gap: 28,
  },
  brand: { display: "inline-flex", alignItems: "center", textDecoration: "none" },
  links: { display: "flex", gap: 24 },
  link: {
    font: "500 14px/1 var(--font-sans)", color: "var(--ink-600)",
    textDecoration: "none", padding: "6px 0",
  },
  signin: {
    font: "600 13px/1 var(--font-sans)", color: "var(--ink-700)",
    textDecoration: "none", padding: "8px 12px",
  },
  cta: {
    font: "600 13px/1 var(--font-sans)", color: "#fff", textDecoration: "none",
    background: "var(--brand-500)", padding: "9px 14px", borderRadius: 10,
    boxShadow: "0 0 0 1px rgba(58,85,242,0.15), 0 10px 30px -8px rgba(58,85,242,0.35)",
  },
};

function Section({ eyebrow, children, dark=false, wide=false, style={} }) {
  return (
    <section style={{
      background: dark ? "var(--ink-900)" : "var(--bg)",
      color: dark ? "#fff" : "var(--fg)",
      padding: "96px 0",
      position: "relative",
      ...style,
    }}>
      <div style={{maxWidth: wide ? 1360 : 1200, margin: "0 auto", padding: "0 28px"}}>
        {eyebrow && (
          <div style={{
            font: "600 12px/1 var(--font-sans)", letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: dark ? "var(--accent-300)" : "var(--brand-600)",
            marginBottom: 16,
          }}>{eyebrow}</div>
        )}
        {children}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{background: "var(--ink-950)", color: "rgba(255,255,255,0.7)", padding: "64px 0 32px"}}>
      <div style={{maxWidth: 1360, margin: "0 auto", padding: "0 28px"}}>
        <div style={{display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40}}>
          <div>
            <img src="../../assets/vaytrion-logo-light.svg" style={{height: 32, marginBottom: 16}} />
            <p style={{font: "400 14px/22px var(--font-sans)", maxWidth: 320, color: "rgba(255,255,255,0.6)"}}>
              Cloud security remediation. Multi-cloud native. Autonomous by design.
            </p>
          </div>
          {[
            {t: "Product", l: ["Aegis Graph", "Scanner", "Remediation", "Audit trail"]},
            {t: "Platform", l: ["AWS", "Azure", "GCP", "Integrations"]},
            {t: "Resources", l: ["Docs", "Changelog", "Security", "Status"]},
            {t: "Company", l: ["About", "Customers", "Careers", "Contact"]},
          ].map((col) => (
            <div key={col.t}>
              <div style={{font: "600 12px/1 var(--font-sans)", letterSpacing: "0.14em", textTransform: "uppercase", color: "#fff", marginBottom: 14}}>{col.t}</div>
              {col.l.map((l) => (
                <a key={l} href="#" style={{display: "block", font: "400 14px/28px var(--font-sans)", color: "rgba(255,255,255,0.6)", textDecoration: "none"}}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{marginTop: 64, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", font: "400 12px/1 var(--font-sans)", color: "rgba(255,255,255,0.4)"}}>
          <span>© 2026 Vaytrion, Inc. · Confidential · v5.1</span>
          <span>kevin.k@vaytrion.com</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { TopNav, Section, Footer });
