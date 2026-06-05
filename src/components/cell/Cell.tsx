// components/Cell.tsx
import React from 'react';
import { ElementData } from '@/types/periodic';

interface CellProps {
  element: ElementData;
  isSelected: boolean;
  onSelect: (element: ElementData) => void;
}

const getCategoryClass = (category: string, number: number): string => {
  if (!category) return 'cell-unknown';
  const cat = category.toLowerCase().trim();

  // Google Arts & Culture kriteri: 109 ve 118 dahil aradaki tüm elementler "Unknown" (Gri) olmalı
  if (number >= 109 && number <= 118) return 'cell-unknown';

  // Eğer API'da başka bir yerde "unknown" kelimesi geçiyorsa garantiye alalım
  if (cat.includes('unknown')) return 'cell-unknown';

  if (cat.includes('noble gas')) return 'cell-noble';
  if (cat.includes('alkali metal')) return 'cell-alkali';
  if (cat.includes('alkaline earth')) return 'cell-alkaline';
  if (cat.includes('lanthanide')) return 'cell-lanthanide';
  if (cat.includes('actinide')) return 'cell-actinide';
  if (cat.includes('transition metal') && !cat.includes('post-')) return 'cell-transition';
  if (cat.includes('post-transition')) return 'cell-post-transition';
  if (cat == 'metalloid') return 'cell-metalloid';
  if (cat.includes('nonmetal')) return 'cell-nonmetal';

  return 'cell-default';
};

export const Cell: React.FC<CellProps> = ({ element, isSelected, onSelect }) => {
  const categoryStyleClass = getCategoryClass(element.category, element.number);

  const gridPlacement = {
    gridColumnStart: element.xpos,
    gridRowStart: element.ypos,
  };

  return (
    <div
      style={gridPlacement}
      onClick={() => onSelect(element)}
      className={`cell-card ${categoryStyleClass} ${isSelected ? 'selected' : ''}`}
    >
      <span className="cell-number">{element.number}</span>
      <span className="cell-symbol">{element.symbol}</span>
      <span className="cell-name">{element.name}</span>
    </div>
  );
};