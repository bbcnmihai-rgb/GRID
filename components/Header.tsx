'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icons, GridLogo } from './Icons';
import { gsap } from 'gsap';

const NAV = [
  { href: '/', label: 'Acasă' },
  { href: '/marketplace', label: 'Magazin' },
  { href: '/sell', label: 'Vinde' },
  { href: '/evaluate', label: 'Evaluează' },
  { href: '/about', label: 'Despre' },
];

export default function Header({ cartCount = 0 }: { cartCount?: number }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!headerRef.current) return;
    gsap.fromTo(headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.1 }
    );
  }, []);

  return (
    <header className="grid-header" ref={headerRef} style={{ opacity: 0 }}>
      <div className="grid-header-inner">
        <Link href="/" className="grid-logo" aria-label="GRID home">
          <GridLogo />
        </Link>
        <nav className="main-nav">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`nav-item ${pathname === href ? 'active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="grid-header-right">
          <div className="search-pill">
            <Icons.search size={14} />
            <input placeholder="Caută camere, drone, piese..." />
          </div>
          <button className="icon-btn" aria-label="Cont"><Icons.user /></button>
          <button className="icon-btn" aria-label="Coș">
            <Icons.cart />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
