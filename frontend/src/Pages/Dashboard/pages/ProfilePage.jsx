import React, { useState, useEffect } from "react";
import { getProfile, changePassword } from "../../../helpers/profileApi";
import { successToast, errorToast } from "../../../helpers/toast";
import { BADGE_DEFINITIONS, getBadges } from "../../../helpers/badges";

const ProfilePage = () => {
    const [profile, setProfile] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [showPasswordSection, setShowPasswordSection] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setIsLoading(true);
            const response = await getProfile();
            if (response.success) {
                setProfile(response.data);
            } else {
                errorToast("Failed to load profile");
            }
        } catch (error) {
            errorToast("Failed to load profile");
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            errorToast("New passwords do not match");
            return;
        }
        if (passwordForm.newPassword.length < 8) {
            errorToast("Password must be at least 8 characters");
            return;
        }
        try {
            setIsChangingPassword(true);
            const response = await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
            if (response.success) {
                successToast("Password changed successfully");
                setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
                setShowPasswordSection(false);
            } else {
                errorToast(response.message || "Failed to change password");
            }
        } catch (error) {
            errorToast("Failed to change password");
        } finally {
            setIsChangingPassword(false);
        }
    };

    const handleThemeToggle = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    if (isLoading) {
        return (
            <div className="page-content">
                <div className="profile-loading">
                    <div className="shimmer-loading" style={{ width: "100%", height: "200px" }}></div>
                    <div className="shimmer-loading" style={{ width: "100%", height: "150px", marginTop: "20px" }}></div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content">
            <div className="profile-grid">
                {/* Profile Info Card */}
                <div className="card glass-card profile-info-card anim-fade-in-up">
                    <div className="profile-avatar-section">
                        <div className="profile-avatar">
                            {profile?.username?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div className="profile-name-section">
                            <h2>{profile?.username}</h2>
                            <p>{profile?.email}</p>
                            <span className="profile-joined">
                                Joined {new Date(profile?.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="profile-stats-row anim-fade-in-up anim-delay-1">
                    <div className="card glass-card profile-stat-card">
                        <div className="profile-stat-icon" style={{ background: "linear-gradient(135deg, #22d3ee, #3b82f6)" }}>📊</div>
                        <div className="profile-stat-info">
                            <span className="profile-stat-value">{profile?.stats?.totalPredictions || 0}</span>
                            <span className="profile-stat-label">Total Predictions</span>
                        </div>
                    </div>
                    <div className="card glass-card profile-stat-card">
                        <div className="profile-stat-icon" style={{ background: "linear-gradient(135deg, #8b5cf6, #ec4899)" }}>🏆</div>
                        <div className="profile-stat-info">
                            <span className="profile-stat-value">{profile?.stats?.favoriteModel || "None"}</span>
                            <span className="profile-stat-label">Favorite Model</span>
                        </div>
                    </div>
                    <div className="card glass-card profile-stat-card">
                        <div className="profile-stat-icon" style={{ background: "linear-gradient(135deg, #10b981, #22d3ee)" }}>🎯</div>
                        <div className="profile-stat-info">
                            <span className="profile-stat-value">{profile?.stats?.avgConfidence || 0}%</span>
                            <span className="profile-stat-label">Avg Confidence</span>
                        </div>
                    </div>
                </div>

                {/* Settings */}
                <div className="card glass-card profile-settings-card anim-fade-in-up anim-delay-2">
                    <h3>Settings</h3>

                    {/* Theme Toggle */}
                    <div className="setting-row">
                        <div className="setting-info">
                            <span className="setting-icon">🎨</span>
                            <div>
                                <span className="setting-label">Theme</span>
                                <span className="setting-desc">Switch between light and dark mode</span>
                            </div>
                        </div>
                        <button className="theme-toggle-btn" onClick={handleThemeToggle}>
                            <span className="toggle-track">
                                <span className="toggle-thumb">
                                    {document.documentElement.getAttribute('data-theme') === 'light' ? '☀️' : '🌙'}
                                </span>
                            </span>
                        </button>
                    </div>

                    {/* Change Password */}
                    <div className="setting-row">
                        <div className="setting-info">
                            <span className="setting-icon">🔒</span>
                            <div>
                                <span className="setting-label">Password</span>
                                <span className="setting-desc">Update your account password</span>
                            </div>
                        </div>
                        <button 
                            className="btn btn-secondary btn-small"
                            onClick={() => setShowPasswordSection(!showPasswordSection)}
                        >
                            {showPasswordSection ? "Cancel" : "Change"}
                        </button>
                    </div>

                    {showPasswordSection && (
                        <form className="password-form anim-fade-in-up" onSubmit={handlePasswordChange}>
                            <input
                                type="password"
                                placeholder="Current Password"
                                value={passwordForm.currentPassword}
                                onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                                required
                            />
                            <input
                                type="password"
                                placeholder="New Password (min 8 chars)"
                                value={passwordForm.newPassword}
                                onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                                required
                            />
                            <input
                                type="password"
                                placeholder="Confirm New Password"
                                value={passwordForm.confirmPassword}
                                onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                                required
                            />
                            <button type="submit" className="btn btn-primary" disabled={isChangingPassword}>
                                {isChangingPassword ? "Changing..." : "Update Password"}
                            </button>
                        </form>
                    )}
                </div>

                {/* Achievements Section */}
                <section className="achievements-section anim-fade-in-up anim-delay-3">
                    <div className="achievements-header">
                        <h3>Achievements</h3>
                        <div className="achievements-counter">
                            Unlocked <strong>{Object.keys(getBadges()).filter(k => getBadges()[k].unlocked).length}</strong> / {BADGE_DEFINITIONS.length}
                        </div>
                    </div>
                    <div className="badges-grid">
                        {BADGE_DEFINITIONS.map(badge => {
                            const unlocked = getBadges()[badge.id]?.unlocked;
                            const date = getBadges()[badge.id]?.date;
                            return (
                                <div key={badge.id} className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`} style={{ '--badge-color': badge.gradient }}>
                                    <div className="badge-emoji">{badge.emoji}</div>
                                    <div className="badge-name">{badge.name}</div>
                                    <div className="badge-desc">{badge.description}</div>
                                    {unlocked && date && <div className="badge-date">{new Date(date).toLocaleDateString()}</div>}
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ProfilePage;
