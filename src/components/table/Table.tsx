import React from 'react';
import { Cell } from '../cell/Cell';
import { ElementData } from '@/types/periodic';

interface TableComponentProps {
  elements: ElementData[];
  selectedElement: ElementData | null;
  onSelectElement: (element: ElementData) => void;
}

export const TableComponent: React.FC<TableComponentProps> = ({ elements, selectedElement, onSelectElement }) => {
  return (
    <section className="periodic-grid">
      {elements.map((element) => (
        <Cell
          key={element.number}
          element={element}
          isSelected={selectedElement?.number === element.number}
          onSelect={onSelectElement}
        />
      ))}
    </section>
  );
};