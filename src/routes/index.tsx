import { Link, createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

/* ─── Age Gate ─────────────────────────────────────────────────────── */
function AgeGate({ onConfirm }: { onConfirm: () => void }) {
  return (
    <div className="age-gate-overlay">
      <div className="age-gate-card">
        <div className="age-gate-seal">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="11" stroke="#c9a84c" strokeWidth="1.5" />
            <path d="M14 8v6l4 2" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="age-gate-title">Age Verification Required</h1>
        <p className="age-gate-body">
          This demonstration site contains information about{' '}
          <strong style={{ color: '#dde8ff' }}>prescription-only medications</strong>.{' '}
          You must be <strong style={{ color: '#dde8ff' }}>18 years of age or older</strong> to
          proceed. This site is for{' '}
          <strong style={{ color: '#c9a84c' }}>demonstration and informational purposes only</strong>{' '}
          — not for actual purchase or medical advice.
        </p>
        <button className="age-gate-btn-primary" onClick={onConfirm}>
          I am 18 or older — Enter Site
        </button>
        <button
          className="age-gate-btn-secondary"
          onClick={() => { window.location.href = 'https://www.google.com' }}
        >
          I am under 18 — Exit
        </button>
        <p className="age-gate-fine">
          By entering, you confirm you are of legal age to view content related to prescription
          medications. This site does not sell, dispense, or provide medical advice. Always consult
          a licensed healthcare provider before starting any medication.
        </p>
      </div>
    </div>
  )
}

/* ─── Navbar ───────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="navbar-logo">
        Vita<span>Rx</span>
        <sup
          style={{
            fontSize: '0.55rem',
            verticalAlign: 'super',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            letterSpacing: '0.1em',
            marginLeft: '2px',
          }}
        >
          PRO
        </sup>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
        <span className="navbar-rx-badge">Rx Only</span>
        <span className="navbar-demo-tag">Demo Site</span>
      </div>
    </nav>
  )
}

/* ─── 3D Pill Hero Visual ─────────────────────────────────────────── */
function PillHeroVisual() {
  return (
    <div className="hero-visual">
      <div className="pill-scene">
        <div className="pill-orbit">
          <div
            className="pill-orbit-ring"
            style={{ transform: 'rotateX(70deg)' }}
          >
            <div className="orbit-dot" />
          </div>
          <div
            className="pill-orbit-ring"
            style={{ transform: 'rotateX(70deg)' }}
          >
            <div className="orbit-dot orbit-dot-blue" style={{ top: 'auto', bottom: '-4px' }} />
          </div>

          <div className="pill-main-wrapper">
            <div className="pill-glow-halo" />
            <div className="pill-particles">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="pill-particle" />
              ))}
            </div>
            <div className="pill-3d">
              <span className="pill-label">Sildenafil</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating info cards */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          right: '4%',
          background: 'rgba(10, 20, 41, 0.85)',
          border: '1px solid rgba(201, 168, 76, 0.2)',
          borderRadius: '14px',
          padding: '0.875rem 1.125rem',
          backdropFilter: 'blur(16px)',
          animation: 'heroFloat 5.5s ease-in-out infinite 1s',
        }}
      >
        <div
          style={{
            fontSize: '0.62rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '0.25rem',
          }}
        >
          FDA Status
        </div>
        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#34d399' }}>
          ✓ Approved 1998
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '18%',
          left: '4%',
          background: 'rgba(10, 20, 41, 0.85)',
          border: '1px solid rgba(37, 99, 235, 0.2)',
          borderRadius: '14px',
          padding: '0.875rem 1.125rem',
          backdropFilter: 'blur(16px)',
          animation: 'heroFloat 4.5s ease-in-out infinite 0.5s',
        }}
      >
        <div
          style={{
            fontSize: '0.62rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '0.25rem',
          }}
        >
          Mechanism
        </div>
        <div style={{ fontSize: '0.82rem', fontWeight: 500, color: '#93c5fd' }}>
          PDE5 Inhibitor
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '28%',
          right: '6%',
          background: 'rgba(10, 20, 41, 0.85)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '14px',
          padding: '0.875rem 1.125rem',
          backdropFilter: 'blur(16px)',
          animation: 'heroFloat 6s ease-in-out infinite 2s',
        }}
      >
        <div
          style={{
            fontSize: '0.62rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '0.25rem',
          }}
        >
          Onset
        </div>
        <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
          30–60 min
        </div>
      </div>
    </div>
  )
}

