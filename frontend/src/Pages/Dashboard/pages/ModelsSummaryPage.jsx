import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Cell
} from "recharts";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost";
const PORT = import.meta.env.VITE_PORT || "9001";
const ENDPOINT = import.meta.env.VITE_ENDPOINT || "api";

const COLORS = ["#22d3ee", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#ef4444"];

const ModelsSummaryPage = () => {
    const [models, setModels] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [selectedModel, setSelectedModel] = useState(null);

    useEffect(() => {
        fetchModels();
    }, []);

    const fetchModels = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem("token");
            const response = await axios.get(`${SERVER_URL}:${PORT}/${ENDPOINT}/models`, {
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true,
            });
            if (response.data.success) {
                setModels(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching models:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredModels = models.filter(m => {
        if (filter === "all") return true;
        return m.type === filter;
    });

    // Chart data for comparison
    const comparisonData = models.filter(m => m.accuracy).map(m => ({
        name: m.name,
        accuracy: parseFloat(m.accuracy) || 0,
        precision: parseFloat(m.precision) || 0,
        recall: parseFloat(m.recall) || 0,
        f1: parseFloat(m.f1Score) || 0,
    }));

    // Radar data for selected model
    const radarData = selectedModel ? [
        { metric: "Accuracy", value: parseFloat(selectedModel.accuracy) || 0 },
        { metric: "Precision", value: parseFloat(selectedModel.precision) || 0 },
        { metric: "Recall", value: parseFloat(selectedModel.recall) || 0 },
        { metric: "F1 Score", value: parseFloat(selectedModel.f1Score) || 0 },
        { metric: "Speed", value: selectedModel.speed === "Very Fast" ? 95 : selectedModel.speed === "Fast" ? 80 : 60 },
    ] : [];

    if (isLoading) {
        return (
            <div className="page-content">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading models...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content">
            {/* Comparison Charts */}
            <div className="dashboard-charts-row anim-fade-in-up" style={{ flexShrink: 0 }}>
                {/* Accuracy Comparison Bar Chart */}
                <div className="card glass-card">
                    <div className="section-title">Accuracy Comparison</div>
                    <div className="comparison-chart-wrapper" style={{ height: '240px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={comparisonData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" tick={{ fill: '#8b92a8', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis domain={[80, 100]} tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} />
                                <Bar dataKey="accuracy" radius={[6, 6, 0, 0]}>
                                    {comparisonData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Radar Chart for Selected Model */}
                <div className="card glass-card">
                    <div className="section-title">
                        Model Profile
                        {selectedModel && <span style={{ fontSize: '12px', color: 'var(--g-accent-cyan)' }}>{selectedModel.name}</span>}
                    </div>
                    <div className="comparison-chart-wrapper" style={{ height: '240px' }}>
                        {selectedModel ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                                    <PolarAngleAxis dataKey="metric" tick={{ fill: '#8b92a8', fontSize: 11 }} />
                                    <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.15} strokeWidth={2} />
                                </RadarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--g-text-muted)', fontSize: '13px' }}>
                                Click a model card to view its radar profile
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Filter */}
            <div className="models-filter anim-fade-in-up anim-delay-1">
                {['all', 'classification', 'detection', 'count'].map((f) => (
                    <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            {/* Model Cards Grid */}
            <div className="models-grid">
                {filteredModels.map((model, index) => (
                    <div 
                        key={model.id} 
                        className={`card glass-card model-card anim-fade-in-up`}
                        style={{ animationDelay: `${0.2 + index * 0.1}s`, cursor: 'pointer', border: selectedModel?.id === model.id ? '1px solid rgba(34,211,238,0.4)' : undefined }}
                        onClick={() => setSelectedModel(model)}
                    >
                        <div className="model-header">
                            <h3 className="model-name">{model.name}</h3>
                            <span className="model-type-badge">{model.type || 'classification'}</span>
                        </div>

                        <p className="model-description">{model.description}</p>

                        <div className="model-stats">
                            <div className="stat-item">
                                <span className="stat-label">Architecture</span>
                                <span className="stat-value">{model.architecture || '-'}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Parameters</span>
                                <span className="stat-value">{model.parameters || '-'}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Input Size</span>
                                <span className="stat-value">{model.inputSize || '-'}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Epochs</span>
                                <span className="stat-value">{model.epochs || '-'}</span>
                            </div>
                        </div>

                        <div className="model-metrics">
                            <div className="metric"><span className="metric-label">Accuracy:</span><span className="metric-value">{model.accuracy}</span></div>
                            <div className="metric"><span className="metric-label">Precision:</span><span className="metric-value">{model.precision}</span></div>
                            <div className="metric"><span className="metric-label">Recall:</span><span className="metric-value">{model.recall}</span></div>
                            <div className="metric"><span className="metric-label">F1:</span><span className="metric-value">{model.f1Score}</span></div>
                        </div>

                        {model.features && (
                            <div className="model-features">
                                <div className="features-title">Key Features</div>
                                <ul className="features-list">
                                    {model.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="model-footer">
                            <span>Speed: {model.speed}</span>
                            <span>{model.dataset || ''}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ModelsSummaryPage;
