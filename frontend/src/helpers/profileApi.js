import axios from "axios";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost";
const PORT = import.meta.env.VITE_PORT || "9001";
const ENDPOINT = import.meta.env.VITE_ENDPOINT || "api";
const BASE_URL = `${SERVER_URL}:${PORT}/${ENDPOINT}`;

/**
 * Get user profile
 */
export const getProfile = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${BASE_URL}/auth/profile`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        console.error("Get Profile Error:", error);
        return { success: false, message: error.response?.data?.message || "Failed to fetch profile" };
    }
};

/**
 * Change password
 */
export const changePassword = async (currentPassword, newPassword) => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.put(`${BASE_URL}/auth/change-password`,
            { currentPassword, newPassword },
            {
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true,
            }
        );
        return response.data;
    } catch (error) {
        console.error("Change Password Error:", error);
        return { success: false, message: error.response?.data?.message || "Failed to change password" };
    }
};
