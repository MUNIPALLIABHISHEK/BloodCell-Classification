/**
 * Personalized Dietary Recommendations for Blood Cell Conditions
 * Based on the classified blood cell type and clinical context
 */

const dietaryRecommendations = {
    neutrophil: {
        low: {
            condition: "Neutropenia (Low Neutrophil Count)",
            description: "Low neutrophils weaken your immune defense against bacteria. Nutrition plays a key role in supporting neutrophil production.",
            foods: [
                { name: "Lean Chicken & Turkey", emoji: "🍗", benefit: "Rich in protein and Vitamin B6, essential for WBC production" },
                { name: "Spinach & Kale", emoji: "🥬", benefit: "High in folate (Vitamin B9) which supports bone marrow cell division" },
                { name: "Citrus Fruits (Orange, Lemon)", emoji: "🍊", benefit: "Vitamin C boosts neutrophil function and immune response" },
                { name: "Garlic", emoji: "🧄", benefit: "Contains allicin — a natural immune-boosting compound" },
                { name: "Almonds & Sunflower Seeds", emoji: "🌰", benefit: "Rich in Vitamin E, a powerful antioxidant that supports WBC health" },
                { name: "Yogurt & Probiotics", emoji: "🥛", benefit: "Gut health is linked to immune cell production; probiotics enhance this" },
                { name: "Turmeric", emoji: "🫚", benefit: "Curcumin has anti-inflammatory properties that support immune recovery" },
                { name: "Eggs", emoji: "🥚", benefit: "Contain zinc and protein — both critical for immune cell synthesis" },
            ],
            avoid: ["Raw/undercooked meats", "Unpasteurized dairy", "Excessive alcohol", "Highly processed foods"],
            supplements: ["Vitamin B12", "Folate (B9)", "Vitamin C (500mg/day)", "Zinc"],
            lifestyle: ["Maintain proper hygiene to prevent infections", "Adequate sleep (7-9 hours)", "Moderate exercise — avoid overtraining"]
        },
        high: {
            condition: "Neutrophilia (Elevated Neutrophil Count)",
            description: "High neutrophils often indicate active infection, inflammation, or stress. Diet can help reduce inflammation.",
            foods: [
                { name: "Salmon & Fatty Fish", emoji: "🐟", benefit: "Omega-3 fatty acids reduce systemic inflammation" },
                { name: "Berries (Blueberry, Strawberry)", emoji: "🫐", benefit: "Rich in antioxidants that combat oxidative stress" },
                { name: "Leafy Greens", emoji: "🥬", benefit: "Anti-inflammatory compounds and essential micronutrients" },
                { name: "Walnuts", emoji: "🥜", benefit: "Alpha-linolenic acid (ALA) — a plant-based omega-3" },
                { name: "Green Tea", emoji: "🍵", benefit: "EGCG polyphenols have strong anti-inflammatory effects" },
                { name: "Olive Oil (Extra Virgin)", emoji: "🫒", benefit: "Oleocanthal acts similarly to ibuprofen in reducing inflammation" },
                { name: "Tomatoes", emoji: "🍅", benefit: "Lycopene is a potent anti-inflammatory antioxidant" },
                { name: "Ginger", emoji: "🫚", benefit: "Gingerols reduce inflammatory markers in the body" },
            ],
            avoid: ["Refined sugars and sodas", "Trans fats and fried foods", "Red meat in excess", "Processed meats (bacon, sausage)"],
            supplements: ["Omega-3 Fish Oil", "Vitamin D", "Curcumin (Turmeric extract)"],
            lifestyle: ["Stress management (meditation, yoga)", "Treat underlying infections promptly", "Stay hydrated"]
        }
    },
    lymphocyte: {
        low: {
            condition: "Lymphopenia (Low Lymphocyte Count)",
            description: "Low lymphocytes compromise adaptive immunity. Proper nutrition can help restore lymphocyte production.",
            foods: [
                { name: "Lean Red Meat (Beef)", emoji: "🥩", benefit: "Rich in zinc — essential for T-cell and B-cell development" },
                { name: "Pumpkin Seeds", emoji: "🎃", benefit: "One of the highest plant sources of zinc" },
                { name: "Sweet Potatoes", emoji: "🍠", benefit: "Beta-carotene converts to Vitamin A, crucial for lymphocyte function" },
                { name: "Mushrooms (Shiitake)", emoji: "🍄", benefit: "Beta-glucans stimulate lymphocyte production naturally" },
                { name: "Brazil Nuts", emoji: "🥜", benefit: "Selenium supports lymphocyte proliferation and function" },
                { name: "Bell Peppers", emoji: "🫑", benefit: "More Vitamin C per gram than oranges — boosts lymphocyte activity" },
                { name: "Lentils & Chickpeas", emoji: "🫘", benefit: "Iron and protein support bone marrow blood cell production" },
                { name: "Papaya", emoji: "🥭", benefit: "Vitamin C and papain enzyme support immune recovery" },
            ],
            avoid: ["Excessive caffeine", "Alcohol", "High-sugar processed foods", "Saturated fats"],
            supplements: ["Zinc (15-30mg/day)", "Vitamin A", "Selenium", "Vitamin D3"],
            lifestyle: ["Regular moderate exercise", "Stress reduction", "Adequate protein intake (0.8-1g per kg body weight)"]
        },
        high: {
            condition: "Lymphocytosis (Elevated Lymphocyte Count)",
            description: "High lymphocytes typically indicate viral infection or immune activation. Anti-inflammatory nutrition helps.",
            foods: [
                { name: "Turmeric Golden Milk", emoji: "🥛", benefit: "Curcumin modulates overactive immune responses" },
                { name: "Wild-caught Salmon", emoji: "🐟", benefit: "EPA/DHA omega-3s help regulate lymphocyte activity" },
                { name: "Dark Leafy Greens", emoji: "🥗", benefit: "Chlorophyll and magnesium calm immune hyperactivation" },
                { name: "Flaxseeds", emoji: "🌾", benefit: "Plant omega-3 (ALA) with immunomodulatory properties" },
                { name: "Chamomile Tea", emoji: "🍵", benefit: "Natural calming and anti-inflammatory properties" },
                { name: "Avocado", emoji: "🥑", benefit: "Healthy fats and glutathione support balanced immunity" },
                { name: "Bone Broth", emoji: "🍲", benefit: "Glycine and proline amino acids support gut-immune axis" },
                { name: "Pineapple", emoji: "🍍", benefit: "Bromelain enzyme modulates inflammatory immune responses" },
            ],
            avoid: ["Immune-boosting supplements (may worsen)", "Energy drinks", "Excess dairy", "Artificial sweeteners"],
            supplements: ["Vitamin D3 (for immune regulation)", "Magnesium", "Probiotics"],
            lifestyle: ["Rest during active viral infections", "Hydration (2-3L water daily)", "Avoid immune stimulants"]
        }
    },
    monocyte: {
        low: {
            condition: "Monocytopenia (Low Monocyte Count)",
            description: "Low monocytes reduce your body's ability to fight chronic infections and perform tissue repair.",
            foods: [
                { name: "Organ Meats (Liver)", emoji: "🥩", benefit: "Extremely rich in Vitamin B12, iron, and folate for monocyte production" },
                { name: "Oysters & Shellfish", emoji: "🦪", benefit: "Highest natural source of zinc — critical for monocyte function" },
                { name: "Fortified Cereals", emoji: "🥣", benefit: "B-vitamin complex supports bone marrow cell production" },
                { name: "Dark Chocolate (70%+)", emoji: "🍫", benefit: "Iron and flavonoids support immune cell development" },
                { name: "Beets", emoji: "🫒", benefit: "Nitrates improve blood flow to bone marrow" },
                { name: "Sardines", emoji: "🐟", benefit: "Vitamin D + omega-3 combo for immune support" },
                { name: "Red Kidney Beans", emoji: "🫘", benefit: "Iron, protein, and folate — key hematopoietic nutrients" },
                { name: "Pomegranate", emoji: "🍎", benefit: "Polyphenols enhance monocyte anti-inflammatory properties" },
            ],
            avoid: ["Alcohol (toxic to bone marrow)", "Excess sugar", "Low-protein diets", "Trans fats"],
            supplements: ["Vitamin B12", "Iron (if deficient)", "Copper", "Folate"],
            lifestyle: ["Regular blood tests to monitor levels", "Treat underlying cause with physician", "Balanced diet with adequate calories"]
        },
        high: {
            condition: "Monocytosis (Elevated Monocyte Count)",
            description: "Elevated monocytes suggest chronic inflammation, infection (TB), or autoimmune conditions.",
            foods: [
                { name: "Fatty Fish (Mackerel, Sardines)", emoji: "🐟", benefit: "Omega-3 fatty acids regulate inflammatory monocyte activity" },
                { name: "Broccoli & Cauliflower", emoji: "🥦", benefit: "Sulforaphane has potent anti-inflammatory effects" },
                { name: "Walnuts & Pecans", emoji: "🥜", benefit: "Polyphenols and omega-3s for inflammation control" },
                { name: "Extra Virgin Olive Oil", emoji: "🫒", benefit: "Oleocanthal — natural COX-2 inhibitor" },
                { name: "Tart Cherry Juice", emoji: "🍒", benefit: "Strong anti-inflammatory and antioxidant effects" },
                { name: "Whole Grains (Oats, Quinoa)", emoji: "🌾", benefit: "Fiber reduces inflammatory biomarkers" },
                { name: "Green Tea", emoji: "🍵", benefit: "Catechins modulate monocyte-driven inflammation" },
                { name: "Celery", emoji: "🥬", benefit: "Apigenin flavonoid reduces inflammatory cytokines" },
            ],
            avoid: ["Red meat in excess", "Refined carbohydrates", "Fried and fast food", "Excess alcohol"],
            supplements: ["Curcumin", "Omega-3 (EPA/DHA)", "Vitamin D3", "Resveratrol"],
            lifestyle: ["Anti-inflammatory diet pattern", "Regular cardio exercise", "Weight management"]
        }
    },
    eosinophil: {
        low: {
            condition: "Eosinopenia (Low Eosinophil Count)",
            description: "Low eosinophils are less clinically significant but may indicate acute stress or Cushing syndrome.",
            foods: [
                { name: "Balanced Whole Foods Diet", emoji: "🥗", benefit: "A varied diet ensures adequate micronutrients for all immune cells" },
                { name: "Probiotic-rich Kefir", emoji: "🥛", benefit: "Gut-immune axis health supports eosinophil homeostasis" },
                { name: "Vitamin C-rich Fruits", emoji: "🍊", benefit: "General immune support for all white blood cells" },
                { name: "Lean Proteins", emoji: "🍗", benefit: "Amino acids are building blocks for immune cell synthesis" },
                { name: "Fermented Vegetables", emoji: "🥒", benefit: "Prebiotics and probiotics for immune balance" },
                { name: "Nuts & Seeds Mix", emoji: "🌰", benefit: "Vitamin E, selenium, and zinc for immune function" },
            ],
            avoid: ["Extended fasting without medical supervision", "Excessive corticosteroid use (consult doctor)", "High-stress lifestyle"],
            supplements: ["Multivitamin", "Vitamin C", "Adaptogenic herbs (Ashwagandha — for stress)"],
            lifestyle: ["Stress management is key", "Regular physical activity", "Adequate sleep"]
        },
        high: {
            condition: "Eosinophilia (Elevated Eosinophil Count)",
            description: "High eosinophils are commonly associated with allergies, parasitic infections, and asthma. Dietary management focuses on reducing allergenic triggers.",
            foods: [
                { name: "Anti-allergenic Quercetin Foods (Onions)", emoji: "🧅", benefit: "Quercetin stabilizes mast cells and reduces histamine release" },
                { name: "Omega-3 Rich Fish", emoji: "🐟", benefit: "EPA competes with arachidonic acid, reducing eosinophil activation" },
                { name: "Pineapple", emoji: "🍍", benefit: "Bromelain has anti-allergic and anti-eosinophilic properties" },
                { name: "Local Honey", emoji: "🍯", benefit: "May help desensitize to local pollen allergens" },
                { name: "Stinging Nettle Tea", emoji: "🍵", benefit: "Natural antihistamine that may reduce eosinophil activation" },
                { name: "Apples", emoji: "🍎", benefit: "Rich in quercetin with natural antihistamine properties" },
                { name: "Sweet Potatoes", emoji: "🍠", benefit: "Vitamin A supports mucosal barrier immunity" },
                { name: "Ginger", emoji: "🫚", benefit: "Anti-inflammatory and anti-allergic properties" },
            ],
            avoid: ["Known food allergens (dairy, gluten, soy — test individually)", "Processed foods with additives", "Excess histamine foods (aged cheese, wine)", "Shellfish if allergic"],
            supplements: ["Quercetin (500-1000mg/day)", "Vitamin C (natural antihistamine)", "Probiotics (L. rhamnosus)", "Butterbur extract"],
            lifestyle: ["Identify and eliminate allergens", "HEPA air filter in home", "Allergy testing recommended", "Nasal irrigation"]
        }
    },
    basophil: {
        low: {
            condition: "Basopenia (Low Basophil Count)",
            description: "Low basophils are rarely clinically significant on their own. General immune-supportive nutrition is recommended.",
            foods: [
                { name: "Well-balanced Mixed Diet", emoji: "🍽️", benefit: "Diverse nutrition supports overall immune homeostasis" },
                { name: "Iron-rich Foods (Spinach, Lentils)", emoji: "🥬", benefit: "Iron is essential for all blood cell production in bone marrow" },
                { name: "Vitamin B6 Foods (Chickpeas, Potatoes)", emoji: "🫘", benefit: "B6 is involved in immune cell metabolism" },
                { name: "Copper-rich Foods (Cashews, Cocoa)", emoji: "🌰", benefit: "Copper is needed for proper immune cell development" },
                { name: "Folate Foods (Asparagus, Avocado)", emoji: "🥑", benefit: "Folate supports DNA synthesis in rapidly dividing immune cells" },
                { name: "Zinc Foods (Pumpkin Seeds, Beef)", emoji: "🎃", benefit: "Zinc is critical for immune cell maturation" },
            ],
            avoid: ["Chronic steroid use without monitoring", "Extreme dieting", "Prolonged stress"],
            supplements: ["B-complex vitamins", "Iron (if deficient)", "Zinc"],
            lifestyle: ["Regular health checkups", "Balanced diet maintenance", "Stress management"]
        },
        high: {
            condition: "Basophilia (Elevated Basophil Count)",
            description: "High basophils may indicate CML, allergic reactions, or hypothyroidism. Anti-inflammatory and anti-allergenic nutrition helps.",
            foods: [
                { name: "Omega-3 Fatty Fish", emoji: "🐟", benefit: "Reduces inflammatory mediator release from basophils" },
                { name: "Quercetin-rich Foods (Capers, Red Onion)", emoji: "🧅", benefit: "Inhibits basophil degranulation and histamine release" },
                { name: "Vitamin C Fruits (Kiwi, Guava)", emoji: "🥝", benefit: "Reduces histamine levels in the blood" },
                { name: "Turmeric", emoji: "🫚", benefit: "Curcumin inhibits basophil activation pathways" },
                { name: "Cruciferous Vegetables", emoji: "🥦", benefit: "Indole-3-carbinol supports detoxification and reduces inflammation" },
                { name: "Green Tea", emoji: "🍵", benefit: "EGCG inhibits histamine release" },
                { name: "Probiotics (Kimchi, Sauerkraut)", emoji: "🥒", benefit: "Gut health modulates systemic immune responses" },
                { name: "Magnesium Foods (Dark Chocolate, Spinach)", emoji: "🍫", benefit: "Magnesium stabilizes mast cells and basophils" },
            ],
            avoid: ["High-histamine foods (fermented cheese, wine, smoked fish)", "Known allergens", "Excess refined sugar", "Artificial colorings and preservatives"],
            supplements: ["Quercetin", "Vitamin C", "Magnesium", "DAO enzyme (for histamine intolerance)"],
            lifestyle: ["Thyroid function testing", "Hematologist consultation if persistent", "Low-histamine diet"]
        }
    }
};

