'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReviewsBanner from '@/components/ReviewsBanner';

gsap.registerPlugin(ScrollTrigger);

const TEAM = [
  { name: 'Marin Adrian', role: 'Relații Clienți', img: 'https://media.licdn.com/dms/image/v2/D4D03AQG4nDchwJvIhQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1719035066748?e=1779926400&v=beta&t=mZI3JJsDHvRWT9wACvSsLw9s9Fb0bPZTBZNagdKIp5E' },
  { name: 'Bumbăcea Flavis', role: 'Marketing', img: 'https://media.licdn.com/dms/image/v2/D4E03AQGAqZOYAoX3ew/profile-displayphoto-shrink_400_400/B4EZRN7lp8HgAk-/0/1736474256328?e=1779926400&v=beta&t=OijwdSvMrKpm0Ndyf7q8CFKVs11FpFFFtu9ksQBD_R4' },
  { name: 'Ciocănel Cristian', role: 'Logistică', img: 'https://media.licdn.com/dms/image/v2/D4E03AQH6QIfzHWe0Uw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1730197910289?e=1779926400&v=beta&t=UBt5jYeN3RnaZCgrxN3CGbWwds74hOPjLby75242W9k' },
  { name: 'Băbiceanu Mihai', role: 'Administrator', img: 'https://media.licdn.com/dms/image/v2/D4E03AQHZlCxJ3o-lkw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1730195102996?e=1779926400&v=beta&t=kOBh41KI_BgQXupqYd6cAPnzRrrLxdu0PDVBEg2Wh9M' },
];

const STATS = [
  { num: '7', label: 'Ani de activitate' },
  { num: '142k', label: 'Camere și drone livrate' },
  { num: '$38M', label: 'Plătit pentru trade-in-uri' },
  { num: '4.8★', label: 'Din 12.483 recenzii verificate' },
];

const VALUES = [
  { n: '01', title: 'Autorizat, fiecare brand.', desc: 'Fiecare cameră, dronă și obiectiv pe care îl vindem este achiziționat direct de la producător. Fără piață gri. Garanție completă. Punct.' },
  { n: '02', title: 'Valoare corectă la trade-in.', desc: 'Ofertele noastre sunt calibrate față de douăsprezece luni de vânzări comparabile. Dacă un marketplace plătește mai mult, egalăm.' },
  { n: '03', title: 'Fotografia pe primul loc.', desc: 'Personalul nostru fotografiază. Fiecare pagină de produs este scrisă de cineva care a folosit echipamentul într-o sesiune foto reală.' },
  { n: '04', title: 'Repară, nu înlocui.', desc: 'Atelierul nostru intern deservește fiecare brand pe care îl vindem. Preferăm să îți menții echipamentul zece ani decât să cumperi trei înlocuiri.' },
  { n: '05', title: 'Test de teren 30 de zile.', desc: 'Du orice body GRID la o sesiune foto reală. Dacă nu merită prețul, trimite-l înapoi. Fără taxă de restocking.' },
  { n: '06', title: 'Ambalaj discret.', desc: 'Pulpă mulată reciclată. Fără huse lucioase, fără folie de plastic, fără spumă cu logo. Echipamentul contează.' },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      if (heroRef.current) {
        gsap.fromTo(heroRef.current.children,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15, delay: 0.1 }
        );
      }

      // Stats counter animation on scroll
      if (statsRef.current) {
        gsap.fromTo(statsRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.12,
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%', once: true }
          }
        );
      }

      // Story section
      if (storyRef.current) {
        gsap.fromTo(storyRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', stagger: 0.15,
            scrollTrigger: { trigger: storyRef.current, start: 'top 80%', once: true }
          }
        );
      }

      // Values grid
      if (valuesRef.current) {
        gsap.fromTo(valuesRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.09,
            scrollTrigger: { trigger: valuesRef.current, start: 'top 82%', once: true }
          }
        );
      }

      // Team
      if (teamRef.current) {
        gsap.fromTo(teamRef.current.children,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out', stagger: 0.1,
            scrollTrigger: { trigger: teamRef.current, start: 'top 82%', once: true }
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
        <div className="container">
          <section className="about-hero" ref={heroRef}>
            <div className="section-eyebrow" style={{ justifyContent: 'center', marginBottom: 16 }}>
              <span className="section-eyebrow-dot" />Despre GRID
            </div>
            <h1>Retailerul pe care fotografii și l-au dorit.</h1>
            <p>Construim camere și drone, le vindem alături de cele mai bune branduri din industrie și îți cumpărăm echipamentul vechi la un preț corect. Fondați în 2019 de doi fotografi care s-au săturat de negocierile pe marketplace.</p>
          </section>

          <section className="about-stats" ref={statsRef}>
            {STATS.map(s => (
              <div key={s.num} className="about-stat">
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </section>

          <section className="about-story" ref={storyRef}>
            <div>
              <div className="section-eyebrow"><span className="section-eyebrow-dot" />Povestea noastră</div>
              <h2 className="section-title" style={{ marginTop: 12, marginBottom: 24 }}>Construit de fotografi, pentru fotografi.</h2>
              <p style={{ marginBottom: 16, color: 'var(--color-charcoal)', fontSize: 16, lineHeight: 1.6 }}>
                GRID a început într-un subsol din Lisabona cu un fotograf de nunți, un pilot de drone și o frustrare comună: echipamentul pe care îl iubeau era vândut de retaileri care nu îl înțelegeau, iar echipamentul de care nu mai aveau nevoie era aproape imposibil de vândut la un preț corect.
              </p>
              <p style={{ marginBottom: 16, color: 'var(--color-charcoal)', fontSize: 16, lineHeight: 1.6 }}>
                Șapte ani mai târziu, livrăm camere și drone pe fiecare continent în afară de Antarctica. Proiectăm propria gamă flagship Falcon, dar fiecare brand stă pe același raft. Și tot mai cumpărăm echipamentul tău vechi — de obicei pentru mai mult decât marketplace-urile.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <Link href="/marketplace" className="btn-primary">Cumpără GRID</Link>
                <Link href="/sell" className="btn-secondary">Vinde-ți echipamentul</Link>
              </div>
            </div>
            <div className="about-story-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&q=85&auto=format&fit=crop)' }} />
          </section>

          <section className="about-values">
            <div className="section-eyebrow"><span className="section-eyebrow-dot" />Ce reprezentăm</div>
            <h2 className="section-title" style={{ marginTop: 12 }}>Patru reguli pe care nu le încălcăm.</h2>
            <div className="about-values-grid" ref={valuesRef}>
              {VALUES.map(v => (
                <div key={v.n} className="about-value">
                  <div className="about-value-num">{v.n}</div>
                  <h3 className="about-value-title">{v.title}</h3>
                  <p className="about-value-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="about-team">
            <div className="section-eyebrow"><span className="section-eyebrow-dot" />Echipa</div>
            <h2 className="section-title" style={{ marginTop: 12 }}>Oamenii pe care îi vei întâlni la un apel de suport.</h2>
            <div className="about-team-grid" ref={teamRef}>
              {TEAM.map(t => (
                <div key={t.name} className="team-card">
                  <div className="team-card-img" style={{ backgroundImage: `url(${t.img})` }} />
                  <div className="team-card-name">{t.name}</div>
                  <div className="team-card-role">{t.role}</div>
                </div>
              ))}
            </div>
          </section>

          <ReviewsBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
