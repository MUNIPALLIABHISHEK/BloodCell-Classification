import React from "react";
import { FiHeart, FiDroplet, FiSun, FiActivity, FiArrowRight } from "react-icons/fi";

const dietCategories = [
    {
        id: "iron-rich",
        title: "Iron-Rich Foods",
        icon: <FiHeart />,
        gradient: "linear-gradient(135deg, #ef4444, #b91c1c)",
        description: "Essential for producing hemoglobin, which helps red blood cells carry oxygen throughout the body.",
        foods: [
            { name: "Spinach & Leafy Greens", emoji: "🥬", benefit: "High in iron and folate for RBC production." },
            { name: "Red Meat (Lean)", emoji: "🥩", benefit: "Contains easily absorbed heme iron." },
            { name: "Lentils & Beans", emoji: "🫘", benefit: "Excellent plant-based iron and protein." },
            { name: "Quinoa", emoji: "🌾", benefit: "Rich in iron and provides complete proteins." }
        ]
    },
    {
        id: "vitamin-c",
        title: "Vitamin C Boosters",
        icon: <FiSun />,
        gradient: "linear-gradient(135deg, #f59e0b, #ca8a04)",
        description: "Improves the absorption of plant-based (non-heme) iron and strengthens blood vessel walls.",
        foods: [
            { name: "Citrus Fruits", emoji: "🍊", benefit: "Oranges and grapefruits enhance iron uptake." },
            { name: "Bell Peppers", emoji: "🫑", benefit: "Packed with more Vit C than most citrus." },
            { name: "Strawberries", emoji: "🍓", benefit: "Antioxidant-rich for overall blood health." },
            { name: "Broccoli", emoji: "🥦", benefit: "Provides Vitamin C and Vitamin K." }
        ]
    },
    {
        id: "blood-flow",
        title: "Circulation Enhancers",
        icon: <FiActivity />,
        gradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
        description: "Foods that promote vasodilation and improve blood circulation through natural nitrates and antioxidants.",
        foods: [
            { name: "Beets", emoji: "🍠", benefit: "High in nitrates, widens blood vessels naturally." },
            { name: "Garlic", emoji: "🧄", benefit: "Relaxes blood vessels and lowers pressure." },
            { name: "Fatty Fish", emoji: "🐟", benefit: "Omega-3s reduce inflammation and clotting." },
            { name: "Dark Chocolate", emoji: "🍫", benefit: "Flavanoids improve endothelial function." }
        ]
    },
    {
        id: "hydration",
        title: "Hydration & Plasma",
        icon: <FiDroplet />,
        gradient: "linear-gradient(135deg, #0ea5e9, #0284c7)",
        description: "Blood plasma is over 90% water. Staying hydrated is vital for proper blood volume and circulation.",
        foods: [
            { name: "Water", emoji: "💧", benefit: "The most important element for healthy plasma." },
            { name: "Watermelon", emoji: "🍉", benefit: "Hydrating and contains lycopene for circulation." },
            { name: "Cucumber", emoji: "🥒", benefit: "95% water, excellent for hydration." },
            { name: "Pomegranate", emoji: "🍎", benefit: "Improves blood flow and oxygenation." }
        ]
    }
];

const DietaryPage = () => {
    return (
        <div className="page-content dietary-page">
            {/* Hero Section */}
            <div className="card glass-card dietary-hero anim-fade-in-up">
                <div className="dietary-hero-bg"></div>
                <div className="dietary-hero-content">
                    <h2 className="dietary-hero-title">Nutrition for Optimal Blood Health</h2>
                    <p className="dietary-hero-subtitle">
                        Your blood is the river of life. What you eat directly impacts red blood cell production, circulation, and overall cardiovascular health. Explore our medically-curated food suggestions for a vital, flowing circulatory system.
                    </p>
                </div>
            </div>

            {/* Diet Categories Grid */}
            <div className="diet-grid">
                {dietCategories.map((category, index) => (
                    <div 
                        key={category.id} 
                        className={`card glass-card diet-category-card anim-fade-in-up anim-delay-${index + 1}`}
                    >
                        <div className="diet-card-header" style={{ background: category.gradient }}>
                            <div className="diet-header-icon">{category.icon}</div>
                            <h3 className="diet-header-title">{category.title}</h3>
                        </div>
                        <div className="diet-card-body">
                            <p className="diet-category-desc">{category.description}</p>
                            <div className="diet-food-list">
                                {category.foods.map((food, fIdx) => (
                                    <div key={fIdx} className="diet-food-item">
                                        <div className="diet-food-icon">{food.emoji}</div>
                                        <div className="diet-food-info">
                                            <div className="diet-food-name">{food.name}</div>
                                            <div className="diet-food-benefit">{food.benefit}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DietaryPage;
