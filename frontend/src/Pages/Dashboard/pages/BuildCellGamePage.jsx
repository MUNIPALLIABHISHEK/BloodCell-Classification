import React, { useState, useEffect } from 'react';

const NUCLEI = [
    { id: 'multi', name: 'Multi-lobed (2-5)', icon: '🧩' },
    { id: 'bi', name: 'Bi-lobed (Spectacles)', icon: '👓' },
    { id: 'kidney', name: 'Kidney / Horseshoe', icon: '🧲' },
    { id: 'round', name: 'Large Round', icon: '⏺️' },
    { id: 'none', name: 'Anucleate (None)', icon: '⭕' }
];

const GRANULES = [
    { id: 'pale', name: 'Pale / Neutral', color: '#cbd5e1' },
    { id: 'red', name: 'Bright Red / Orange', color: '#ef4444' },
    { id: 'dark', name: 'Dark Purple / Blue', color: '#1e3a8a' },
    { id: 'none', name: 'Agranulocytic (None)', color: 'transparent' }
];

const CYTOPLASMS = [
    { id: 'pink', name: 'Pinkish', color: 'rgba(244, 114, 182, 0.4)' },
    { id: 'blue', name: 'Pale Blue / Gray', color: 'rgba(96, 165, 250, 0.4)' },
    { id: 'red', name: 'Deep Red', color: 'rgba(220, 38, 38, 0.8)' }
];

const RECIPES = [
    { cell: 'Neutrophil', nuc: 'multi', gran: 'pale', cyt: 'pink' },
    { cell: 'Eosinophil', nuc: 'bi', gran: 'red', cyt: 'pink' },
    { cell: 'Basophil', nuc: 'bi', gran: 'dark', cyt: 'blue' }, // Standardized for game
    { cell: 'Monocyte', nuc: 'kidney', gran: 'none', cyt: 'blue' },
    { cell: 'Lymphocyte', nuc: 'round', gran: 'none', cyt: 'blue' },
    { cell: 'Red Blood Cell', nuc: 'none', gran: 'none', cyt: 'red' }
];

const BuildCellGamePage = () => {
    const [selectedNuc, setSelectedNuc] = useState(null);
    const [selectedGran, setSelectedGran] = useState(null);
    const [selectedCyt, setSelectedCyt] = useState(null);
    
    const [discovered, setDiscovered] = useState([]);
    const [message, setMessage] = useState("Select components to build a cell!");
    const [isSuccess, setIsSuccess] = useState(false);

    // Load progress
    useEffect(() => {
        const saved = localStorage.getItem('hemovision_build_progress');
        if (saved) setDiscovered(JSON.parse(saved));
    }, []);

    const resetBuilder = () => {
        setSelectedNuc(null);
        setSelectedGran(null);
        setSelectedCyt(null);
        setMessage("Select components to build a cell!");
        setIsSuccess(false);
    };

    const handleAssemble = () => {
        if (!selectedNuc || !selectedGran || !selectedCyt) {
            setMessage("⚠️ Complete all 3 components first!");
            setIsSuccess(false);
            return;
        }

        // Check against recipes
        const match = RECIPES.find(r => 
            r.nuc === selectedNuc && 
            r.gran === selectedGran && 
            r.cyt === selectedCyt
        );

        if (match) {
            setMessage(`🎉 Success! You built a ${match.cell}!`);
            setIsSuccess(true);
            
            if (!discovered.includes(match.cell)) {
                const newDisc = [...discovered, match.cell];
                setDiscovered(newDisc);
                localStorage.setItem('hemovision_build_progress', JSON.stringify(newDisc));
            }
        } else {
            setMessage("❌ Genetic Anomaly: No known healthy cell matches this configuration.");
            setIsSuccess(false);
        }
    };

    return (
        <div className="page-content game-page">
            <div className="game-layout anim-fade-in-up">
                
                <div className="game-header">
                    <h2>🧩 Build-A-Cell Sandbox</h2>
                    <div className="game-stats">
                        <div className="stat-box">Discovered: <strong>{discovered.length} / {RECIPES.length}</strong></div>
                    </div>
                </div>

                <div className="builder-container">
                    
                    {/* The Canvas Area */}
                    <div className="card glass-card builder-workbench">
                        <h3>Assembly Petrie Dish</h3>
                        
                        <div className={`cell-preview-area ${isSuccess ? 'success-anim' : ''}`}>
                            <div className="cell-membrane-preview" style={{ background: selectedCyt ? CYTOPLASMS.find(c=>c.id===selectedCyt).color : 'rgba(255,255,255,0.05)' }}>
                                
                                {selectedGran && selectedGran !== 'none' && (
                                    <div className="preview-granules" style={{ backgroundColor: GRANULES.find(g=>g.id===selectedGran).color }}></div>
                                )}

                                {selectedNuc && (
                                    <div className="preview-nucleus">
                                        {NUCLEI.find(n=>n.id===selectedNuc).icon}
                                    </div>
                                )}

                            </div>
                        </div>

                        <div className={`builder-message ${isSuccess ? 'success' : ''}`}>
                            {message}
                        </div>

                        <div className="builder-actions">
                            <button className="btn btn-secondary" onClick={resetBuilder}>Start Over</button>
                            <button className="btn btn-primary" onClick={handleAssemble}>🔬 Assemble & Analyze</button>
                        </div>
                    </div>

                    {/* The Parts Panel */}
                    <div className="card glass-card builder-parts">
                        <h3>Cellular Components</h3>
                        
                        <div className="component-section">
                            <h4>1. Cytoplasm / Membrane Base</h4>
                            <div className="parts-grid">
                                {CYTOPLASMS.map(c => (
                                    <button 
                                        key={c.id} 
                                        className={`part-btn ${selectedCyt === c.id ? 'selected' : ''}`}
                                        onClick={() => setSelectedCyt(c.id)}
                                    >
                                        <span className="color-swatch" style={{background: c.color}}></span>
                                        {c.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="component-section">
                            <h4>2. Nucleus Shape</h4>
                            <div className="parts-grid">
                                {NUCLEI.map(n => (
                                    <button 
                                        key={n.id} 
                                        className={`part-btn ${selectedNuc === n.id ? 'selected' : ''}`}
                                        onClick={() => setSelectedNuc(n.id)}
                                    >
                                        <span className="part-emoji">{n.icon}</span>
                                        {n.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="component-section">
                            <h4>3. Granules</h4>
                            <div className="parts-grid">
                                {GRANULES.map(g => (
                                    <button 
                                        key={g.id} 
                                        className={`part-btn ${selectedGran === g.id ? 'selected' : ''}`}
                                        onClick={() => setSelectedGran(g.id)}
                                    >
                                        {g.id !== 'none' && <span className="color-dot" style={{background: g.color}}></span>}
                                        {g.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* Tracking panel */}
                <div className="card glass-card collection-panel mt-4">
                    <h3>Your Encyclopedia Collection</h3>
                    <div className="collection-grid">
                        {RECIPES.map(r => {
                            const isDiscovered = discovered.includes(r.cell);
                            return (
                                <div key={r.cell} className={`collection-item ${isDiscovered ? 'unlocked' : 'locked'}`}>
                                    {isDiscovered ? r.cell : '???'}
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BuildCellGamePage;
