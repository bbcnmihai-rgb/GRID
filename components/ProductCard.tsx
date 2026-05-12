'use client';

import { useState } from 'react';
import { Icons } from './Icons';
import type { Product } from '@/lib/data';

export default function ProductCard({ p, featured = false }: { p: Product; featured?: boolean }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const stockMap = {
    in: { cls: '', label: 'În stoc · livrare azi' },
    low: { cls: 'low', label: 'Stoc limitat · 3 rămase' },
    out: { cls: 'out', label: 'Stoc epuizat' },
  };
  const stock = stockMap[p.stock];

  return (
    <div className={`product-card ${featured ? 'product-card-featured' : ''}`}>
      <div className="product-card-imgwrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt={p.name} loading="lazy" />
        <div className="product-badge">
          {p.badge && <span className={`badge ${p.badge.type}`}>{p.badge.label}</span>}
          {p.badge2 && <span className={`badge ${p.badge2.type}`}>{p.badge2.label}</span>}
        </div>
        <button className="product-fav" aria-label="Favourite">
          <Icons.heart />
        </button>
      </div>
      <div className={`product-card-stock ${stock.cls}`}>
        <span className="dot" />
        <span>{stock.label}</span>
      </div>
      <div className="product-card-name">{p.name}</div>
      <div className="product-card-price-row">
        <div className="product-card-prices">
          {p.oldPrice && <span className="product-card-old-price">${p.oldPrice.toLocaleString()}</span>}
          <span className={`product-card-price ${p.oldPrice ? 'discount' : ''}`}>${p.price.toLocaleString()}</span>
        </div>
        <button
          className={`product-card-cart ${added ? 'added' : ''}`}
          onClick={handleAdd}
          aria-label="Add to cart"
          disabled={p.stock === 'out'}
        >
          {added ? <Icons.check size={18} /> : <Icons.cart size={18} />}
        </button>
      </div>
    </div>
  );
}
