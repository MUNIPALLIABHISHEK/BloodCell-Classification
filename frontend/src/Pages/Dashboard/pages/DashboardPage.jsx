import React, { useMemo } from "react";
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    AreaChart, Area,
    LineChart, Line,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    Legend
} from "recharts";

const COLORS = ["#22d3ee", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#ef4444", "#3b82f6"];

const DashboardPage = ({ dashboardStats, userUploads = [], currentTime, isLoading, onRefresh }) => {
    const uploads = useMemo(() => {
        return userUploads.map((upload) => ({
            id: upload._id,
            date: new Date(upload.createdAt).toLocaleDateString(),
            timeStr: new Date(upload.createdAt).toLocaleTimeString(),
            hour: new Date(upload.createdAt).getHours(),
            cellType: upload.prediction?.cellType || "Unknown",
            model: upload.prediction?.modelUsed || "DefaultModel",
            confidenceValue: upload.prediction?.confidence || 0,
            confidence: upload.prediction?.confidence ? `${upload.prediction.confidence}%` : "-",
            processingTime: upload.processingTime || 0
        }));
    }, [userUploads]);

    const stats = useMemo(() => {
        // Fallback calculations directly from userUploads
        const totalUploads = uploads.length;
        const today = currentTime.toLocaleDateString();
        const uploadsToday = uploads.filter(u => u.date === today).length;
        
        const modelCounts = {};
        const cellCounts = {};
        let totalConf = 0;
        let totalTime = 0;
        let lowConfCount = 0;

        // Bins for Confidence
        const confDist = { "95-100%": 0, "80-95%": 0, "60-80%": 0, "<60%": 0 };
        // Bins for Radar (Time of Day)
        const radar = { "Morning (6-12)": 0, "Afternoon (12-17)": 0, "Evening (17-21)": 0, "Night (21-6)": 0 };

        uploads.forEach(u => {
            modelCounts[u.model] = (modelCounts[u.model] || 0) + 1;
            cellCounts[u.cellType] = (cellCounts[u.cellType] || 0) + 1;
            totalConf += u.confidenceValue;
            totalTime += u.processingTime;
            
            if (u.confidenceValue < 80) lowConfCount++;
            
            if (u.confidenceValue >= 95) confDist["95-100%"]++;
            else if (u.confidenceValue >= 80) confDist["80-95%"]++;
            else if (u.confidenceValue >= 60) confDist["60-80%"]++;
            else confDist["<60%"]++;

            if (u.hour >= 6 && u.hour < 12) radar["Morning (6-12)"]++;
            else if (u.hour >= 12 && u.hour < 17) radar["Afternoon (12-17)"]++;
            else if (u.hour >= 17 && u.hour < 21) radar["Evening (17-21)"]++;
            else radar["Night (21-6)"]++;
        });

        const sorted = Object.entries(modelCounts).sort((a, b) => b[1] - a[1]);
        const mostUsedModel = sorted.length > 0 ? sorted[0][0] : "-";
        const types = new Set(uploads.map(u => u.cellType));
        const distribution = Object.keys(cellCounts).map((key) => ({ name: key, value: cellCounts[key] }));
        
        let avgConfidence = totalUploads ? (totalConf / totalUploads).toFixed(1) : 0;
        let avgProcessingTime = totalUploads ? Math.round(totalTime / totalUploads) : 0;

        const confidenceBuckets = Object.keys(confDist).map(k => ({ name: k, count: confDist[k] }));
        const radarData = Object.keys(radar).map(k => ({ time: k, count: radar[k] }));
        
        // Processing Time Latency Trend (Take last 20 uploads reversing the list for chronological order)
        const latencyTrends = [...uploads].reverse().slice(-30).map((u, i) => ({
            index: i,
            time: u.processingTime,
            name: u.timeStr
        }));

        // Use dashboardStats from server if available and rich enough, otherwise use local calculations
        if (dashboardStats && dashboardStats.totalUploads) {
            avgConfidence = dashboardStats.avgConfidence || avgConfidence;
        }

        return { 
            totalUploads, uploadsToday, mostUsedModel, uniqueCellTypes: types.size, distribution, 
            avgConfidence, avgProcessingTime, lowConfCount,
            confidenceBuckets, radarData, latencyTrends,
            timeline: dashboardStats?.timeline || [], 
            modelBreakdown: dashboardStats?.modelBreakdown || Object.keys(modelCounts).map(k=>({model: k, count: modelCounts[k]}))
        };
    }, [dashboardStats, uploads, currentTime]);

    if (isLoading && !dashboardStats && uploads.length === 0) {
        return (
            <div className="page-content">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading dashboard data...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* ================= STATS ================= */}
            <div className="row-top advanced-stats">
                <div className="card stat-card anim-fade-in-up">
                    <div className="stat-icon" style={{ background: "linear-gradient(135deg, #22d3ee, #3b82f6)" }}>📊</div>
                    <div>
                        <div className="label">Total Scans</div>
                        <h2>{stats.totalUploads}</h2>
                    </div>
                </div>
                <div className="card stat-card anim-fade-in-up anim-delay-1">
                    <div className="stat-icon" style={{ background: "linear-gradient(135deg, #10b981, #22d3ee)" }}>🎯</div>
                    <div>
                        <div className="label">Avg Confidence</div>
                        <h2>{stats.avgConfidence}%</h2>
                    </div>
                </div>
                <div className="card stat-card anim-fade-in-up anim-delay-2">
                    <div className="stat-icon" style={{ background: "linear-gradient(135deg, #f59e0b, #ef4444)" }}>⚠️</div>
                    <div>
                        <div className="label">Low Confidence (&lt;80%)</div>
                        <h2 style={{ color: stats.lowConfCount > 0 ? '#f59e0b' : 'inherit' }}>{stats.lowConfCount}</h2>
                    </div>
                </div>
                <div className="card stat-card anim-fade-in-up anim-delay-3">
                    <div className="stat-icon" style={{ background: "linear-gradient(135deg, #8b5cf6, #ec4899)" }}>⚡</div>
                    <div>
                        <div className="label">Avg Processing Time</div>
                        <h2>{stats.avgProcessingTime} ms</h2>
                    </div>
                </div>
            </div>

            {/* ================= CHARTS ROW 1 ================= */}
            <div className="dashboard-charts-grid anim-fade-in-up anim-delay-2 mt-4">
                {/* Predictions Over Time */}
                <div className="card chart-card">
                    <div className="section-title">Prediction Timeline</div>
                    <div className="chart-wrapper" style={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.timeline}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="date" tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v.slice(5)} />
                                <YAxis tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} />
                                <Area type="monotone" dataKey="count" stroke="#22d3ee" fill="url(#colorCount)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Model Latency Trends */}
                <div className="card chart-card">
                    <div className="section-title">Latency Trends (ms)</div>
                    <div className="chart-wrapper" style={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.latencyTrends}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} />
                                <Line type="monotone" dataKey="time" stroke="#ec4899" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* ================= CHARTS ROW 2 ================= */}
            <div className="dashboard-charts-grid anim-fade-in-up anim-delay-3 mt-4">
                
                {/* Confidence Distribution */}
                <div className="card chart-card">
                    <div className="section-title">Confidence Distribution</div>
                    <div className="chart-wrapper" style={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.confidenceBuckets}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]}>
                                    {stats.confidenceBuckets.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.name === '<60%' ? '#ef4444' : entry.name === '60-80%' ? '#f59e0b' : '#10b981'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Time of Day Activity */}
                <div className="card chart-card">
                    <div className="section-title">Activity by Time of Day</div>
                    <div className="chart-wrapper" style={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats.radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="time" tick={{ fill: '#8b92a8', fontSize: 11 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={false} axisLine={false} />
                                <Radar name="Uploads" dataKey="count" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                                <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            {/* ================= CHARTS ROW 3 (Model & Cell Types) ================= */}
            <div className="dashboard-charts-grid anim-fade-in-up anim-delay-4 mt-4">
                <div className="card chart-card">
                    <div className="section-title">Model Usage Comparison</div>
                    <div className="chart-wrapper" style={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.modelBreakdown} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis type="number" tick={{ fill: '#5a6179', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis dataKey="model" type="category" tick={{ fill: '#8b92a8', fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
                                <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} />
                                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                                    {stats.modelBreakdown.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card chart-card">
                    <div className="section-title">Cell Classification Distribution</div>
                    <div className="chart-wrapper" style={{ height: 250 }}>
                        {stats.distribution.length === 0 ? (
                            <p style={{ color: "var(--g-text-muted)", fontSize: "13px", textAlign: 'center', marginTop: '100px' }}>
                                {isLoading ? 'Loading...' : 'No data yet'}
                            </p>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={stats.distribution}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius="75%"
                                        innerRadius="45%"
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                        stroke="rgba(0,0,0,0.2)"
                                        strokeWidth={2}
                                    >
                                        {stats.distribution.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ background: 'rgba(17,20,39,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#e8ecf4', fontSize: '12px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>
            </div>

            {/* ================= BOTTOM ROW (Table) ================= */}
            <div className="row-bottom mt-4" style={{ display: 'block' }}>
                <div className="card anim-fade-in-up anim-delay-5">
                    <div className="section-title">
                        Recent Diagnostics Log
                        {onRefresh && (
                            <button className="refresh-btn" onClick={onRefresh} disabled={isLoading}>
                                🔄 {isLoading ? 'Refreshing...' : 'Refresh'}
                            </button>
                        )}
                    </div>
                    <div className="table-scroll" style={{ maxHeight: '300px' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Cell Type</th>
                                    <th>Model</th>
                                    <th>Confidence</th>
                                    <th>Latency</th>
                                </tr>
                            </thead>
                            <tbody>
                                {uploads.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "var(--g-text-muted)" }}>
                                            {isLoading ? 'Loading...' : 'No uploads yet'}
                                        </td>
                                    </tr>
                                ) : (
                                    uploads.slice(0, 10).map((item) => (
                                        <tr key={item.id}>
                                            <td>{item.date}</td>
                                            <td style={{ color: 'var(--g-text-muted)' }}>{item.timeStr}</td>
                                            <td><span className="cell-type-badge">{item.cellType}</span></td>
                                            <td>{item.model}</td>
                                            <td>
                                                <span style={{ color: item.confidenceValue < 80 ? '#ef4444' : 'inherit' }}>
                                                    {item.confidence}
                                                </span>
                                            </td>
                                            <td>{item.processingTime} ms</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DashboardPage;
