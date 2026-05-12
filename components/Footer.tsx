'use client';

import Link from 'next/link';
import { Icons, GridLogo } from './Icons';

export default function Footer() {
  return (
    <footer className="grid-footer">
      <div className="grid-footer-inner">
        <div className="footer-cols">
          <div className="footer-col">
            <GridLogo width={74} height={22} />
            <p className="footer-tagline">Camere, drone și piesele care le mențin în zbor. Retailer autorizat. Echipamente testate pe teren.</p>
            <div className="footer-newsletter-row">
              <input className="footer-input" placeholder="tu@exemplu.ro" />
              <button className="btn-primary footer-sub">Abonează-te</button>
            </div>
          </div>
          <div className="footer-col">
            <div className="footer-h">Magazin</div>
            <Link href="/marketplace" className="footer-link">Camere</Link>
            <Link href="/marketplace" className="footer-link">Drone</Link>
            <Link href="/marketplace" className="footer-link">Obiective</Link>
            <Link href="/marketplace" className="footer-link">Piese</Link>
            <a className="footer-link">Plan Studio</a>
          </div>
          <div className="footer-col">
            <div className="footer-h">Vinde</div>
            <Link href="/sell" className="footer-link">Vinde-ți echipamentul</Link>
            <Link href="/evaluate" className="footer-link">Evaluează produsul</Link>
            <a className="footer-link">Program trade-in</a>
            <a className="footer-link">Prețuri en-gros</a>
          </div>
          <div className="footer-col">
            <div className="footer-h">Suport</div>
            <a className="footer-link">Centru de ajutor</a>
            <a className="footer-link">Reparații</a>
            <a className="footer-link">Status comandă</a>
            <a className="footer-link">Garanție</a>
            <a className="footer-link">Contact</a>
          </div>
          <div className="footer-col">
            <div className="footer-h">Companie</div>
            <Link href="/about" className="footer-link">Despre</Link>
            <a className="footer-link">Presă</a>
            <a className="footer-link">Cariere</a>
            <a className="footer-link">Sustenabilitate</a>
            <a className="footer-link">Afiliați</a>
          </div>
        </div>
        <div className="footer-base">
          <div className="footer-base-left">
            <span style={{ fontSize: 12, color: 'var(--color-steel)' }}>© 2026 GRID Optics, Inc.</span>
            <span style={{ fontSize: 12, color: 'var(--color-steel)' }}>Română · RON</span>
            <span style={{ fontSize: 12, color: 'var(--color-steel)' }}>Livrare în: România</span>
          </div>
          <div className="footer-social">
            <a aria-label="Instagram"><Icons.ig /></a>
            <a aria-label="YouTube"><Icons.yt /></a>
            <a aria-label="X"><Icons.xSocial /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
