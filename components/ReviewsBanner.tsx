'use client';

import { useEffect, useRef } from 'react';
import { Icons } from './Icons';
import { REVIEWS, type Review } from '@/lib/data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function StarRow({ n = 5, size = 14 }: { n?: number; size?: number }) {
  return (
    <div className="reviews-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: i < n ? 'var(--color-warning)' : 'var(--color-hairline)' }}>
          <Icons.star size={size} />
        </span>
      ))}
    </div>
  );
}

const distribution = [
  { stars: 5, pct: 88, count: 10985 },
  { stars: 4, pct: 8, count: 998 },
  { stars: 3, pct: 2, count: 250 },
  { stars: 2, pct: 1, count: 125 },
  { stars: 1, pct: 1, count: 125 },
];

export default function ReviewsBanner({ reviews = REVIEWS.slice(0, 3) }: { reviews?: Review[] }) {
  const bannerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!bannerRef.current) return;

      gsap.fromTo(bannerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: bannerRef.current, start: 'top 85%', once: true }
        }
      );

      if (cardsRef.current) {
        gsap.fromTo(cardsRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.12,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 85%', once: true }
          }
        );
      }

      if (barsRef.current) {
        const fills = barsRef.current.querySelectorAll('.reviews-bar-fill');
        fills.forEach((fill) => {
          const target = (fill as HTMLElement).style.width;
          gsap.fromTo(fill, { width: '0%' }, {
            width: target, duration: 1.2, ease: 'power2.out',
            scrollTrigger: { trigger: barsRef.current, start: 'top 85%', once: true }
          });
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="reviews-banner" ref={bannerRef}>
      <div className="reviews-banner-head">
        <div className="reviews-score">
          <div className="reviews-score-num">4.8</div>
          <div className="reviews-score-meta">
            <StarRow n={5} size={16} />
            <div className="reviews-meta">Bazat pe 12.483 recenzii verificate</div>
            <div className="reviews-meta" style={{ color: 'var(--color-success)', fontWeight: 700, marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icons.check size={12} /> Trustpilot Excellent · Reviews.io 4.9
            </div>
          </div>
        </div>
        <div className="reviews-tally" ref={barsRef}>
          {distribution.map(d => (
            <div key={d.stars} className="reviews-bar-row">
              <span className="reviews-bar-label">{d.stars} ★</span>
              <div className="reviews-bar-track">
                <div className="reviews-bar-fill" style={{ width: `${d.pct}%` }} />
              </div>
              <span className="reviews-bar-count">{d.count.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <button className="btn-secondary">Scrie o recenzie</button>
      </div>
      <div className="reviews-grid" ref={cardsRef}>
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <StarRow n={r.stars} />
            <p className="review-quote">"{r.quote}"</p>
            <div className="review-foot">
              <div className="review-author">
                <div className="review-avatar">{r.initials}</div>
                <div>
                  <span className="review-author-name">{r.author}</span>
                  <span className="review-author-product">{r.product}</span>
                </div>
              </div>
              <span className="review-verified"><Icons.check size={11} /> Verificat</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
