import React from "react";
import { useNavigate } from "react-router-dom";
import "./main.css";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="not-found">
            <div className="nf-particles">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="nf-particle" style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${6 + Math.random() * 8}s`,
                        width: `${4 + Math.random() * 8}px`,
                        height: `${4 + Math.random() * 8}px`,
                    }} />
                ))}
            </div>
            <div className="nf-content anim-fade-in-up">
                <div className="nf-code">
                    <span className="nf-4">4</span>
                    <span className="nf-cell">🔬</span>
                    <span className="nf-4">4</span>
                </div>
                <h1 className="nf-title">Cell Not Found</h1>
                <p className="nf-desc">
                    The page you're looking for doesn't exist in our microscope field. 
                    It may have been moved or dissolved.
                </p>
                <div className="nf-buttons">
                    <button className="nf-btn nf-btn-primary" onClick={() => navigate("/")}>
                        Go Home
                    </button>
                    <button className="nf-btn nf-btn-secondary" onClick={() => navigate("/dashboard")}>
                        Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
