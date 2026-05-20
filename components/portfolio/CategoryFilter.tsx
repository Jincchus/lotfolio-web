'use client';
import { useState } from 'react';

interface Category {
  id: string;
  label: string;
}

const DEFAULT_CATS: Category[] = [
  { id: 'all',    label: '전체' },
  { id: 'growth', label: '🌱 성장주' },
  { id: 'div',    label: '💰 배당주' },
  { id: 'us',     label: '🇺🇸 미국주' },
  { id: 'semi',   label: '💾 반도체' },
  { id: 'plat',   label: '📡 플랫폼' },
];

export default function CategoryFilter() {
  const [active, setActive] = useState('all');
  return (
    <div className="lf-hscroll pt-2.5">
      {DEFAULT_CATS.map((c) => (
        <button
          key={c.id}
          className={`lf-chip ${active === c.id ? 'active' : ''}`}
          onClick={() => setActive(c.id)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
