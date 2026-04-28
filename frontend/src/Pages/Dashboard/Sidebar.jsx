import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../helpers/auth";
import { successToast, errorToast } from "../../helpers/toast";
import { FiGrid, FiUpload, FiClock, FiCpu, FiBookOpen, FiUser, FiLogOut, FiHeart, FiEye, FiAward, FiZoomIn, FiActivity, FiPrinter, FiPlayCircle, FiLayers, FiTarget } from "react-icons/fi";
import logo from "../../assets/logo.png";

const Sidebar = ({ activePage, onPageChange }) => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("User");

    useEffect(() => {
        // Try to get username from token
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const payload = JSON.parse(atob(token.split('.')[1]));
                setUsername(payload.username || "User");
            }
        } catch { }
    }, []);

    const navItems = [
        { id: "dashboard", label: "Dashboard", icon: <FiGrid /> },
        { id: "predict", label: "Predict", icon: <FiUpload /> },
        { id: "history", label: "History", icon: <FiClock /> },
        { id: "models", label: "Models Summary", icon: <FiCpu /> },
        { id: "cellinfo", label: "Cell Encyclopedia", icon: <FiBookOpen /> },
        { id: "dietary", label: "Dietary Guide", icon: <FiHeart /> },
        { id: "quiz", label: "Blood Health Quiz", icon: <FiAward /> },
        { id: "cellviewer", label: "3D Cell Viewer", icon: <FiEye /> },
        { id: "microscope", label: "Virtual Microscope", icon: <FiZoomIn /> },
        { id: "simulator", label: "Blood Flow Simulator", icon: <FiActivity /> },
        { id: "report", label: "Lab Report Generator", icon: <FiPrinter /> },
        { id: "macrophage", label: "Macrophage Mayhem", icon: <FiTarget /> },
        { id: "cellsorter", label: "Cell Sorter Rush", icon: <FiPlayCircle /> },
        { id: "buildcell", label: "Build-A-Cell", icon: <FiLayers /> },
        { id: "profile", label: "Profile & Settings", icon: <FiUser /> }
    ];

    const handleLogout = async (e) => {
        e.preventDefault();
        try {
            await logout();
            successToast("Logged out successfully");
            navigate('/authenticate');
        } catch (error) {
            console.error('Logout error:', error);
            errorToast("Logout failed. Please try again.");
        }
    };

    return (
        <aside className="sidebar">
            <div>
                {/* Brand */}
                <div className="sidebar-brand">
                    <img src={logo} alt="Logo" className="logo-img" />
                    <div>
                        <div className="brand-name">HemoVision</div>
                        <div className="brand-tagline">Blood Cell Analysis Platform</div>
                    </div>
                </div>

                {/* User avatar */}
                <div className="sidebar-user">
                    <div className="sidebar-avatar">
                        {username.charAt(0).toUpperCase()}
                    </div>
                    <div className="sidebar-user-info">
                        <span className="sidebar-username">{username}</span>
                        <span className="sidebar-role">Researcher</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="nav">
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            className={`nav-link ${activePage === item.id ? "active" : ""}`}
                            onClick={(e) => {
                                e.preventDefault();
                                onPageChange(item.id);
                            }}
                            href="#"
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-text">{item.label}</span>
                            {activePage === item.id && <span className="nav-active-indicator" />}
                        </a>
                    ))}
                </nav>
            </div>

            <div className="sidebar-bottom">
                <a className="nav-link logout-link" href="#" onClick={handleLogout}>
                    <span className="nav-icon"><FiLogOut /></span>
                    <span className="nav-text">Logout</span>
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
