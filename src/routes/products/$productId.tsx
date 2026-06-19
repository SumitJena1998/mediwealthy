import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetailPage,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

const PILL_STYLES: Record<number, { gradient: string; glow: string; bg: string }> = {
  1: {
    bg: 'linear-gradient(135deg, #060e22 0%, #0a1835 100%)',
    glow: 'rgba(37, 99, 235, 0.6)',
    gradient:
      'linear-gradient(145deg, #9ec5f7 0%, #5aaaf5 20%, #2a7de8 45%, #1654c0 65%, #0b3080 85%, #071a50 100%)',
  },
  2: {
    bg: 'linear-gradient(135deg, #100820 0%, #1a0c35 100%)',
    glow: 'rgba(124, 58, 237, 0.6)',
    gradient:
      'linear-gradient(145deg, #d8b4fe 0%, #a78bfa 20%, #7c3aed 45%, #5b21b6 65%, #3b0764 85%, #1e0348 100%)',
  },
  3: {
    bg: 'linear-gradient(135deg, #031410 0%, #052620 100%)',
    glow: 'rgba(13, 148, 136, 0.6)',
    gradient:
      'linear-gradient(145deg, #99f6e4 0%, #2dd4bf 20%, #0d9488 45%, #0f766e 65%, #134e4a 85%, #042f2e 100%)',
  },
}

function ProductDetailPage() {
  const product = Route.useLoaderData()
  const style = PILL_STYLES[product.id] ?? PILL_STYLES[1]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-void)' }}>
      {/* Background ambient */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: `radial-gradient(ellipse 50% 50% at 80% 30%, ${style.glow.replace('0.6', '0.08')} 0%, transparent 60%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="product-detail-page" style={{ position: 'relative', zIndex: 1 }}>
        {/* Left: Visual */}
        <div>
          <div className="product-detail-visual" style={{ background: style.bg }}>
            {/* Noise texture */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
                borderRadius: 'inherit',
                opacity: 0.5,
              }}
            />
            {/* Radial glow */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(ellipse at 50% 55%, ${style.glow.replace('0.6', '0.22')} 0%, transparent 65%)`,
                borderRadius: 'inherit',
              }}
            />

            <div className="product-detail-pill-scene" style={{ position: 'relative', zIndex: 2 }}>
              {/* Glow halo */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-50px',
                  borderRadius: '50%',
                  background: `radial-gradient(ellipse, ${style.glow.replace('0.6', '0.3')} 0%, transparent 65%)`,
                  animation: 'glowPulse 3.5s ease-in-out infinite',
                }}
              />
              <div
                className="product-detail-pill"
                style={{
                  background: style.gradient,
                  boxShadow: `
                    0 0 60px ${style.glow},
                    0 0 120px ${style.glow.replace('0.6', '0.3')},
                    inset 0 6px 18px rgba(255,255,255,0.3),
                    inset 0 -6px 14px rgba(0,10,60,0.6),
                    16px 16px 40px rgba(0,0,0,0.7)
                  `,
                }}
              />
            </div>

            <div className="product-detail-name" style={{ position: 'relative', zIndex: 2 }}>
              {product.name}
            </div>

            {/* Floating specs */}
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                padding: '0.625rem 0.875rem',
                background: 'rgba(10, 20, 41, 0.85)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                backdropFilter: 'blur(12px)',
                zIndex: 3,
              }}
            >
              <div
                style={{
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '0.2rem',
                }}
              >
                Dosage
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {product.dosage}
              </div>
            </div>
          </div>

          {/* Inline specs card */}
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1.25rem 1.5rem',
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.055)',
              borderRadius: '16px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '1.25rem',
            }}
          >
            {[
              { label: 'Active Ingredient', value: product.activeIngredient },
              { label: 'Onset', value: product.onset },
              { label: 'Duration', value: product.duration },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                  {s.label}
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="product-detail-info">
          <Link to="/" className="back-link">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Catalog
          </Link>

          <div className="product-detail-category">{product.category}</div>
          <h1 className="product-detail-title">{product.name}</h1>
          <p className="product-detail-generic">{product.genericName} · Prescription Required</p>

          <div className="product-rx-tag" style={{ marginBottom: '1.5rem' }}>
            Rx Only — Not Available Without Prescription
          </div>

          <div className="product-detail-desc">{product.description}</div>

          {/* Indications */}
          <div className="product-detail-list-title">Approved Indications</div>
          <div className="product-detail-tags">
            {product.indications.map((ind) => (
              <span key={ind} className="detail-tag detail-tag-blue">{ind}</span>
            ))}
          </div>

          {/* Contraindications */}
          <div className="product-detail-list-title">Contraindications</div>
          <div className="product-detail-tags">
            {product.contraindications.map((c) => (
              <span key={c} className="detail-tag detail-tag-red">{c}</span>
            ))}
          </div>

          {/* Side effects */}
          <div className="product-detail-list-title">Common Side Effects</div>
          <div className="product-detail-tags">
            {product.sideEffects.map((s) => (
              <span key={s} className="detail-tag detail-tag-amber">{s}</span>
            ))}
          </div>

          {/* Price + CTA */}
          <div className="product-detail-price-section">
            <div>
              <div className="product-detail-price">
                ${(product.price / 100).toFixed(2)}
              </div>
              <div className="product-detail-price-note">Per 30-day supply · Demo price only</div>
            </div>
            <button
              style={{
                padding: '0.875rem 1.75rem',
                background: 'linear-gradient(135deg, #c9a84c, #e8cc7a)',
                border: 'none',
                borderRadius: '14px',
                color: '#03060f',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.06em',
                cursor: 'pointer',
                opacity: 0.6,
                position: 'relative',
              }}
              title="Not functional — demonstration only"
              disabled
            >
              Requires Prescription
            </button>
          </div>

          {/* Rx notice */}
          <div className="detail-rx-notice">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: '1px' }}>
              <circle cx="8" cy="8" r="6.5" stroke="#f87171" strokeWidth="1" />
              <path d="M8 5v4M8 10.5v.5" stroke="#f87171" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <span>
              <strong style={{ color: '#fecaca' }}>DEMO ONLY.</strong> This page does not
              constitute a prescription, medical advice, or an offer to sell medication.
              {product.name} requires evaluation by a licensed physician. Only a qualified
              healthcare provider may determine if this medication is appropriate for you.
              If you are experiencing a medical emergency, call 911.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
