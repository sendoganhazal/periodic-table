// components/AtomInfoView.tsx
import React from 'react';
import { ElementData } from '@/types/periodic';
import Image from 'next/image';
import Link from 'next/link';

interface AtomInfoViewProps {
  element: ElementData | null;
  onClose: () => void; // -> Parent bileşenden gelecek kapatma tetikleyicisi
}

const getCategoryClass = (category: string, number: number): string => {
  if (!category) return 'cell-unknown';
  const cat = category.toLowerCase().trim();

  if (number >= 109 && number <= 118) return 'cell-unknown';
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

export const AtomInfoView: React.FC<AtomInfoViewProps> = ({ element, onClose }) => {
  const categoryStyleClass = getCategoryClass(element?.category || '', element?.number || 0);
  
  if (!element) {
    return <aside className="info-sidebar-empty"/>;
  }
  
  return (
    <aside className="info-sidebar">
      
      {/* Kapatma Butonu (Minimalist ve Şık) */}
      <button 
        onClick={onClose}
        className="info-close-btn"
        aria-label="Close panel"

        onMouseEnter={(e) => (e.currentTarget.style.color = '#4a5568')}
        onMouseLeave={(e) => (e.currentTarget.style.color = '#a0aec0')}
      >
        ✕
      </button>

      <div className="info-header" > 
        <h2 className="info-title">
          {element?.name} ({element?.symbol})<sup>{element?.number}</sup>
        </h2>
        <span className={`info-badge ${categoryStyleClass}`}>{element?.category}</span>
      </div>
      
      <div className="info-body">
        {/* Bohr Model Area */}
        {
          element?.bohrModelImage || element?.spectralImg ? (
            <div className="bohr-view-box">
              <div className="bohr-image">
                <Image
                  src={element?.bohrModelImage || element?.spectralImg}
                  alt={`${element?.name} Bohr Model`}
                  width={200}
                  height={200}
                  className="bohr-model-image"
                />
              </div>
              <div className="bohr-caption">Bohr model view</div>
            </div>
          ) : null
        }

        {/* Technical Properties List */}
        <div className="detail-list">
          {element?.summary && <p className="detail-desc">{element?.summary}</p>}

          <div className="detail-row">
            <div className="detail-label">Symbol:</div>
            <div className="detail-value">{element?.symbol}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">Atomic Mass:</div>
            <div className="detail-value">{element?.mass} u</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">Density:</div>
            <div className="detail-value">{element?.density ? `${element?.density} g/cm³` : 'Unknown'}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">Melting Point:</div>
            <div className="detail-value">{element?.melt ? `${element?.melt} °C` : '-'}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">Boiling Point:</div>
            <div className="detail-value">{element?.boil ? `${element?.boil} °C` : '-'}</div>
          </div>
          <div className="detail-row">
            <div className="detail-label">Discovered By:</div>
            <div className="detail-value">{element?.discovered_by || 'Ancient Times'}</div>
          </div>
          <div className="detail-row">
            <Link href={element?.source || "#"} target="_blank" className="wikipedia-link">
              More on Wikipedia
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
};