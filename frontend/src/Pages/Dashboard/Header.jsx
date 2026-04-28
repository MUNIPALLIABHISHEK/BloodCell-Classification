import React from "react";
import { FiSun, FiMoon } from "react-icons/fi";

const Header = ({ currentTime, title, subtitle }) => {
    const handleThemeToggle = () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    };

    const isDark = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') !== 'light';

    return (
        <div className="header-row">
            <div>
                <h1 className="page-title">{title}</h1>
                <p className="page-subtitle">{subtitle}</p>
            </div>
            <div className="header-right">
                <button className="theme-btn" onClick={handleThemeToggle} title="Toggle theme">
                    {isDark ? <FiSun /> : <FiMoon />}
                </button>
                <div className="datetime-box">
                    {currentTime.toLocaleDateString("en-US", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                    })}{" "}
                    • {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                </div>
            </div>
        </div>
    );
};

export default Header;
