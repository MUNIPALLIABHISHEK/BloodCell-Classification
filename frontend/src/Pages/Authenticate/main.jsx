import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import { getPreviousPage } from "../../helpers/auth";
import {errorToast} from "../../helpers/toast"
import "./main.css";

// Environment variables
const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost";
const PORT = import.meta.env.VITE_PORT || "9001";
const ENDPOINT = import.meta.env.VITE_ENDPOINT || "api";

function Auth() {

    const navigate = useNavigate();

    // Read URL query parameter to set initial mode
    const getInitialMode = () => {
        const params = new URLSearchParams(window.location.search);
        const type = params.get("type");
        return type === "signup" ? "signup" : "login";
    };

    const [mode, setMode] = useState(getInitialMode());
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [focusedField, setFocusedField] = useState(null);

    /* ================= CHECK FOR EXISTING TOKEN ================= */
    useEffect(() => {
        const checkExistingAuth = () => {
            const localStorageToken = localStorage.getItem('token');

            // If token exists in localStorage, redirect back
            if (localStorageToken) {
                console.log('User already authenticated, redirecting...');
                // Get the previous page or default to dashboard
                const previousPage = getPreviousPage();
                navigate(previousPage, { replace: true });
            }
        };

        checkExistingAuth();
    }, [navigate]);

    /* ================= SYNC MODE WITH URL ================= */
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const type = params.get("type");
        if (type === "signup" || type === "login") {
            setMode(type);
        }
    }, []);

    // Function to change mode and update URL
    const changeMode = (newMode) => {
        setMode(newMode);
        setErrors({});
        const newUrl = `${window.location.pathname}?type=${newMode}`;
        window.history.pushState({}, '', newUrl);
    };

    /* ================= FORM HANDLERS ================= */

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        });
        // Clear error for this field when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    /* ================= VALIDATION ================= */

    const validateForm = () => {
        const newErrors = {};

        // Username validation
        if (!form.username.trim()) {
            newErrors.username = "Username required";
        } else if (form.username.length < 3) {
            newErrors.username = "Minimum 3 characters";
        }

        // Email validation (only for signup)
        if (mode === "signup") {
            if (!form.email.trim()) {
                newErrors.email = "Email required";
            } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
                newErrors.email = "Invalid email format";
            }
        }

        // Password validation
        if (!form.password.trim()) {
            newErrors.password = "Password required";
        } else if (form.password.length < 8) {
            newErrors.password = "Minimum 8 characters";
        }

        // Confirm password validation (only for signup)
        if (mode === "signup") {
            if (!form.confirmPassword) {
                newErrors.confirmPassword = "Please confirm password";
            } else if (form.confirmPassword !== form.password) {
                newErrors.confirmPassword = "Passwords do not match";
            }
        }

        return newErrors;
    };

    /* ================= SUBMIT HANDLER ================= */

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form
        const validationErrors = validateForm();
        
        // If there are errors, set them and stop
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // Clear errors if validation passed
        setErrors({});
        setIsSubmitting(true);

        try {
            // Prepare data for API
            const apiData = {
                username: form.username,
                password: form.password
            };

            // Add email if signup mode
            if (mode === "signup") {
                apiData.email = form.email;
            }

            // Make API request
            const endpoint = mode === "login" ? "login" : "signup";
            const apiUrl = `${SERVER_URL}:${PORT}/${ENDPOINT}/auth/${endpoint}`;
            
            const response = await axios.post(apiUrl,apiData,{
                    withCredentials: true // Enable sending/receiving cookies
                }
            );

            // Handle success
            console.log("Response:", response.data);
            
            // Store token in localStorage
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }

            // Defer navigation to next event loop tick to ensure localStorage has persisted
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);

        } catch (error) {
            console.error("Error:", error);
            
            // Handle error response
            if (error.response?.data?.message) {
                errorToast(error.response.data.message);
            } else {
                errorToast(
                    mode === "login"
                        ? "Login failed. Please try again."
                        : "Signup failed. Please try again."
                );
            }
        } finally {
            setIsSubmitting(false);
        }
    };


    /* ================= UI ================= */
    return (

        <div className="auth">
            <div className="auth-container">
            {/* ================= LEFT 45% ================= */}
            <div className="auth-left">
                {/* Animated gradient bg */}
                <div className="auth-gradient-bg" />
                
                {/* Back Button */}
                <div
                    className="back-home-btn"
                    onClick={() => window.location.href = "/"}
                >
                    ← Back
                </div>

                <div className="left-content">
                    <h1>HemoVision AI</h1>
                    <p>
                        Advanced Blood Cell Classification Platform
                        engineered for modern healthcare ecosystems.
                    </p>
                    <div className="auth-features">
                        <div className="auth-feature">
                            <span>🔬</span> Multi-model classification
                        </div>
                        <div className="auth-feature">
                            <span>📊</span> Real-time analytics
                        </div>
                        <div className="auth-feature">
                            <span>📄</span> PDF report generation
                        </div>
                    </div>
                </div>
            </div>



            {/* ================= RIGHT 55% ================= */}

            <div className="auth-right">
                <div className="auth-card">
                    <h2>
                        {mode === "login"
                            ? "Welcome Back"
                            : "Create Account"}
                    </h2>
                    <p className="auth-card-subtitle">
                        {mode === "login"
                            ? "Sign in to access your dashboard"
                            : "Join HemoVision to start analyzing"}
                    </p>

                    {/* Toggle */}
                    <div className="toggle-container">

                        <button
                            className={
                                mode === "login"
                                    ? "active"
                                    : ""
                            }
                            onClick={() => changeMode("login")}
                            type="button"
                        >
                            Login
                        </button>

                        <button
                            className={
                                mode === "signup"
                                    ? "active"
                                    : ""
                            }
                            onClick={() => changeMode("signup")}
                            type="button"
                        >
                            Signup
                        </button>
                    </div>
                    {/* FORM */}

                    <form onSubmit={handleSubmit} noValidate>
                        <div className={`floating-field ${focusedField === 'username' || form.username ? 'focused' : ''}`}>
                            <input
                                type="text"
                                name="username"
                                id="auth-username"
                                value={form.username}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('username')}
                                onBlur={() => setFocusedField(null)}
                                required
                            />
                            <label htmlFor="auth-username">Username</label>
                        </div>

                        {errors.username && (
                            <span className="error">
                                {errors.username}
                            </span>
                        )}

                        {mode === "signup" && (
                            <>
                                <div className={`floating-field ${focusedField === 'email' || form.email ? 'focused' : ''}`}>
                                    <input
                                        type="email"
                                        name="email"
                                        id="auth-email"
                                        value={form.email}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('email')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                    />
                                    <label htmlFor="auth-email">Email Address</label>
                                </div>

                                {errors.email && (
                                    <span className="error">
                                        {errors.email}
                                    </span>
                                )}
                            </>
                        )}

                        <div className={`floating-field password-field ${focusedField === 'password' || form.password ? 'focused' : ''}`}>
                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                name="password"
                                id="auth-password"
                                value={form.password}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('password')}
                                onBlur={() => setFocusedField(null)}
                                required
                            />
                            <label htmlFor="auth-password">Password</label>

                            <span
                                className="show-btn"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                            >
                                {showPassword
                                    ? <FiEyeOff />
                                    : <FiEye />}
                            </span>
                        </div>

                        {errors.password && (
                            <span className="error">
                                {errors.password}
                            </span>
                        )}

                        {mode === "signup" && (
                            <>
                                <div className={`floating-field ${focusedField === 'confirmPassword' || form.confirmPassword ? 'focused' : ''}`}>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        id="auth-confirm"
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('confirmPassword')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                    />
                                    <label htmlFor="auth-confirm">Confirm Password</label>
                                </div>
                                {errors.confirmPassword && (
                                    <span className="error">
                                        {
                                            errors.confirmPassword
                                        }
                                    </span>
                                )
                                }
                            </>
                        )}

                        {mode === "login" && (
                            <div className="forgot">
                                Forgot password?
                            </div>
                        )}

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={isSubmitting}
                        >
                            {isSubmitting 
                                ? "Processing..."
                                : mode === "login"
                                    ? "Sign In"
                                    : "Create Account"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
        </div>
    );
}

export default Auth;