/* ─── Hero Section ────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-grid-lines" />

      <div className="hero-content">
        <div className="hero-eyebrow animate-slide-up">
          <div className="hero-eyebrow-dot" />
          Prescription Wellness — Demo
        </div>

        <h1 className="hero-title animate-slide-up delay-1">
          Clinical Precision.
          <br />
          <em>Redefined</em> for
          <br />
          Modern Men.
        </h1>

        <p className="hero-subtitle animate-slide-up delay-2">
          FDA-approved sildenafil-based therapeutics for erectile dysfunction.
          Pharmaceutical-grade formulations, clinically studied, prescription required.
          This is a demonstration platform — not for actual use.
        </p>

        <div className="hero-cta-group animate-slide-up delay-3">
          <a href="#products" className="btn-primary">
            View Rx Products
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style={{ marginLeft: '2px' }}
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#safety" className="btn-outline">
            Safety Information
          </a>
        </div>

        <div className="hero-stats animate-slide-up delay-4">
          <div>
            <div className="hero-stat-value">1998</div>
            <div className="hero-stat-label">FDA Approved</div>
          </div>
          <div>
            <div className="hero-stat-value">40M+</div>
            <div className="hero-stat-label">Prescriptions</div>
          </div>
          <div>
            <div className="hero-stat-value">25yr</div>
            <div className="hero-stat-label">Clinical Record</div>
          </div>
        </div>
      </div>

      <PillHeroVisual />
    </section>
  )
}

/* ─── Disclaimer Banner ───────────────────────────────────────────── */
function DisclaimerBanner() {
  return (
    <div className="disclaimer-banner">
      <div className="disclaimer-icon">!</div>
      <p className="disclaimer-text">
        <strong>IMPORTANT MEDICAL DISCLAIMER — DEMONSTRATION ONLY:</strong> This website is a
        non-functional demo project. It does not sell, prescribe, or dispense medications. All
        products shown require a valid prescription from a licensed physician. Do not use this
        site for medical advice. If you have questions about erectile dysfunction or any
        prescription medication, consult a qualified healthcare provider. Sildenafil and tadalafil
        are prescription-only medications regulated by the FDA. Misuse can cause serious adverse
        effects.
      </p>
    </div>
  )
}

/* ─── Products Section ────────────────────────────────────────────── */
const PILL_STYLES: Record<
  number,
  { bg: string; glow: string; gradient: string }
> = {
  1: {
    bg: 'linear-gradient(135deg, #0a1628 0%, #0d1e42 100%)',
    glow: 'rgba(37, 99, 235, 0.5)',
    gradient:
      'linear-gradient(145deg, #9ec5f7 0%, #5aaaf5 20%, #2a7de8 45%, #1654c0 65%, #0b3080 85%, #071a50 100%)',
  },
  2: {
    bg: 'linear-gradient(135deg, #120a28 0%, #1e0d42 100%)',
    glow: 'rgba(124, 58, 237, 0.5)',
    gradient:
      'linear-gradient(145deg, #d8b4fe 0%, #a78bfa 20%, #7c3aed 45%, #5b21b6 65%, #3b0764 85%, #1e0348 100%)',
  },
  3: {
    bg: 'linear-gradient(135deg, #041a18 0%, #082e2a 100%)',
    glow: 'rgba(13, 148, 136, 0.5)',
    gradient:
      'linear-gradient(145deg, #99f6e4 0%, #2dd4bf 20%, #0d9488 45%, #0f766e 65%, #134e4a 85%, #042f2e 100%)',
  },
}

