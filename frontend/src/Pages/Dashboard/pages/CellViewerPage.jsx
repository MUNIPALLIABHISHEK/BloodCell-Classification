import React, { useState } from "react";

const cellModels = [
    {
        id: "rbc",
        name: "Red Blood Cell",
        subtitle: "Erythrocyte",
        emoji: "🔴",
        color: "#ef4444",
        gradient: "linear-gradient(135deg, #ef4444, #991b1b)",
        size: "7-8 µm",
        shape: "Biconcave disc",
        nucleus: "None (anucleate)",
        lifespan: "~120 days",
        count: "4.5-5.5 million/µL",
        description: "The most abundant cell in blood. Its unique biconcave shape maximizes surface area for oxygen exchange and allows it to squeeze through the tiniest capillaries.",
        structures: [
            { name: "Cell Membrane", detail: "Flexible lipid bilayer with embedded proteins for gas exchange", position: "outer" },
            { name: "Hemoglobin", detail: "Iron-rich protein that binds O₂ and CO₂ — gives blood its red color", position: "inner" },
            { name: "Biconcave Center", detail: "Central indentation increases surface-to-volume ratio by 20-30%", position: "center" }
        ],
        funFact: "A single RBC completes a full circuit of your body in about 20 seconds!"
    },
    {
        id: "neutrophil",
        name: "Neutrophil",
        subtitle: "Polymorphonuclear Leukocyte",
        emoji: "🔵",
        color: "#3b82f6",
        gradient: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
        size: "12-15 µm",
        shape: "Spherical",
        nucleus: "Multi-lobed (2-5 lobes)",
        lifespan: "5-90 hours",
        count: "2,000-7,500/µL",
        description: "The body's first responders. Neutrophils rush to infection sites within minutes, engulfing and destroying bacteria through phagocytosis.",
        structures: [
            { name: "Multi-lobed Nucleus", detail: "Connected by thin chromatin strands — gives them the 'polymorphonuclear' name", position: "center" },
            { name: "Cytoplasmic Granules", detail: "Contain antimicrobial enzymes like lysozyme and myeloperoxidase", position: "inner" },
            { name: "Pseudopods", detail: "Temporary extensions used for movement (chemotaxis) toward infection", position: "outer" }
        ],
        funFact: "Neutrophils can create 'NETs' (Neutrophil Extracellular Traps) — webs of DNA that ensnare bacteria!"
    },
    {
        id: "lymphocyte",
        name: "Lymphocyte",
        subtitle: "Adaptive Immune Cell",
        emoji: "🟣",
        color: "#8b5cf6",
        gradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
        size: "7-15 µm",
        shape: "Spherical",
        nucleus: "Large, round",
        lifespan: "Days to years",
        count: "1,000-4,800/µL",
        description: "The masterminds of adaptive immunity. Lymphocytes include T-cells (cell killers), B-cells (antibody factories), and NK cells (tumor hunters).",
        structures: [
            { name: "Large Nucleus", detail: "Occupies nearly the entire cell — deeply stained and round", position: "center" },
            { name: "Thin Cytoplasm", detail: "A narrow rim of pale blue cytoplasm surrounds the nucleus", position: "inner" },
            { name: "Surface Receptors", detail: "TCR (T-cells) or BCR (B-cells) for specific antigen recognition", position: "outer" }
        ],
        funFact: "Memory B-cells can survive for decades, giving you lifelong immunity to past infections!"
    },
    {
        id: "monocyte",
        name: "Monocyte",
        subtitle: "The Largest WBC",
        emoji: "🟤",
        color: "#f59e0b",
        gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
        size: "15-20 µm",
        shape: "Spherical (irregular)",
        nucleus: "Kidney/horseshoe-shaped",
        lifespan: "1-3 days in blood",
        count: "200-800/µL",
        description: "The largest white blood cells. Monocytes patrol the blood before migrating into tissues where they transform into powerful macrophages.",
        structures: [
            { name: "Kidney-shaped Nucleus", detail: "Distinctive folded nucleus that helps identify them under microscope", position: "center" },
            { name: "Abundant Cytoplasm", detail: "Gray-blue cytoplasm filled with lysosomes for digestion", position: "inner" },
            { name: "Surface Molecules", detail: "CD14 and CD16 receptors for pathogen recognition and activation", position: "outer" }
        ],
        funFact: "A single macrophage (evolved monocyte) can engulf and digest over 100 bacteria!"
    },
    {
        id: "eosinophil",
        name: "Eosinophil",
        subtitle: "Anti-Parasitic Warrior",
        emoji: "🟠",
        color: "#f97316",
        gradient: "linear-gradient(135deg, #f97316, #ea580c)",
        size: "12-17 µm",
        shape: "Spherical",
        nucleus: "Bi-lobed",
        lifespan: "8-12 hours in blood",
        count: "100-500/µL",
        description: "Specialized destroyers packed with toxic granules. Eosinophils excel at killing large parasites and modulating allergic responses.",
        structures: [
            { name: "Bi-lobed Nucleus", detail: "Two prominent lobes connected by a thin strand — 'spectacle' appearance", position: "center" },
            { name: "Eosinophilic Granules", detail: "Large, refractile granules containing Major Basic Protein (MBP) and eosinophil peroxidase", position: "inner" },
            { name: "Crystalloid Core", detail: "Each granule has a crystalline core visible under electron microscopy", position: "outer" }
        ],
        funFact: "Eosinophils are named because they 'love eosin' — they stain bright orange-red with eosin dye!"
    }
];

