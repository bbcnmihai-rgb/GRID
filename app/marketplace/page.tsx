'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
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

type Filters = {
  brands: Set<string>;
  cats: Set<string>;
  stock: Set<string>;
  priceMin: number;
  priceMax: number;
  sort: string;
};

function FilterGroup({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`filter-group ${open ? '' : 'collapsed'}`}>
      <div className="filter-group-head" onClick={() => setOpen(o => !o)}>
        <span className="filter-group-title">{title}</span>
        <span className="filter-group-chevron"><Icons.chevron size={14} /></span>
      </div>
      <div className="filter-group-body">{children}</div>
    </div>
  );
}

function FilterCheck({ label, count, checked, onChange }: { label: string; count: number | string; checked?: boolean; onChange?: () => void }) {
  return (
    <label className="filter-check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="filter-check-box" />
      <span className="filter-check-label">{label}</span>
      <span className="filter-check-count">{count}</span>
    </label>
  );
}

export default function MarketplacePage() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState<Filters>({
    brands: new Set(),
    cats: new Set(),
    stock: new Set(),
    priceMin: 0,
    priceMax: 8000,
    sort: 'popular',
  });
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const perPage = 9;

  const toggle = (key: 'brands' | 'cats' | 'stock', value: string) => {
    const next = new Set(filters[key]);
    if (next.has(value)) next.delete(value); else next.add(value);
    setFilters(f => ({ ...f, [key]: next }));
    setPage(1);
  };

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (filters.brands.size && !filters.brands.has(p.brand)) return false;
      if (filters.cats.size && !filters.cats.has(p.cat)) return false;
      if (filters.stock.size && !filters.stock.has(p.stock)) return false;
      if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
      return true;
    }).sort((a, b) => {
      if (filters.sort === 'price-asc') return a.price - b.price;
      if (filters.sort === 'price-desc') return b.price - a.price;
      if (filters.sort === 'newest') return (b.badge?.type === 'new' ? 1 : 0) - (a.badge?.type === 'new' ? 1 : 0);
      return (b.badge?.type === 'hot' ? 1 : 0) - (a.badge?.type === 'hot' ? 1 : 0);
    });
  }, [filters]);

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    PRODUCTS.forEach(p => { map[p.brand] = (map[p.brand] || 0) + 1; });
    return map;
  }, []);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = {};
    PRODUCTS.forEach(p => { map[p.cat] = (map[p.cat] || 0) + 1; });
    return map;
  }, []);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const chips: { key: string; label: string; remove: () => void }[] = [];
  filters.brands.forEach(b => chips.push({ key: `brand-${b}`, label: b, remove: () => toggle('brands', b) }));
  filters.cats.forEach(c => chips.push({ key: `cat-${c}`, label: c, remove: () => toggle('cats', c) }));
  filters.stock.forEach(s => chips.push({ key: `stock-${s}`, label: s === 'in' ? 'În stoc' : s === 'low' ? 'Stoc limitat' : 'Stoc epuizat', remove: () => toggle('stock', s) }));

  const clearAll = () => setFilters({ brands: new Set(), cats: new Set(), stock: new Set(), priceMin: 0, priceMax: 8000, sort: filters.sort });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headRef.current) {
        gsap.fromTo(headRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.1 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(gridRef.current!.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', stagger: 0.06 }
      );
    });
    return () => ctx.revert();
  }, [pageItems]);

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
            <span style={{ color: 'var(--color-ink)' }}>Magazin</span>
          </div>

          <div className="market-head" ref={headRef} style={{ opacity: 0 }}>
            <div>
              <h1>Magazin</h1>
              <div className="market-head-sub">{filtered.length} produse în stoc · expediere din depozitul nostru în 24h</div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icons.heart size={16} /> Lista de dorințe
              </button>
              <Link href="/sell" className="btn-secondary">Vinde-ți echipamentul</Link>
            </div>
          </div>

          <div className="marketplace-layout">
            <aside className="filter-sidebar">
              <div className="filter-head">
                <div className="filter-head-title"><Icons.filter size={16} /> Filtre</div>
                <span className="filter-clear" onClick={clearAll}>Șterge tot</span>
              </div>

              <FilterGroup title="Preț">
                <div className="price-range-inputs">
                  <input className="price-input" type="number" value={filters.priceMin} onChange={e => setFilters(f => ({ ...f, priceMin: +e.target.value || 0 }))} placeholder="$ Min" />
                  <span style={{ color: 'var(--color-steel)' }}>—</span>
                  <input className="price-input" type="number" value={filters.priceMax} onChange={e => setFilters(f => ({ ...f, priceMax: +e.target.value || 8000 }))} placeholder="$ Max" />
                </div>
              </FilterGroup>

              <FilterGroup title="Categorie">
                {Object.keys(catCounts).map(c => (
                  <FilterCheck key={c} label={c} count={catCounts[c]} checked={filters.cats.has(c)} onChange={() => toggle('cats', c)} />
                ))}
              </FilterGroup>

              <FilterGroup title="Brand">
                {Object.keys(brandCounts).sort().map(b => (
                  <FilterCheck key={b} label={b} count={brandCounts[b]} checked={filters.brands.has(b)} onChange={() => toggle('brands', b)} />
                ))}
              </FilterGroup>

              <FilterGroup title="Disponibilitate">
                <FilterCheck label="În stoc · livrare azi" count={PRODUCTS.filter(p => p.stock === 'in').length} checked={filters.stock.has('in')} onChange={() => toggle('stock', 'in')} />
                <FilterCheck label="Stoc limitat" count={PRODUCTS.filter(p => p.stock === 'low').length} checked={filters.stock.has('low')} onChange={() => toggle('stock', 'low')} />
                <FilterCheck label="Precomandă / epuizat" count={PRODUCTS.filter(p => p.stock === 'out').length} checked={filters.stock.has('out')} onChange={() => toggle('stock', 'out')} />
              </FilterGroup>

              <FilterGroup title="Format senzor" defaultOpen={false}>
                <FilterCheck label="Full-frame" count="12" />
                <FilterCheck label="APS-C" count="8" />
                <FilterCheck label="Micro 4/3" count="3" />
              </FilterGroup>

              <FilterGroup title="Stare" defaultOpen={false}>
                <FilterCheck label="Nou" count="22" />
                <FilterCheck label="Cutie deschisă" count="4" />
                <FilterCheck label="Second-hand certificat" count="6" />
              </FilterGroup>
            </aside>

            <div>
              <div className="market-toolbar">
                <div className="market-toolbar-left">
                  <span><strong>{filtered.length}</strong> produse</span>
                  {chips.length > 0 && <span style={{ color: 'var(--color-steel)' }}>· {chips.length} filtre aplicate</span>}
                </div>
                <div className="market-toolbar-right">
                  <span style={{ fontSize: 13, color: 'var(--color-steel)' }}>Sortare:</span>
                  <select className="toolbar-pill" value={filters.sort} onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}>
                    <option value="popular">Cele mai populare</option>
                    <option value="newest">Cele mai noi</option>
                    <option value="price-asc">Preț · crescător</option>
                    <option value="price-desc">Preț · descrescător</option>
                  </select>
                  <div className="view-toggle">
                    <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Vizualizare grilă"><Icons.grid /></button>
                    <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="Vizualizare listă"><Icons.list /></button>
                  </div>
                </div>
              </div>

              {chips.length > 0 && (
                <div className="active-filters">
                  {chips.map(c => (
                    <span key={c.key} className="active-filter-chip">
                      {c.label}
                      <button onClick={c.remove}><Icons.x size={10} /></button>
                    </span>
                  ))}
                  <span className="active-filter-chip" style={{ background: 'transparent', cursor: 'pointer', color: 'var(--color-primary)' }} onClick={clearAll}>Șterge tot</span>
                </div>
              )}

              <div className="marketplace-grid" ref={gridRef}>
                {pageItems.map((p, idx) => (
                  <ProductCard key={p.id} p={p} featured={idx === 2 && page === 1 && filters.brands.size === 0} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="pagination">
                  <button className={`pag-btn arrow ${page === 1 ? 'disabled' : ''}`} onClick={() => setPage(p => Math.max(1, p - 1))}>
                    <Icons.chevronLeft />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button key={i} className={`pag-btn ${page === i + 1 ? 'active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
                  ))}
                  <button className={`pag-btn arrow ${page === totalPages ? 'disabled' : ''}`} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>
                    <Icons.chevronRight />
                  </button>
                </div>
              )}
            </div>
          </div>

          <ReviewsBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