/**
 * Get personalized dietary recommendations based on prediction result
 * @param {string} cellType - The predicted cell type (e.g., 'neutrophil', 'lymphocyte')
 * @param {string} context - 'low' or 'high' (default: 'general' which shows both)
 * @returns {object} Dietary recommendation data
 */
export const getDietaryRecommendation = (cellType, context = 'general') => {
    const normalizedType = cellType?.toLowerCase()?.trim();
    const data = dietaryRecommendations[normalizedType];
    
    if (!data) return null;
    
    if (context === 'low') return data.low;
    if (context === 'high') return data.high;
    
    // Return both for general context
    return { low: data.low, high: data.high };
};

/**
 * Get a brief dietary tip for a cell type (used in prediction results)
 */
export const getQuickDietaryTip = (cellType) => {
    const normalizedType = cellType?.toLowerCase()?.trim();
    const tips = {
        neutrophil: "Boost with Vitamin C (citrus), zinc (seeds), and lean proteins. Avoid raw/undercooked foods.",
        lymphocyte: "Support with zinc-rich foods (pumpkin seeds, meat), mushrooms, and bell peppers.",
        monocyte: "Include iron-rich foods (lentils, spinach), B12 (eggs, fish), and organ meats.",
        eosinophil: "Focus on omega-3 fish, quercetin foods (onions, apples), and anti-allergenic diet.",
        basophil: "Include omega-3 fatty fish, quercetin-rich foods, and Vitamin C for balance."
    };
    return tips[normalizedType] || "Maintain a balanced diet rich in fruits, vegetables, lean proteins, and whole grains.";
};

export default dietaryRecommendations;
