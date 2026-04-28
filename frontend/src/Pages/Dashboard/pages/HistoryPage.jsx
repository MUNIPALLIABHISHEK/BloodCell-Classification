import React, { useMemo, useState } from "react";

// Cell type badge color mapping
const cellTypeColors = {
    'basophil': { bg: 'rgba(239,68,68,0.1)', color: '#ef4444', border: 'rgba(239,68,68,0.2)' },
    'eosinophil': { bg: 'rgba(249,115,22,0.1)', color: '#f97316', border: 'rgba(249,115,22,0.2)' },
    'lymphocyte': { bg: 'rgba(139,92,246,0.1)', color: '#8b5cf6', border: 'rgba(139,92,246,0.2)' },
    'monocyte': { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: 'rgba(245,158,11,0.2)' },
    'neutrophil': { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee', border: 'rgba(34,211,238,0.2)' },
};

const getCellColors = (cellType) => {
    return cellTypeColors[cellType?.toLowerCase()] || { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee', border: 'rgba(34,211,238,0.2)' };
};

const HistoryPage = ({ userUploads = [], currentTime, isLoading, onRefresh }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCellType, setFilterCellType] = useState("all");

    const uploads = useMemo(() => {
        return userUploads.map((upload) => ({
            id: upload._id,
            date: new Date(upload.createdAt).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' }),
            time: new Date(upload.createdAt).toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' }),
            fileName: upload.imageOriginalName || "Unnamed",
            cellType: upload.prediction?.cellType || "Unknown",
            confidence: upload.prediction?.confidence ? `${upload.prediction.confidence}%` : "-",
            confidenceValue: upload.prediction?.confidence || 0,
            model: upload.prediction?.modelUsed || "DefaultModel",
            processingTime: upload.processingTime ? `${upload.processingTime}ms` : "-"
        }));
    }, [userUploads]);

    // Get unique cell types for filter
    const cellTypes = useMemo(() => {
        const types = [...new Set(uploads.map(u => u.cellType))];
        return types;
    }, [uploads]);

    // Filtered uploads
    const filteredUploads = useMemo(() => {
        return uploads.filter(u => {
            const matchesSearch = u.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                u.cellType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                u.model.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter = filterCellType === "all" || u.cellType.toLowerCase() === filterCellType.toLowerCase();
            return matchesSearch && matchesFilter;
        });
    }, [uploads, searchTerm, filterCellType]);

    if (isLoading && uploads.length === 0) {
        return (
            <div className="page-content">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading prediction history...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content">
            {/* Filters */}
            <div className="card glass-card" style={{ flexShrink: 0 }}>
                <div className="section-title" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                        <input
                            type="text"
                            placeholder="🔍  Search by name, cell type, or model..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                padding: '8px 16px',
                                border: '1px solid var(--g-glass-border)',
                                borderRadius: 'var(--g-radius-sm)',
                                background: 'var(--g-glass-bg)',
                                color: 'var(--g-text-primary)',
                                fontSize: '13px',
                                width: '280px',
                                outline: 'none'
                            }}
                        />
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            <button className={`filter-btn ${filterCellType === 'all' ? 'active' : ''}`} onClick={() => setFilterCellType('all')}>All</button>
                            {cellTypes.map(type => (
                                <button key={type} className={`filter-btn ${filterCellType === type ? 'active' : ''}`} onClick={() => setFilterCellType(type)}>
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--g-text-muted)' }}>
                        {filteredUploads.length} records
                    </span>
                </div>
            </div>

            {/* Table */}
            <div className="card glass-card history-card anim-fade-in-up anim-delay-1">
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>File Name</th>
                                <th>Cell Type</th>
                                <th>Model</th>
                                <th>Confidence</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUploads.length === 0 ? (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: "center", padding: "60px", color: "var(--g-text-muted)" }}>
                                        {searchTerm || filterCellType !== 'all' ? 'No matching results' : 'No prediction history yet'}
                                    </td>
                                </tr>
                            ) : (
                                filteredUploads.map((item, index) => {
                                    const colors = getCellColors(item.cellType);
                                    return (
                                        <tr key={item.id}>
                                            <td style={{ color: 'var(--g-text-muted)' }}>{index + 1}</td>
                                            <td>
                                                <div style={{ fontSize: '13px' }}>{item.date}</div>
                                                <div style={{ fontSize: '11px', color: 'var(--g-text-muted)' }}>{item.time}</div>
                                            </td>
                                            <td style={{ fontSize: '13px', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {item.fileName}
                                            </td>
                                            <td>
                                                <span style={{
                                                    display: 'inline-block',
                                                    padding: '4px 12px',
                                                    borderRadius: '20px',
                                                    fontSize: '12px',
                                                    fontWeight: 600,
                                                    background: colors.bg,
                                                    color: colors.color,
                                                    border: `1px solid ${colors.border}`
                                                }}>
                                                    {item.cellType}
                                                </span>
                                            </td>
                                            <td style={{ fontSize: '13px' }}>{item.model}</td>
                                            <td>
                                                <div className="confidence-bar-wrapper">
                                                    <div className="confidence-bar-track" style={{ width: '80px' }}>
                                                        <div className="confidence-bar-fill" style={{ width: `${item.confidenceValue}%` }} />
                                                    </div>
                                                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--g-accent-cyan)' }}>{item.confidence}</span>
                                                </div>
                                            </td>
                                            <td style={{ fontSize: '12px', color: 'var(--g-text-muted)' }}>{item.processingTime}</td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HistoryPage;