function ProductCard({ product }: { product: (typeof products)[0] }) {
  const style = PILL_STYLES[product.id] ?? PILL_STYLES[1]

  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id.toString() }}
      className="product-card"
    >
      <div
        className="product-card-visual"
        style={{ background: style.bg }}
      >
        {/* Subtle noise overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
            opacity: 0.6,
          }}
        />

        {/* Radial glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 50% 60%, ${style.glow.replace('0.5', '0.2')} 0%, transparent 65%)`,
          }}
        />

        <div className="product-card-pill" style={{ perspective: '600px' }}>
          <div
            className="card-pill"
            style={{
              background: style.gradient,
              ['--pill-glow' as string]: style.glow,
              boxShadow: `
                inset 0 4px 12px rgba(255,255,255,0.25),
                inset 0 -4px 8px rgba(0,0,0,0.4),
                0 8px 32px rgba(0,0,0,0.5),
                0 0 40px ${style.glow}
              `,
            }}
          />
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-rx-tag">Rx Only · Prescription Required</div>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-generic">{product.genericName} — {product.category}</p>
        <p className="product-desc">{product.shortDescription}</p>

        <div className="product-meta-row">
          <div className="product-meta-item">
            <span className="product-meta-label">Onset</span>
            <span className="product-meta-value">{product.onset}</span>
          </div>
          <div className="product-meta-item">
            <span className="product-meta-label">Duration</span>
            <span className="product-meta-value">{product.duration}</span>
          </div>
        </div>

        <div className="product-card-footer">
          <div>
            <div className="product-price">
              ${(product.price / 100).toFixed(2)}
            </div>
            <div className="product-price-label">per 30-day supply · Demo Only</div>
          </div>
          <div className="product-cta-btn">
            Learn More
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6h8M6.5 2.5l3.5 3.5-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}

function ProductsSection() {
  return (
    <section className="section" id="products">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-eyebrow">Rx Catalog</div>
        <h2 className="section-title">
          Clinically Approved
          <br />
          <span style={{ color: 'var(--text-secondary)', fontWeight: 400, fontStyle: 'italic' }}>
            Formulations
          </span>
        </h2>
        <p className="section-subtitle">
          All medications require a valid prescription. Demonstrated products are FDA-approved
          for indicated uses. This catalog is for informational demonstration only.
        </p>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Features Section ────────────────────────────────────────────── */
const features = [
  {
    icon: '⚗',
    iconBg: 'rgba(37, 99, 235, 0.12)',
    iconBorder: 'rgba(37, 99, 235, 0.2)',
    title: 'Pharmaceutical Grade',
    desc: 'Active pharmaceutical ingredients manufactured under FDA cGMP standards with verified purity and potency testing at each production lot.',
  },
  {
    icon: '🔬',
    iconBg: 'rgba(201, 168, 76, 0.1)',
    iconBorder: 'rgba(201, 168, 76, 0.2)',
    title: '25 Years of Clinical Data',
    desc: 'Sildenafil has one of the most extensive post-market safety profiles of any prescription medication, with over two decades of real-world evidence.',
  },
  {
    icon: '👨‍⚕️',
    iconBg: 'rgba(16, 185, 129, 0.1)',
    iconBorder: 'rgba(16, 185, 129, 0.2)',
    title: 'Physician Oversight Required',
    desc: 'A licensed healthcare provider must evaluate suitability, contraindications, and appropriate dosing before prescribing PDE5 inhibitors.',
  },
  {
    icon: '🛡',
    iconBg: 'rgba(124, 58, 237, 0.1)',
    iconBorder: 'rgba(124, 58, 237, 0.2)',
    title: 'Strict Regulatory Compliance',
    desc: 'Dispensed only through licensed pharmacies. HIPAA-protected patient records. All federal and state pharmacy regulations fully observed.',
  },
]

function FeaturesSection() {
  return (
    <section
      className="section"
      style={{
        background: 'linear-gradient(180deg, var(--bg-void), #060c1f)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-eyebrow">Why Clinical Standards Matter</div>
        <h2 className="section-title">Built on Science,<br />Not Marketing</h2>
        <p className="section-subtitle">
          Prescription medications are not consumer products. They require rigorous clinical
          evaluation, physician oversight, and pharmacy dispensing.
        </p>

        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div
                className="feature-icon"
                style={{
                  background: f.iconBg,
                  border: `1px solid ${f.iconBorder}`,
                }}
              >
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Safety Section ─────────────────────────────────────────────── */
function SafetySection() {
  return (
    <section className="section safety-section" id="safety">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-eyebrow">Patient Safety</div>
        <h2 className="section-title">Important Safety Information</h2>
        <p className="section-subtitle">
          Sildenafil and tadalafil are potent prescription medications. Review this information
          carefully and discuss with your physician before use.
        </p>

        <div className="safety-grid">
          <div>
            <p className="safety-list-title">
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  color: '#34d399',
                }}
              >
                ✓
              </span>
              Indicated Uses
            </p>
            <ul className="safety-list">
              {[
                'Erectile dysfunction (ED) in adult men',
                'Pulmonary arterial hypertension (Sildenafil)',
                'Benign prostatic hyperplasia (Tadalafil)',
                'As directed by your prescribing physician',
              ].map((item) => (
                <li key={item}>
                  <span className="safety-check">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="safety-list-title" style={{ marginTop: '2rem' }}>
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(220, 38, 38, 0.1)',
                  border: '1px solid rgba(220, 38, 38, 0.25)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  color: '#f87171',
                }}
              >
                ✕
              </span>
              Absolute Contraindications
            </p>
            <ul className="safety-list">
              {[
                'Concurrent use of nitrates (e.g., nitroglycerin, isosorbide)',
                'Concurrent use of nitric oxide donors',
                'Severe cardiovascular disease or recent MI/stroke',
                'Hypersensitivity to sildenafil or tadalafil',
                'Severe hepatic impairment',
                'Patients under 18 years of age',
              ].map((item) => (
                <li key={item}>
                  <span className="safety-x">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="safety-list-title">
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  color: '#fcd34d',
                }}
              >
                !
              </span>
              Common Adverse Effects
            </p>
            <ul className="safety-list">
              {[
                'Headache (most common, ~16% of patients)',
                'Facial flushing and warmth',
                'Nasal congestion or rhinitis',
                'Dyspepsia or indigestion',
                'Visual disturbances (transient blue tinge)',
                'Hypotension, especially with other vasodilators',
                'Myalgia and back pain (tadalafil)',
              ].map((item) => (
                <li key={item}>
                  <span
                    className="safety-x"
                    style={{
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1px solid rgba(245, 158, 11, 0.2)',
                      color: '#fcd34d',
                    }}
                  >
                    !
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div
              style={{
                marginTop: '2rem',
                padding: '1.25rem',
                background: 'rgba(37, 99, 235, 0.06)',
                border: '1px solid rgba(37, 99, 235, 0.15)',
                borderRadius: '16px',
                fontSize: '0.8rem',
                color: '#93c5fd',
                lineHeight: '1.7',
              }}
            >
              <strong style={{ display: 'block', marginBottom: '0.5rem', color: '#bfdbfe' }}>
                Seek Immediate Medical Attention
              </strong>
              If you experience sudden vision or hearing loss, priapism (painful erection lasting
              more than 4 hours), severe hypotension, or signs of heart attack or stroke, call
              emergency services immediately.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─────────────────────────────────────────────────────── */
function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand-name">
            Vita<span>Rx</span> Pro
          </div>
          <p className="footer-brand-desc">
            A demonstration-only project showcasing premium pharmaceutical product
            presentation. This site does not sell, prescribe, or dispense medications.
            All content is for informational and demonstration purposes exclusively.
          </p>
          <span className="footer-demo-badge">
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#fbbf24',
                flexShrink: 0,
              }}
            />
            Demo Project — Not a Real Pharmacy
          </span>
        </div>

        <div>
          <p className="footer-col-title">Information</p>
          <ul className="footer-links">
            <li><a href="#products">Product Catalog</a></li>
            <li><a href="#safety">Safety Information</a></li>
            <li><a href="#safety">Contraindications</a></li>
            <li><a href="#safety">Adverse Effects</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Legal</p>
          <ul className="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Use</a></li>
            <li><a href="#">Medical Disclaimer</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-legal" style={{ marginBottom: '2rem' }}>
        <p>
          <strong>MEDICAL DISCLAIMER:</strong> The information on this demonstration website is
          provided for educational purposes only and is not a substitute for professional medical
          advice, diagnosis, or treatment. Always seek the advice of your physician or other
          qualified health provider with questions about a medical condition.
        </p>
        <p>
          <strong>PRESCRIPTION NOTICE:</strong> Sildenafil citrate (Viagra®) and tadalafil
          (Cialis®) are prescription-only medications approved by the U.S. Food and Drug
          Administration. They require evaluation by a licensed healthcare provider before use.
          Viagra® is a registered trademark of Pfizer Inc. Cialis® is a registered trademark of
          Eli Lilly and Company. This site has no affiliation with these companies.
        </p>
        <p>
          <strong>REGULATORY COMPLIANCE:</strong> This demonstration site does not facilitate the
          purchase, sale, or distribution of prescription medications. Purchasing prescription
          medications without a valid prescription is illegal and dangerous. Only licensed
          pharmacies may legally dispense prescription drugs. All DEA, FDA, and state pharmacy
          board regulations apply.
        </p>
        <p>
          <strong>DEMO NOTICE:</strong> Prices, availability, and all product details shown are
          fictitious and for demonstration purposes only. No transaction, prescription, or medical
          relationship is created by viewing this site. Minimum age to view: 18 years.
        </p>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © 2024 VitaRx Pro — Demo Project. No real products sold.
        </p>
        <span className="footer-fda-notice">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <circle cx="5" cy="5" r="4" stroke="#93c5fd" strokeWidth="1" />
            <path d="M5 3v3M5 7.5v.5" stroke="#93c5fd" strokeWidth="1" strokeLinecap="round" />
          </svg>
          FDA Rx-Only Medications
        </span>
      </div>
    </footer>
  )
}

/* ─── Page ────────────────────────────────────────────────────────── */
function HomePage() {
  const [ageVerified, setAgeVerified] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const verified = sessionStorage.getItem('vitarx-age-verified')
    if (verified === '1') setAgeVerified(true)
  }, [])

  const handleAgeConfirm = () => {
    sessionStorage.setItem('vitarx-age-verified', '1')
    setAgeVerified(true)
  }

  if (!mounted) return null

  return (
    <>
      {!ageVerified && <AgeGate onConfirm={handleAgeConfirm} />}
      <div style={{ visibility: ageVerified ? 'visible' : 'hidden' }}>
        <Navbar />
        <HeroSection />
        <DisclaimerBanner />
        <ProductsSection />
        <FeaturesSection />
        <SafetySection />
        <SiteFooter />
      </div>
    </>
  )
}
