'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ReviewsBanner from '@/components/ReviewsBanner';
import { Icons } from '@/components/Icons';
import { PRODUCTS } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

const featured = PRODUCTS.filter(p =>
  ['falcon-x3', 'falcon-air', 'sony-a7-iv', 'dji-mavic-3', 'fuji-xt5', 'lens-70-200', 'gimbal-pro', 'falcon-r2'].includes(p.id)
);

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const heroCtasRef = useRef<HTMLDivElement>(null);
  const heroEyebrowRef = useRef<HTMLSpanElement>(null);
  const heroStatsRef = useRef<HTMLDivElement>(null);
  const catGridRef = useRef<HTMLDivElement>(null);
  const featureGridRef = useRef<HTMLDivElement>(null);
  const productGridRef = useRef<HTMLDivElement>(null);
  const reassuranceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations — staggered entrance
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(heroEyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
        .fromTo(heroTitleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
        .fromTo(heroSubRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .fromTo(heroCtasRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2')
        .fromTo(heroStatsRef.current, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, '-=0.4');

      // Category rail — stagger on scroll
      if (catGridRef.current) {
        gsap.fromTo(catGridRef.current.children,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out', stagger: 0.1,
            scrollTrigger: { trigger: catGridRef.current, start: 'top 82%', once: true }
          }
        );
      }

      // Feature grid
      if (featureGridRef.current) {
        gsap.fromTo(featureGridRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15,
            scrollTrigger: { trigger: featureGridRef.current, start: 'top 82%', once: true }
          }
        );
      }

      // Product grid
      if (productGridRef.current) {
        gsap.fromTo(productGridRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.08,
            scrollTrigger: { trigger: productGridRef.current, start: 'top 85%', once: true }
          }
        );
      }

      // Reassurance row
      if (reassuranceRef.current) {
        gsap.fromTo(reassuranceRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.1,
            scrollTrigger: { trigger: reassuranceRef.current, start: 'top 88%', once: true }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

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
        <div className="container-wide">
          <section className="hero" ref={heroRef}>
            <div className="hero-bg" aria-hidden="true" />
            <div className="hero-stats" ref={heroStatsRef} style={{ opacity: 0 }}>
              <div>
                <div className="hero-stat-label">Pe stoc</div>
                <div className="hero-stat-value">12.800+</div>
              </div>
              <div>
                <div className="hero-stat-label">Livrare Gratuită</div>
                <div className="hero-stat-value">2 zile</div>
              </div>
              <div>
                <div className="hero-stat-label">Garanție</div>
                <div className="hero-stat-value">30 zile</div>
              </div>
            </div>
            <div className="hero-content">
              <span className="hero-eyebrow" ref={heroEyebrowRef} style={{ opacity: 0 }}>
                <Icons.zap /> Falcon X3 · precomandă disponibilă
              </span>
              <h1 className="hero-title" ref={heroTitleRef} style={{ opacity: 0 }}>
                Construit să zboare.<br />Construit să filmeze.
              </h1>
              <p className="hero-subtitle" ref={heroSubRef} style={{ opacity: 0 }}>
                O gamă flagship de camere și drone, fiecare piesă de care ai nevoie pentru a le menține în funcțiune și singurul retailer care îți cumpără vechiul kit la un preț corect.
              </p>
              <div className="hero-ctas" ref={heroCtasRef} style={{ opacity: 0 }}>
                <Link href="/marketplace" className="btn-primary btn-lg">Cumpără gama</Link>
                <Link href="/sell" className="btn-secondary btn-lg">Vinde-ți echipamentul</Link>
              </div>
            </div>
          </section>
        </div>

        <div className="container">
          {/* Category rail */}
          <section className="section-tight">
            <div className="section-head">
              <div>
                <div className="section-eyebrow"><span className="section-eyebrow-dot" />Cumpără pe categorie</div>
                <h2 className="section-title">Tot kit-ul. Un singur raft.</h2>
              </div>
              <Link href="/marketplace" className="section-link">Toate produsele ›</Link>
            </div>
            <div className="cat-rail-grid" ref={catGridRef}>
              <Link href="/marketplace" className="cat-card" style={{ backgroundImage: 'linear-gradient(180deg,rgba(0,0,0,0.0),rgba(0,0,0,0.2)), url(https://s13emagst.akamaized.net/products/45320/45319684/images/res_b19fca9987d666a45239471d613f6856.jpg?width=720&height=720&hash=5A89392E3A13B97585B53D4C0224B7BC)' }}>
                <div className="cat-meta">
                  <div className="cat-price">De la $799</div>
                  <div className="cat-name">Camere</div>
                </div>
                <span className="cat-arrow">›</span>
              </Link>
              <Link href="/marketplace" className="cat-card" style={{ backgroundImage: 'linear-gradient(180deg,rgba(0,0,0,0.0),rgba(0,0,0,0.3)), url(https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=900&q=85&auto=format&fit=crop)' }}>
                <div className="cat-meta">
                  <div className="cat-price">De la $599</div>
                  <div className="cat-name">Drone</div>
                </div>
                <span className="cat-arrow">›</span>
              </Link>
              <Link href="/marketplace" className="cat-card light" style={{ backgroundImage: 'url(https://fstudio.vtexassets.com/arquivos/ids/655148/tamron-sp-70-200mm-f-2-8-di-vc-usd-canon-23698-855.jpg?v=636725498029830000)' }}>
                <div className="cat-meta">
                  <div className="cat-price">De la $349</div>
                  <div className="cat-name">Obiective</div>
                </div>
                <span className="cat-arrow">›</span>
              </Link>
              <Link href="/marketplace" className="cat-card" style={{ backgroundImage: 'linear-gradient(180deg,rgba(0,0,0,0.0),rgba(0,0,0,0.4)), url(https://sigmanortec.ro/1986-large_default/set-elice-drona-1045-gaura-patrata-cwccw-254mm.jpg)' }}>
                <div className="cat-meta">
                  <div className="cat-price">De la $19</div>
                  <div className="cat-name">Piese</div>
                </div>
                <span className="cat-arrow">›</span>
              </Link>
            </div>
          </section>

          {/* Editorial features */}
          <section className="section">
            <div className="feature-grid" ref={featureGridRef}>
              <div className="feature-card tall" style={{ backgroundImage: 'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKDvn4DeWqfjN82_WUR_KAPj3onTFUSqTUAA&s)' }}>
                <div className="feature-card-body">
                  <div className="feature-card-eyebrow">Nou · drone</div>
                  <h3 className="feature-card-title">Falcon Air Pro decolează.</h3>
                  <p>CMOS 1 inch, baterie de 45 de minute și un sistem redesenat de evitare a obstacolelor care vede prin ceață. Construit să zboare oriunde.</p>
                </div>
              </div>
              <div style={{ display: 'grid', gap: 24 }}>
                <div className="feature-card short" style={{ backgroundImage: 'linear-gradient(135deg,#0064E0,#0143B5)' }}>
                  <div className="feature-card-body">
                    <div className="feature-card-eyebrow">Vinde-ți echipamentul</div>
                    <h3 className="feature-card-title">Plătit în 48 de ore.</h3>
                  </div>
                </div>
                <div className="feature-card short light" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=900&q=85&auto=format&fit=crop)', backgroundColor: '#F2F4F7' }}>
                  <div className="feature-card-body">
                    <div className="feature-card-eyebrow" style={{ color: 'rgba(10,19,23,0.6)' }}>Compatibil</div>
                    <h3 className="feature-card-title" style={{ color: '#0A1317' }}>Piese care se potrivesc.</h3>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Bestsellers */}
          <section className="section">
            <div className="section-head">
              <div>
                <div className="section-eyebrow"><span className="section-eyebrow-dot" />Cele mai vândute</div>
                <h2 className="section-title">Ce zboară de pe rafturi.</h2>
              </div>
              <Link href="/marketplace" className="section-link">Vezi toate ›</Link>
            </div>
            <div className="product-grid" ref={productGridRef}>
              {featured.slice(0, 8).map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          </section>

          <ReviewsBanner />

          {/* Reassurance row */}
          <section className="section">
            <div className="icon-feature-row" ref={reassuranceRef}>
              <div className="icon-feature">
                <div className="icon-feature-svg"><Icons.truck /></div>
                <div className="icon-feature-title">Livrare gratuită în 2 zile</div>
                <div className="icon-feature-body">Pentru orice comandă peste $99.</div>
              </div>
              <div className="icon-feature">
                <div className="icon-feature-svg"><Icons.refresh /></div>
                <div className="icon-feature-title">Test de teren 30 de zile</div>
                <div className="icon-feature-body">Returnează orice body GRID, fără întrebări.</div>
              </div>
              <div className="icon-feature">
                <div className="icon-feature-svg"><Icons.shield /></div>
                <div className="icon-feature-title">Garanție 2 ani</div>
                <div className="icon-feature-body">Acoperă defectele de fabricație.</div>
              </div>
              <div className="icon-feature">
                <div className="icon-feature-svg"><Icons.pkg /></div>
                <div className="icon-feature-title">Retailer autorizat</div>
                <div className="icon-feature-body">Fiecare produs, fiecare brand.</div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
