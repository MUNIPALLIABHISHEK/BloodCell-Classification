import React from "react";
import "./main.css";
import Card from "./card";
import logo from "../../assets/logo.png";

const Home = () => {
    return (
        <div className="home">
            {/* ================= NAVBAR ================= */}
            <nav className="navbar">
                <div className="navbar-left">
                    <img src={logo} className="logo-img" alt="HemoVision Logo" />
                    <div className="brand-container">
                        <span className="brand-name">HemoVision</span>
                        <span className="brand-tagline">Blood Cell Classification Platform</span>
                    </div>
                </div>

                <div className="navbar-center">
                    <span className="project-title">Deep Learning Based Blood Cell Classifier</span>
                </div>

                <ul className="navbar-right">
                    <li><a href="/authenticate?type=login">Login</a></li>
                    <li><a href="/authenticate?type=signup">Sign Up</a></li>
                </ul>
            </nav>

            {/* ================= HERO ================= */}
            <section className="hero">
                <div className="hero-animated-bg" />
                <div className="hero-overlay" />

                {/* Floating particles */}
                <div className="hero-particles">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="hero-particle" style={{
                            left: `${10 + Math.random() * 80}%`,
                            top: `${10 + Math.random() * 80}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${8 + Math.random() * 6}s`,
                            width: `${6 + Math.random() * 10}px`,
                            height: `${6 + Math.random() * 10}px`,
                        }} />
                    ))}
                </div>

                <div className="hero-content">
                    <h1>
                        Intelligent <span>Blood Cell</span> Analysis
                    </h1>
                    <p>
                        Leveraging deep learning to classify blood cells with clinical-grade 
                        accuracy. Powered by ResNet, DenseNet, MobileNet, Vision Transformer, 
                        and YOLOv8 — all in one unified diagnostic platform.
                    </p>
                    <div className="hero-buttons">
                        <a href="/authenticate?type=signup" className="hero-btn hero-btn-primary">
                            Get Started
                        </a>
                        <a href="/authenticate?type=login" className="hero-btn hero-btn-secondary">
                            Login
                        </a>
                    </div>
                </div>

                <Card />
            </section>

            {/* ================= FEATURES SECTION ================= */}
            <section className="features-section">
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ background: 'linear-gradient(135deg, #22d3ee, #3b82f6)' }}>🔬</div>
                        <h3>Multi-Model Classification</h3>
                        <p>Choose from 6 deep learning architectures including CNN, ResNet, DenseNet, MobileNet, EfficientNet, and Vision Transformer.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ background: 'linear-gradient(135deg, #8b5cf6, #ec4899)' }}>📍</div>
                        <h3>Object Detection</h3>
                        <p>YOLOv8-powered cell detection with precise bounding box annotations and real-time localization in microscopic images.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>📊</div>
                        <h3>Cell Counting</h3>
                        <p>Automated WBC and RBC counting with density estimation, providing instant differential blood cell analysis.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ background: 'linear-gradient(135deg, #10b981, #22d3ee)' }}>📄</div>
                        <h3>PDF Reports</h3>
                        <p>Generate professional clinical-style analysis reports with predictions, confidence scores, and cell counts for documentation.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;