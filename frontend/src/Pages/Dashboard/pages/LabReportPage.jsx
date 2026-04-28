import React, { useState, useEffect } from 'react';
import { getHistory } from "../../../helpers/historyApi";
import { getBadges } from "../../../helpers/badges";
import logo from "../../../assets/logo.png";

const LabReportPage = () => {
    const [history, setHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [reportDate] = useState(new Date().toLocaleDateString());
    
    // Derived states
    const badges = getBadges();
    const isQuizExpert = badges['blood_expert']?.unlocked;
    const hasManyPredictions = badges['data_scientist']?.unlocked;

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            // Fetch recent history
            const res = await getHistory({ limit: 5 });
            if (res.success) {
                setHistory(res.data || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (isLoading) {
        return <div className="page-content"><div className="loading-spinner">Loading Report Data...</div></div>;
    }

    return (
        <div className="page-content report-page">
            <div className="report-controls no-print">
                <p>Generate a printable Premium Lab Report of your recent activity and blood health data.</p>
                <button className="btn btn-primary" onClick={handlePrint}>
                    🖨️ Print / Save as PDF
                </button>
            </div>

            {/* The Printable Document */}
            <div className="report-document anim-fade-in-up">
                
                {/* Report Header */}
                <header className="report-header">
                    <div className="report-brand">
                        <img src={logo} alt="HemoVision Logo" />
                        <div>
                            <h1>HemoVision Diagnostics</h1>
                            <p>Automated Hematology Analysis Platform</p>
                        </div>
                    </div>
                    <div className="report-meta">
                        <div className="meta-item"><span>Report Date:</span> {reportDate}</div>
                        <div className="meta-item"><span>Patient/User:</span> Active User</div>
                        <div className="meta-item"><span>System Status:</span> All Models Nominal</div>
                    </div>
                </header>

                <hr className="report-divider" />

                {/* Section 1: Recent Analysis Activity */}
                <section className="report-section">
                    <h2>Recent Cytology Scans</h2>
                    {history.length === 0 ? (
                        <p>No recent scans found.</p>
                    ) : (
                        <div className="scan-grid">
                            {history.slice(0, 3).map((item, idx) => (
                                <div key={idx} className="scan-item">
                                    <img src={`http://localhost:9001${item.imageUrl}`} alt="Scan" className="scan-thumb" crossOrigin="anonymous" />
                                    <div className="scan-details">
                                        <strong>Prediction: {item.predictedClass}</strong>
                                        <div>Confidence: {(item.confidence * 100).toFixed(2)}%</div>
                                        <div>Model: {item.modelUsed}</div>
                                        <div className="scan-date">{new Date(item.uploadDate).toLocaleString()}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <hr className="report-divider" />

                {/* Section 2: Recommended Dietary Interventions */}
                <section className="report-section">
                    <h2>Dietary Recommendations</h2>
                    <p className="report-subtext">Based on general hematological wellness profiles.</p>
                    
                    <div className="diet-grid">
                        <div className="diet-category">
                            <h3>🔴 Iron & Hemoglobin Support</h3>
                            <ul>
                                <li><strong>Spinach & Kale:</strong> High in iron and folate.</li>
                                <li><strong>Red Meat:</strong> Heme iron for fast absorption.</li>
                                <li><strong>Lentils:</strong> Excellent plant-based iron source.</li>
                            </ul>
                        </div>
                        <div className="diet-category">
                            <h3>🍊 Enhancing Absorption</h3>
                            <ul>
                                <li><strong>Citrus Fruits:</strong> Vitamin C boosts iron uptake.</li>
                                <li><strong>Bell Peppers:</strong> Rich in antioxidants.</li>
                                <li><strong>Berries:</strong> Protects cells from oxidative stress.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <hr className="report-divider" />

                {/* Section 3: Knowledge & Gamification Status */}
                <section className="report-section gamification-section">
                    <h2>User Proficiency Profile</h2>
                    <div className="prof-flex">
                        <div className="prof-item">
                            <span className="prof-emoji">{isQuizExpert ? '👑' : '📚'}</span>
                            <div>
                                <strong>Hematology Knowledge</strong>
                                <div>{isQuizExpert ? "Certified Blood Expert - High Quiz Score" : "Student Level - Keep learning"}</div>
                            </div>
                        </div>
                        <div className="prof-item">
                            <span className="prof-emoji">{hasManyPredictions ? '📊' : '🔬'}</span>
                            <div>
                                <strong>Analysis Experience</strong>
                                <div>{hasManyPredictions ? "Data Scientist - High Volume Analyst" : "Novice Analyst"}</div>
                            </div>
                        </div>
                        <div className="prof-item">
                            <span className="prof-emoji">🏆</span>
                            <div>
                                <strong>Total Milestones</strong>
                                <div>{Object.values(badges).filter(b => b.unlocked).length} Badges Unlocked</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="report-footer">
                    <p>Generated automatically by the HemoVision Deep Learning Platform.</p>
                    <p>FOR RESEARCH AND EDUCATIONAL PURPOSES ONLY. NOT FOR CLINICAL DIAGNOSIS.</p>
                </footer>
                
            </div>
        </div>
    );
};

export default LabReportPage;