const CellViewerPage = () => {
    const [activeCell, setActiveCell] = useState(cellModels[0]);
    const [isSpinning, setIsSpinning] = useState(true);
    const [hoveredStructure, setHoveredStructure] = useState(null);

    return (
        <div className="page-content cell-viewer-page">
            {/* Cell Selector */}
            <div className="viewer-cell-selector">
                {cellModels.map((cell) => (
                    <button
                        key={cell.id}
                        className={`viewer-cell-btn ${activeCell.id === cell.id ? 'active' : ''}`}
                        style={{ '--cell-color': cell.color }}
                        onClick={() => { setActiveCell(cell); setHoveredStructure(null); }}
                    >
                        <span className="viewer-cell-emoji">{cell.emoji}</span>
                        <span className="viewer-cell-name">{cell.name}</span>
                    </button>
                ))}
            </div>

            {/* Main Viewer */}
            <div className="viewer-main anim-fade-in-up" key={activeCell.id}>
                {/* 3D Cell Visualization */}
                <div className="card glass-card viewer-3d-card">
                    <div className="viewer-3d-container">
                        <div className={`viewer-3d-cell ${isSpinning ? 'spinning' : ''}`} style={{ '--cell-color': activeCell.color, '--cell-gradient': activeCell.gradient }}>
                            {/* Outer membrane */}
                            <div className="cell-membrane"
                                onMouseEnter={() => setHoveredStructure(activeCell.structures[2])}
                                onMouseLeave={() => setHoveredStructure(null)}
                            >
                                {/* Inner structure */}
                                <div className="cell-cytoplasm"
                                    onMouseEnter={() => setHoveredStructure(activeCell.structures[1])}
                                    onMouseLeave={() => setHoveredStructure(null)}
                                >
                                    {/* Nucleus */}
                                    <div className="cell-nucleus"
                                        onMouseEnter={() => setHoveredStructure(activeCell.structures[0])}
                                        onMouseLeave={() => setHoveredStructure(null)}
                                    ></div>
                                </div>
                            </div>
                            {/* Floating granules for granulocytes */}
                            {(activeCell.id === "neutrophil" || activeCell.id === "eosinophil") && (
                                <>
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="cell-granule" style={{
                                            left: `${20 + Math.random() * 60}%`,
                                            top: `${20 + Math.random() * 60}%`,
                                            animationDelay: `${i * 0.4}s`,
                                            width: `${4 + Math.random() * 6}px`,
                                            height: `${4 + Math.random() * 6}px`,
                                        }}></div>
                                    ))}
                                </>
                            )}
                        </div>
                        {/* Structure tooltip */}
                        {hoveredStructure && (
                            <div className="viewer-tooltip anim-fade-in">
                                <strong>{hoveredStructure.name}</strong>
                                <p>{hoveredStructure.detail}</p>
                            </div>
                        )}
                    </div>
                    <div className="viewer-3d-controls">
                        <button className={`btn btn-small ${isSpinning ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setIsSpinning(!isSpinning)}>
                            {isSpinning ? '⏸ Pause Rotation' : '▶️ Resume Rotation'}
                        </button>
                    </div>
                </div>

                {/* Cell Info Panel */}
                <div className="viewer-info-panel">
                    <div className="card glass-card viewer-info-card">
                        <div className="viewer-info-header" style={{ background: activeCell.gradient }}>
                            <span className="viewer-info-emoji">{activeCell.emoji}</span>
                            <div>
                                <h2>{activeCell.name}</h2>
                                <p>{activeCell.subtitle}</p>
                            </div>
                        </div>
                        <div className="viewer-info-body">
                            <p className="viewer-info-desc">{activeCell.description}</p>
                            <div className="viewer-info-stats">
                                <div className="viewer-stat"><span className="viewer-stat-label">Size</span><span className="viewer-stat-value">{activeCell.size}</span></div>
                                <div className="viewer-stat"><span className="viewer-stat-label">Shape</span><span className="viewer-stat-value">{activeCell.shape}</span></div>
                                <div className="viewer-stat"><span className="viewer-stat-label">Nucleus</span><span className="viewer-stat-value">{activeCell.nucleus}</span></div>
                                <div className="viewer-stat"><span className="viewer-stat-label">Lifespan</span><span className="viewer-stat-value">{activeCell.lifespan}</span></div>
                                <div className="viewer-stat"><span className="viewer-stat-label">Normal Count</span><span className="viewer-stat-value">{activeCell.count}</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Structures List */}
                    <div className="card glass-card viewer-structures-card">
                        <h4>Internal Structures</h4>
                        <div className="viewer-structures-list">
                            {activeCell.structures.map((s, i) => (
                                <div key={i} className={`viewer-structure-item ${hoveredStructure?.name === s.name ? 'highlighted' : ''}`}
                                    onMouseEnter={() => setHoveredStructure(s)}
                                    onMouseLeave={() => setHoveredStructure(null)}
                                >
                                    <span className="structure-dot" style={{ background: activeCell.color }}></span>
                                    <div>
                                        <strong>{s.name}</strong>
                                        <p>{s.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Fun Fact */}
                    <div className="card glass-card viewer-funfact">
                        <span className="funfact-icon">💡</span>
                        <p>{activeCell.funFact}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CellViewerPage;
