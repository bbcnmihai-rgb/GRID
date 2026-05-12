'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReviewsBanner from '@/components/ReviewsBanner';
import { Icons } from '@/components/Icons';
import { BRANDS } from '@/lib/data';

const CATEGORIES = [
  { id: 'camera', label: 'Corp cameră', sub: 'Mirrorless / DSLR / Cinema', icon: <Icons.camera size={32} /> },
  { id: 'drone', label: 'Dronă', sub: 'Consumer / Pro / FPV', icon: <Icons.drone size={32} /> },
  { id: 'lens', label: 'Obiectiv', sub: 'Prim / Zoom / Cinema', icon: <Icons.lens size={32} /> },
  { id: 'accessory', label: 'Accesoriu', sub: 'Gimbal / Microfon / Filtru', icon: <Icons.pkg size={32} /> },
];

const CONDITIONS = [
  { id: 'mint', grade: 'A', name: 'Impecabilă', desc: 'Pare neutilizată. Fără urme, fără praf.', mult: '×0.85', multiplier: 0.85 },
  { id: 'good', grade: 'B', name: 'Bună', desc: 'Utilizare ușoară. Urme cosmetice minore.', mult: '×0.65', multiplier: 0.65 },
  { id: 'fair', grade: 'C', name: 'Acceptabilă', desc: 'Utilizare intensă. Uzură vizibilă, complet funcțională.', mult: '×0.45', multiplier: 0.45 },
  { id: 'parts', grade: 'D', name: 'Pentru piese', desc: 'Defecte cosmetice sau funcționale.', mult: '×0.20', multiplier: 0.20 },
];

const BASE_PRICES: Record<string, number> = { camera: 1800, drone: 1200, lens: 700, accessory: 180 };

