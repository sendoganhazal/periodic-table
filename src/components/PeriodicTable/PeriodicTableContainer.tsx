'use client';
import { useEffect, useState } from 'react';
import { TableComponent } from '@/components/table/Table';
import { AtomInfoView } from '@/components/AtomInfoView/AtomInfoView';
// import { Information } from '@/components/Information';
import { ElementData } from '@/types/periodic';
import { fetchPeriodicElements } from '@/lib/api-fetcher';

const PeriodicTableContainer = () => {
    const [elements, setElements] = useState<ElementData[]>([]);
    const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    useEffect(() => {
        fetchPeriodicElements()
            .then((data) => {
                setElements(data);
                // const hydrogen = data.find((el: ElementData) => el.number === 1);
                // if (hydrogen) setSelectedElement(hydrogen);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to load periodic table data. The server might be waking up, please try again.");
                setLoading(false);
            });
    }, []);

    const handleSelectElement = (element: ElementData) => {
        setSelectedElement(element);
        setIsInfoOpen(true);
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-urbanist)', color: '#718096' }}>
                Loading Periodic Table...
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-urbanist)', color: '#e53e3e', gap: '12px' }}>
                <p style={{ fontWeight: '600' }}>{error}</p>
                <button onClick={() => window.location.reload()} style={{ padding: '8px 16px', backgroundColor: '#3182ce', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontFamily: 'var(--font-urbanist)', fontWeight: '600' }}>
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="main-content">
                <section className="table-area">
                    <div className="table-wrapper">
                        <TableComponent
                            elements={elements}
                            selectedElement={selectedElement}
                            onSelectElement={handleSelectElement}
                        />
                    </div>
                </section>
                {isInfoOpen ? (
                    <AtomInfoView 
                        element={selectedElement} 
                        onClose={() => setIsInfoOpen(false)} 
                    />
                ) : null}

            </div>
        </div>
    );
}

export default PeriodicTableContainer