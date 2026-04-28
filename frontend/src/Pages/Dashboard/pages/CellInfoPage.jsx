import React, { useState } from "react";

const cellData = [
    {
        id: "neutrophil",
        name: "Neutrophil",
        emoji: "🔵",
        gradient: "linear-gradient(135deg, #3b82f6, #22d3ee)",
        normalRange: "40-70% of WBCs",
        absoluteCount: "2,000 – 7,500 /µL",
        lifespan: "5 – 90 hours",
        size: "12 – 15 µm",
        description: "Neutrophils are the most abundant white blood cells and serve as the first line of defense against bacterial infections. They perform phagocytosis to engulf and destroy pathogens.",
        function: "Phagocytosis of bacteria, release of antimicrobial substances, formation of Neutrophil Extracellular Traps (NETs)",
        clinicalSignificance: [
            "Neutrophilia: Bacterial infections, inflammation, stress, corticosteroids",
            "Neutropenia: Viral infections, chemotherapy, aplastic anemia, autoimmune conditions",
            "Left Shift: Increased immature neutrophils indicating acute infection"
        ],
        diseases: ["Bacterial Sepsis", "Chronic Granulomatous Disease", "Kostmann Syndrome", "Cyclic Neutropenia"]
    },
    {
        id: "lymphocyte",
        name: "Lymphocyte",
        emoji: "🟣",
        gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
        normalRange: "20-40% of WBCs",
        absoluteCount: "1,000 – 4,800 /µL",
        lifespan: "Days to years",
        size: "7 – 15 µm",
        description: "Lymphocytes are key players in adaptive immunity. They include T-cells (cell-mediated immunity), B-cells (antibody production), and Natural Killer cells (innate immune surveillance).",
        function: "Antibody production (B-cells), cell-mediated immunity (T-cells), tumor surveillance (NK cells), immunological memory",
        clinicalSignificance: [
            "Lymphocytosis: Viral infections (EBV, CMV, HIV), chronic lymphocytic leukemia",
            "Lymphopenia: HIV/AIDS, immunosuppressive therapy, severe sepsis",
            "Atypical lymphocytes: Infectious mononucleosis, viral hepatitis"
        ],
        diseases: ["Lymphoma", "Leukemia (ALL, CLL)", "HIV/AIDS", "SCID (Severe Combined Immunodeficiency)"]
    },
    {
        id: "monocyte",
        name: "Monocyte",
        emoji: "🟤",
        gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
        normalRange: "2-8% of WBCs",
        absoluteCount: "200 – 800 /µL",
        lifespan: "1 – 3 days in blood",
        size: "15 – 20 µm",
        description: "Monocytes are the largest type of white blood cell. They migrate into tissues and differentiate into macrophages and dendritic cells, playing crucial roles in both innate and adaptive immunity.",
        function: "Phagocytosis, antigen presentation, cytokine production, tissue repair, differentiation into macrophages",
        clinicalSignificance: [
            "Monocytosis: Chronic infections (TB, endocarditis), autoimmune diseases, malignancies",
            "Monocytopenia: Aplastic anemia, hairy cell leukemia, corticosteroid therapy",
            "Activated monocytes: marker of systemic inflammation"
        ],
        diseases: ["Tuberculosis", "Chronic Myelomonocytic Leukemia", "Sarcoidosis", "Endocarditis"]
    },
    {
        id: "eosinophil",
        name: "Eosinophil",
        emoji: "🟠",
        gradient: "linear-gradient(135deg, #f97316, #facc15)",
        normalRange: "1-4% of WBCs",
        absoluteCount: "100 – 500 /µL",
        lifespan: "8 – 12 hours in blood",
        size: "12 – 17 µm",
        description: "Eosinophils contain granules rich in cytotoxic proteins. They play essential roles in combating parasitic infections and modulating allergic inflammatory responses.",
        function: "Parasitic defense, allergic response modulation, release of cytotoxic granules (MBP, ECP), tissue remodeling",
        clinicalSignificance: [
            "Eosinophilia: Parasitic infections, allergic reactions, asthma, drug hypersensitivity",
            "Hypereosinophilia: Eosinophilic granulomatosis, Churg-Strauss syndrome",
            "Eosinopenia: Acute stress, Cushing syndrome, corticosteroid use"
        ],
        diseases: ["Asthma", "Parasitic Infections", "Eosinophilic Esophagitis", "Churg-Strauss Syndrome"]
    },
    {
        id: "basophil",
        name: "Basophil",
        emoji: "🔴",
        gradient: "linear-gradient(135deg, #ef4444, #8b5cf6)",
        normalRange: "0.5-1% of WBCs",
        absoluteCount: "20 – 100 /µL",
        lifespan: "1 – 2 days",
        size: "10 – 14 µm",
        description: "Basophils are the rarest type of white blood cell. They contain large granules filled with histamine, heparin, and other inflammatory mediators, playing key roles in allergic responses.",
        function: "Histamine and heparin release, IgE-mediated hypersensitivity reactions, anti-parasitic defense, immune modulation",
        clinicalSignificance: [
            "Basophilia: CML, allergic reactions, hypothyroidism, myeloproliferative disorders",
            "Basopenia: Acute infection, hyperthyroidism, prolonged corticosteroid therapy",
            "Degranulation: Anaphylaxis and severe allergic responses"
        ],
        diseases: ["Chronic Myeloid Leukemia (CML)", "Anaphylaxis", "Myeloproliferative Disorders", "Ulcerative Colitis"]
    }
];