export default function SellPage() {
  const [step, setStep] = useState(1);
  const [cat, setCat] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [yearBought, setYearBought] = useState('');
  const [condition, setCondition] = useState('');
  const [accessories, setAccessories] = useState({ box: false, charger: false, manual: false, lens: false, warranty: false });
  const [notes, setNotes] = useState('');
  const quoteRef = useRef<HTMLSpanElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const ageDepreciation = (yr: string) => {
    if (!yr) return 1;
    const age = 2026 - parseInt(yr);
    return Math.max(0.4, 1 - age * 0.08);
  };
  const accessoryBonus = Object.values(accessories).filter(Boolean).length * 0.025;
  const base = cat ? BASE_PRICES[cat] : 0;
  const mult = condition ? (CONDITIONS.find(c => c.id === condition)?.multiplier ?? 0) : 0;
  const quote = Math.round(base * mult * ageDepreciation(yearBought) * (1 + accessoryBonus));
  const quoteRange = [Math.round(quote * 0.9), Math.round(quote * 1.1)];

  const canNext = () => {
    if (step === 1) return !!cat;
    if (step === 2) return !!(brand && model && yearBought);
    if (step === 3) return !!condition;
    return true;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(heroRef.current.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15, delay: 0.1 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!formRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(formRef.current,
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [step]);

  useEffect(() => {
    if (!quoteRef.current || !quote) return;
    gsap.fromTo(quoteRef.current, { textContent: '0' }, {
      textContent: String(quote), duration: 0.6, ease: 'power2.out', snap: { textContent: 1 },
      onUpdate: function () {
        if (quoteRef.current) {
          quoteRef.current.textContent = Math.round(parseFloat(quoteRef.current.textContent || '0')).toLocaleString();
        }
      }
    });
  }, [quote]);

  return (
    <>
      <div className="promo-banner">
        <span>Livrare gratuită în 2 zile pentru orice comandă peste $99.</span>
        <span className="promo-dot" />
        <span>Test de teren 30 de zile pentru toate camerele GRID.</span>
        <a className="promo-cta">Vezi ofertele</a>
      </div>
      <Header />
      <main>
        <div className="container">
          <section className="sell-hero" ref={heroRef}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="hero-eyebrow" style={{ background: 'var(--color-primary)', color: 'white', opacity: 0 }}>
                Trade-in · Ofertă instantanee
              </span>
              <h1 style={{ opacity: 0 }}>Echipamentul tău vechi, la un preț corect.</h1>
              <p style={{ opacity: 0 }}>Spune-ne ce vinzi, descrie uzura în calculatorul nostru și îți vom trimite un cec în 48 de ore. Fără negocieri. Fără taxe ascunse.</p>
              <div className="sell-amount" style={{ opacity: 0 }}>
                <span className="sell-amount-label">Plată medie luna aceasta</span>
                <span className="sell-amount-value">$1.247</span>
              </div>
            </div>
            <div className="sell-hero-side">
              {[
                { icon: <Icons.upload size={18} />, title: 'Spune-ne ce ai', sub: 'Categorie, brand, model, vârstă' },
                { icon: <Icons.shield size={18} />, title: 'Primești o ofertă în secunde', sub: 'Se ajustează în timp real pe măsură ce descrii uzura' },
                { icon: <Icons.truck size={18} />, title: 'Transport prepaid gratuit', sub: 'Etichetă trimisă pe email' },
                { icon: <Icons.cash size={18} />, title: 'Plătit în 48 de ore', sub: 'Transfer bancar sau credit magazin GRID (+5%)' },
              ].map(({ icon, title, sub }, i) => (
                <div className="sell-hero-side-row" key={i}>
                  <div className="sell-hero-side-icon">{icon}</div>
                  <div className="sell-hero-side-meta">
                    <div className="sell-hero-side-title">{title}</div>
                    <div className="sell-hero-side-sub">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stepper */}
          <div className="stepper">
            {[{ n: 1, label: 'Pasul 1', title: 'Categorie' }, { n: 2, label: 'Pasul 2', title: 'Identificare' }, { n: 3, label: 'Pasul 3', title: 'Stare' }, { n: 4, label: 'Pasul 4', title: 'Confirmare' }].map((s, i) => (
              <div key={s.n} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div className={`step ${step === s.n ? 'active' : ''} ${step > s.n ? 'complete' : ''}`}>
                  <span className="step-num">{step > s.n ? <Icons.check /> : s.n}</span>
                  <div className="step-meta">
                    <span className="step-label">{s.label}</span>
                    <span className="step-title">{s.title}</span>
                  </div>
                </div>
                {i < 3 && <div className={`step-connector ${step > s.n ? 'complete' : ''}`} />}
              </div>
            ))}
          </div>

          <div className="sell-layout">
            <div className="sell-form-card" ref={formRef}>
              {step === 1 && (
                <>
                  <h2>Ce vinzi?</h2>
                  <p className="sub">Alege cea mai potrivită opțiune. Aceasta stabilește valoarea de pornire.</p>
                  <div className="choice-grid">
                    {CATEGORIES.map(c => (
                      <button key={c.id} className={`choice ${cat === c.id ? 'selected' : ''}`} onClick={() => setCat(c.id)}>
                        <span className="choice-check"><Icons.check size={12} /></span>
                        <span className="choice-icon">{c.icon}</span>
                        <span className="choice-label">{c.label}</span>
                        <span className="choice-sub">{c.sub}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2>Identifică produsul</h2>
                  <p className="sub">Ajută-ne să găsim vânzări comparabile.</p>
                  <div className="field">
                    <label className="field-label">Brand</label>
                    <select className="field-select" value={brand} onChange={e => setBrand(e.target.value)}>
                      <option value="">Selectează un brand…</option>
                      {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label">Model</label>
                    <input className="field-input" placeholder="ex. Alpha 7 IV, Mavic 3 Pro, RF 50mm f/1.2L" value={model} onChange={e => setModel(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="field-label">Anul achiziției</label>
                    <select className="field-select" value={yearBought} onChange={e => setYearBought(e.target.value)}>
                      <option value="">Selectează anul…</option>
                      {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <span className="field-hint">O aproximație este bine — verificăm cu numerele de serie mai târziu.</span>
                  </div>
                  <div className="field">
                    <label className="field-label">Ce este inclus? (fiecare adaugă ~2,5%)</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {(Object.entries({ box: 'Cutia originală', charger: 'Încărcător / cabluri', manual: 'Manual', lens: 'Obiectiv kit', warranty: 'Card de garanție' }) as [keyof typeof accessories, string][]).map(([k, label]) => (
                        <label key={k} className="filter-check" style={{ padding: '8px 12px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-full)' }}>
                          <input type="checkbox" checked={accessories[k]} onChange={() => setAccessories(a => ({ ...a, [k]: !a[k] }))} />
                          <span className="filter-check-box" />
                          <span className="filter-check-label">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2>Descrie uzura</h2>
                  <p className="sub">Fii sincer — inspecționăm la primire și oferta ta este blocată dacă se potrivește.</p>
                  <div className="condition-options">
                    {CONDITIONS.map(c => (
                      <div key={c.id} className={`condition-card ${condition === c.id ? 'selected' : ''}`} onClick={() => setCondition(c.id)}>
                        <span className="condition-multiplier">{c.mult}</span>
                        <div className="condition-grade">{c.grade}</div>
                        <div className="condition-name">{c.name}</div>
                        <div className="condition-desc">{c.desc}</div>
                      </div>
                    ))}
                  </div>
                  <div className="field" style={{ marginTop: 24 }}>
                    <label className="field-label">Altceva? (opțional)</label>
                    <textarea className="field-textarea" placeholder="ex. Număr declanșări, istoricul curățării senzorului, zgârieturi…" value={notes} onChange={e => setNotes(e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', gap: 12, padding: 16, background: 'var(--color-surface-soft)', borderRadius: 'var(--radius-lg)', marginTop: 16, fontSize: 13 }}>
                    <Icons.warn size={20} />
                    <span>Preferi o fotografie? Folosește <Link href="/evaluate" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Estimatorul bazat pe fotografii</Link>.</span>
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <h2>Confirmă și trimite</h2>
                  <p className="sub">Verifică oferta. Acceptă pentru a tipări o etichetă de transport gratuită.</p>
                  <div style={{ background: 'var(--color-surface-soft)', borderRadius: 'var(--radius-lg)', padding: 24, marginBottom: 20 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div><div className="step-label">Categorie</div><div style={{ fontWeight: 700, marginTop: 4 }}>{cat ? cat[0].toUpperCase() + cat.slice(1) : '—'}</div></div>
                      <div><div className="step-label">Brand · Model</div><div style={{ fontWeight: 700, marginTop: 4 }}>{brand} {model || '—'}</div></div>
                      <div><div className="step-label">An</div><div style={{ fontWeight: 700, marginTop: 4 }}>{yearBought || '—'}</div></div>
                      <div><div className="step-label">Stare</div><div style={{ fontWeight: 700, marginTop: 4 }}>{condition ? condition[0].toUpperCase() + condition.slice(1) : '—'}</div></div>
                    </div>
                  </div>
                  <div className="field">
                    <label className="field-label">Preferință plată</label>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <label className="choice" style={{ flex: 1, padding: '14px 12px' }}>
                        <strong>Transfer bancar</strong>
                        <span className="choice-sub">${quote.toLocaleString()} · 48h</span>
                      </label>
                      <label className="choice selected" style={{ flex: 1, padding: '14px 12px' }}>
                        <strong>Credit magazin GRID</strong>
                        <span className="choice-sub">${Math.round(quote * 1.05).toLocaleString()} · instant</span>
                      </label>
                    </div>
                  </div>
                </>
              )}

              <div className="form-nav">
                <button className="btn-ghost" onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1} style={{ opacity: step === 1 ? 0.4 : 1 }}>
                  ← Înapoi
                </button>
                {step < 4 ? (
                  <button className="btn-buy" onClick={() => setStep(s => s + 1)} disabled={!canNext()} style={{ opacity: canNext() ? 1 : 0.4, padding: '14px 28px' }}>
                    Continuă
                  </button>
                ) : (
                  <button className="btn-buy" style={{ padding: '14px 28px' }}>Acceptă &amp; tipărește eticheta</button>
                )}
              </div>
            </div>

            {/* Quote panel */}
            <aside className="quote-panel">
              <div className="quote-head">
                <span className="quote-head-title">Oferta ta live</span>
                {cat && condition ? <span className="quote-status live">● Live</span> : <span className="quote-status">În așteptare</span>}
              </div>
              <div className="quote-amount">
                <span className="quote-amount-currency">$</span>
                <span ref={quoteRef}>{quote ? quote.toLocaleString() : '0'}</span>
              </div>
              <div className="quote-range">
                {quote ? `Interval: $${quoteRange[0].toLocaleString()} – $${quoteRange[1].toLocaleString()} · bazat pe vânzările din 12 luni` : 'Completează formularul pentru a vedea oferta.'}
              </div>
              <div className="quote-breakdown">
                {[
                  { label: 'Valoare de bază', value: `$${base.toLocaleString()}` },
                  { label: `Stare ${condition ? `(${condition})` : ''}`, value: mult ? `× ${mult.toFixed(2)}` : '—' },
                  { label: `Vârstă ${yearBought ? `(${2026 - parseInt(yearBought)} ani)` : ''}`, value: yearBought ? `× ${ageDepreciation(yearBought).toFixed(2)}` : '—' },
                  { label: 'Bonus accesorii', value: `+${(accessoryBonus * 100).toFixed(1)}%` },
                ].map(r => (
                  <div key={r.label} className="quote-row">
                    <span className="label">{r.label}</span>
                    <span className="value">{r.value}</span>
                  </div>
                ))}
                <div className="quote-row subtotal">
                  <span className="label">Plată estimată</span>
                  <span className="value">${quote.toLocaleString()}</span>
                </div>
              </div>
              <button className="btn-buy quote-cta" disabled={step !== 4} style={{ opacity: step === 4 ? 1 : 0.4 }}>
                {step === 4 ? 'Acceptă oferta' : 'Continuă la pasul următor'}
              </button>
              <p className="quote-fine">Oferta este blocată timp de 14 zile după inspecție. Returnare gratuită dacă nu accepți oferta finală.</p>
            </aside>
          </div>

          <ReviewsBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
