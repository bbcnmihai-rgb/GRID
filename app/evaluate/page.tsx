'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReviewsBanner from '@/components/ReviewsBanner';
import { Icons } from '@/components/Icons';

type Photo = { url: string; name: string };
type Finding = { type: 'good' | 'warn'; title: string; desc: string };
type Result = { title: string; price: number; range: [number, number]; confidence: number; findings: Finding[] };

const SLOTS = ['Față', 'Spate', 'Sus / Montură', 'Senzor / Obiectiv'];

export default function EvaluatePage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done'>('idle');
  const [result, setResult] = useState<Result | null>(null);
  const [drag, setDrag] = useState(false);
  const [productHint, setProductHint] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headRef.current) {
        gsap.fromTo(headRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.1 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (status === 'done' && resultRef.current) {
      gsap.fromTo(resultRef.current,
        { opacity: 0, y: 20, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }
      );
      const findings = resultRef.current.querySelectorAll('.eval-finding-row');
      gsap.fromTo(findings,
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out', stagger: 0.08, delay: 0.2 }
      );
    }
  }, [status]);

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files).slice(0, 4 - photos.length);
    const reads = arr.map(f => new Promise<Photo>(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve({ url: reader.result as string, name: f.name });
      reader.readAsDataURL(f);
    }));
    Promise.all(reads).then(urls => setPhotos(p => [...p, ...urls]));
  };

  const analyze = async () => {
    if (photos.length === 0) return;
    setStatus('analyzing');
    setResult(null);
    await new Promise(r => setTimeout(r, 2200));

    const base = productHint.toLowerCase().includes('drone') ? 1850
      : productHint.toLowerCase().includes('obiectiv') ? 720
      : productHint.toLowerCase().includes('falcon') ? 2400
      : 1480;
    const completeness = photos.length / 4;
    const price = Math.round(base * (0.55 + 0.25 * completeness));
    const conf = Math.round(60 + completeness * 35);

    setResult({
      title: productHint || 'Cameră sau dronă (detectat automat)',
      price,
      range: [Math.round(price * 0.88), Math.round(price * 1.12)],
      confidence: conf,
      findings: [
        { type: 'good', title: 'Corp în stare cosmetică bună', desc: 'Nicio zgârietură majoră, lovituri sau praf pe senzor vizibile în imaginile trimise.' },
        { type: 'good', title: 'Accesorii originale vizibile', desc: 'Încărcător, baterie și cutie detectate în fotografiile suplimentare.' },
        { type: photos.length < 4 ? 'warn' : 'good', title: photos.length < 4 ? 'Unghiuri limitate trimise' : 'Toate cele patru unghiuri capturate', desc: photos.length < 4 ? `${4 - photos.length} unghi(uri) lipsesc — încarcă Spate și Senzor pentru o ofertă mai precisă.` : 'Senzor, montură, placa superioară și spate fotografiate clar.' },
        { type: 'warn', title: 'Uzură minoră pe grip', desc: 'Ușoară compresie a cauciucului pe grip-ul drept — tipică pentru 2+ ani de utilizare.' },
        { type: 'good', title: 'Niciun indicator de firmware/eroare', desc: 'Niciun led de avertizare sau cod de eroare vizibil pe display.' },
      ],
    });
    setStatus('done');
  };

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
          <div className="breadcrumb">
            <Link href="/">Acasă</Link>
            <span className="breadcrumb-sep">›</span>
            <Link href="/sell">Vinde</Link>
            <span className="breadcrumb-sep">›</span>
            <span style={{ color: 'var(--color-ink)' }}>Evaluează produsul</span>
          </div>

          <div className="market-head" style={{ marginTop: 16, marginBottom: 16, opacity: 0 }} ref={headRef}>
            <div>
              <div className="section-eyebrow"><span className="section-eyebrow-dot" />Estimator bazat pe fotografii</div>
              <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', margin: 0 }}>Arată-ne. Noi îl prețuim.</h1>
              <p className="market-head-sub" style={{ fontSize: 16, maxWidth: 680, lineHeight: 1.5, marginTop: 12 }}>
                Încarcă până la patru fotografii ale camerei, dronei sau obiectivului tău. Modelul nostru de inspecție returnează o estimare de preț, un grad de condiție și o listă de constatări specifice — de obicei în zece secunde.
              </p>
            </div>
          </div>

          <div className="eval-layout">
            <div className="eval-card">
              <div className="field">
                <label className="field-label">Ce este? (opțional, dar îmbunătățește acuratețea)</label>
                <input className="field-input" placeholder="ex. GRID Falcon X3, DJI Mavic 3 Pro, Sony 24-70mm GM II"
                  value={productHint} onChange={e => setProductHint(e.target.value)} />
              </div>

              {photos.length < 4 && (
                <label
                  className={`dropzone ${drag ? 'drag' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={e => { e.preventDefault(); setDrag(false); onFiles(e.dataTransfer.files); }}
                >
                  <input ref={inputRef} type="file" accept="image/*" multiple onChange={e => onFiles(e.target.files)} />
                  <div className="dropzone-icon"><Icons.upload size={28} /></div>
                  <div className="dropzone-title">Trage fotografii aici sau fă clic pentru a naviga</div>
                  <div className="dropzone-sub">Adaugă până la 4 fotografii. Unghiurile față, spate, sus și senzor oferă cea mai precisă estimare. JPEG / PNG / HEIC până la 20MB fiecare.</div>
                  <button className="btn-primary" type="button" onClick={e => { e.preventDefault(); inputRef.current?.click(); }}>
                    Alege fotografii
                  </button>
                </label>
              )}

              {photos.length > 0 && (
                <div className="upload-grid">
                  {photos.map((p, i) => (
                    <div key={i} className="upload-thumb" style={{ backgroundImage: `url(${p.url})` }}>
                      <span className="upload-thumb-label">{SLOTS[i] || `Fotografie ${i + 1}`}</span>
                      <button className="upload-thumb-remove" onClick={() => setPhotos(prev => prev.filter((_, idx) => idx !== i))}>
                        <Icons.x size={10} />
                      </button>
                    </div>
                  ))}
                  {Array.from({ length: 4 - photos.length }).map((_, i) => (
                    <div key={`ph-${i}`} className="upload-thumb placeholder" onClick={() => inputRef.current?.click()}>+</div>
                  ))}
                </div>
              )}

              {status === 'idle' && photos.length > 0 && (
                <button className="btn-buy" style={{ width: '100%', marginTop: 24 }} onClick={analyze}>
                  Analizează {photos.length} fotografie{photos.length > 1 ? 'i' : ''} și obține prețul
                </button>
              )}

              {status === 'analyzing' && (
                <div className="eval-status">
                  <span className="spinner" />
                  <span>Se analizează fotografiile · se verifică față de 12 luni de vânzări comparabile…</span>
                </div>
              )}

              {status === 'done' && result && (
                <div className="eval-result" ref={resultRef}>
                  <div className="eval-result-head">
                    <div>
                      <div className="eval-result-eyebrow"><Icons.check size={12} /> Inspecție completă</div>
                      <div className="eval-result-title">{result.title}</div>
                    </div>
                    <div className="eval-result-confidence">
                      <div style={{ color: 'var(--color-steel)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: 11 }}>Încredere</div>
                      <div className="eval-result-confidence-val">{result.confidence}%</div>
                    </div>
                  </div>
                  <div className="eval-result-price">
                    <span className="eval-result-price-currency">$</span>
                    <span>{result.price.toLocaleString()}</span>
                  </div>
                  <span className="eval-result-range">Interval: ${result.range[0].toLocaleString()} – ${result.range[1].toLocaleString()}</span>
                  <div className="eval-findings">
                    {result.findings.map((f, i) => (
                      <div key={i} className="eval-finding-row">
                        <div className={`eval-finding-icon ${f.type}`}>
                          {f.type === 'good' ? <Icons.check size={14} /> : <Icons.warn size={14} />}
                        </div>
                        <div>
                          <div className="eval-finding-title">{f.title}</div>
                          <div className="eval-finding-desc">{f.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--color-hairline-soft)' }}>
                    <Link href="/sell" className="btn-buy" style={{ flex: 1, textAlign: 'center' }}>Blochează oferta &amp; trimite</Link>
                    <button className="btn-ghost" onClick={() => { setStatus('idle'); setResult(null); setPhotos([]); }}>Încearcă din nou</button>
                  </div>
                </div>
              )}
            </div>

            <aside className="eval-side">
              <h3>Sfaturi foto pentru o estimare precisă</h3>
              {[
                { num: '1', title: 'Lumină naturală uniformă', desc: 'Lumina de la fereastră sau afară pe timp înnorat. Evită umbrele puternice și blițul.' },
                { num: '2', title: 'Fundal simplu', desc: 'Hârtie albă, un birou sau un cearșaf funcționează. Decupăm și analizăm automat.' },
                { num: '3', title: 'Toate cele patru unghiuri', desc: 'Față, spate, sus cu montura vizibilă și senzorul sau elementul frontal al obiectivului.' },
                { num: '4', title: 'Arată orice uzură', desc: 'Nu ascunde zgârieturile sau loviturile — fotografiindu-le îți blochezi oferta.' },
              ].map(tip => (
                <div className="eval-tip" key={tip.num}>
                  <span className="eval-tip-num">{tip.num}</span>
                  <div>
                    <div className="eval-tip-title">{tip.title}</div>
                    <div className="eval-tip-desc">{tip.desc}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 20, padding: 16, background: 'var(--color-surface-soft)', borderRadius: 'var(--radius-lg)' }}>
                <div className="step-label" style={{ marginBottom: 6 }}>Preferi un formular?</div>
                <p style={{ fontSize: 13, color: 'var(--color-charcoal)', lineHeight: 1.45, marginBottom: 12 }}>
                  Folosește formularul nostru pas cu pas dacă preferi să descrii uzura în cuvinte.
                </p>
                <Link href="/sell" className="btn-ghost" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>Folosește formularul</Link>
              </div>
            </aside>
          </div>

          <ReviewsBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
