/**
 * HemoVision Achievements & Badges System
 * Stores progress in localStorage, no backend required 
 */

const BADGES_KEY = "hemovision_badges";
const PAGES_KEY = "hemovision_visited_pages";

export const BADGE_DEFINITIONS = [
    {
        id: "first_analysis",
        name: "First Analysis",
        description: "Complete your first prediction",
        emoji: "🔬",
        gradient: "linear-gradient(135deg, #ef4444, #b91c1c)"
    },
    {
        id: "sharpshooter",
        name: "Sharpshooter",
        description: "Get 5 predictions with >95% confidence",
        emoji: "🎯",
        gradient: "linear-gradient(135deg, #f59e0b, #d97706)"
    },
    {
        id: "data_scientist",
        name: "Data Scientist",
        description: "Analyze 25 images",
        emoji: "📊",
        gradient: "linear-gradient(135deg, #3b82f6, #1d4ed8)"
    },
    {
        id: "cell_master",
        name: "Cell Master",
        description: "Identify all 5 cell types at least once",
        emoji: "🧬",
        gradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)"
    },
    {
        id: "multi_model",
        name: "Multi-Model Pro",
        description: "Use all 4 classification models",
        emoji: "🏅",
        gradient: "linear-gradient(135deg, #10b981, #059669)"
    },
    {
        id: "scholar",
        name: "Scholar",
        description: "Visit every page in the dashboard",
        emoji: "📚",
        gradient: "linear-gradient(135deg, #be123c, #9f1239)"
    },
    {
        id: "night_owl",
        name: "Night Owl",
        description: "Use the platform after midnight",
        emoji: "🌙",
        gradient: "linear-gradient(135deg, #4338ca, #312e81)"
    },
    {
        id: "blood_expert",
        name: "Blood Expert",
        description: "Score 80%+ on the Blood Health Quiz",
        emoji: "🩸",
        gradient: "linear-gradient(135deg, #dc2626, #991b1b)"
    },
    {
        id: "quiz_taken",
        name: "Knowledge Seeker",
        description: "Take the Blood Health Quiz",
        emoji: "❓",
        gradient: "linear-gradient(135deg, #f97316, #ea580c)"
    },
    {
        id: "explorer",
        name: "Cell Explorer",
        description: "Use the 3D Cell Viewer",
        emoji: "🔭",
        gradient: "linear-gradient(135deg, #14b8a6, #0d9488)"
    }
];

export function getBadges() {
    try {
        return JSON.parse(localStorage.getItem(BADGES_KEY) || "{}");
    } catch {
        return {};
    }
}

export function unlockBadge(id) {
    const badges = getBadges();
    if (!badges[id]) {
        badges[id] = { unlocked: true, date: new Date().toISOString() };
        localStorage.setItem(BADGES_KEY, JSON.stringify(badges));
        return true; // newly unlocked
    }
    return false; // already had it
}

export function trackPageVisit(page) {
    try {
        const visited = JSON.parse(localStorage.getItem(PAGES_KEY) || "[]");
        if (!visited.includes(page)) {
            visited.push(page);
            localStorage.setItem(PAGES_KEY, JSON.stringify(visited));
        }
        // Check scholar badge (all pages)
        const allPages = ["dashboard", "predict", "history", "models", "cellinfo", "dietary", "profile", "quiz", "cellviewer"];
        if (allPages.every(p => visited.includes(p))) {
            unlockBadge("scholar");
        }
    } catch {}
}

export function checkNightOwl() {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) {
        unlockBadge("night_owl");
    }
}

export function getUnlockedCount() {
    const badges = getBadges();
    return Object.values(badges).filter(b => b.unlocked).length;
}