const CellInfoPage = () => {
    const [activeCell, setActiveCell] = useState(cellData[0].id);
    const cell = cellData.find(c => c.id === activeCell);

    return (
        <div className="page-content">
            {/* Cell Type Selector */}
            <div className="cell-selector">
                {cellData.map((c, i) => (
                    <button
                        key={c.id}
                        className={`cell-selector-btn anim-fade-in-up ${activeCell === c.id ? "active" : ""}`}
                        style={{ animationDelay: `${i * 0.08}s`, "--cell-gradient": c.gradient }}
                        onClick={() => setActiveCell(c.id)}
                    >
                        <span className="cell-emoji">{c.emoji}</span>
                        <span className="cell-btn-name">{c.name}</span>
                    </button>
                ))}
            </div>

            {/* Cell Detail */}
            <div className="cell-detail-grid anim-fade-in-up" key={activeCell}>
                {/* Main Info Card */}
                <div className="card glass-card cell-main-card">
                    <div className="cell-card-header" style={{ background: cell.gradient }}>
                        <span className="cell-header-emoji">{cell.emoji}</span>
                        <div>
                            <h2 className="cell-title">{cell.name}</h2>
                            <p className="cell-subtitle">{cell.normalRange}</p>
                        </div>
                    </div>
                    <div className="cell-description">
                        <p>{cell.description}</p>
                    </div>
                    <div className="cell-function">
                        <h4>Primary Functions</h4>
                        <p>{cell.function}</p>
                    </div>
                </div>

                {/* Right Column: Stats + Diseases */}
                <div className="cell-right-col">
                    {/* Quick Stats */}
                    <div className="card glass-card cell-stats-card">
                        <h4>Cell Parameters</h4>
                        <div className="cell-stats-grid">
                            <div className="cell-stat">
                                <span className="cell-stat-label">Normal Range</span>
                                <span className="cell-stat-value">{cell.normalRange}</span>
                            </div>
                            <div className="cell-stat">
                                <span className="cell-stat-label">Absolute Count</span>
                                <span className="cell-stat-value">{cell.absoluteCount}</span>
                            </div>
                            <div className="cell-stat">
                                <span className="cell-stat-label">Lifespan</span>
                                <span className="cell-stat-value">{cell.lifespan}</span>
                            </div>
                            <div className="cell-stat">
                                <span className="cell-stat-label">Cell Size</span>
                                <span className="cell-stat-value">{cell.size}</span>
                            </div>
                        </div>
                    </div>

                    {/* Clinical Significance */}
                    <div className="card glass-card cell-clinical-card">
                        <h4>Clinical Significance</h4>
                        <ul className="cell-clinical-list">
                            {cell.clinicalSignificance.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Diseases */}
                    <div className="card glass-card cell-diseases-card">
                        <h4>Associated Diseases</h4>
                        <div className="cell-disease-tags">
                            {cell.diseases.map((disease, i) => (
                                <span key={i} className="disease-tag" style={{ "--tag-gradient": cell.gradient }}>
                                    {disease}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CellInfoPage;
