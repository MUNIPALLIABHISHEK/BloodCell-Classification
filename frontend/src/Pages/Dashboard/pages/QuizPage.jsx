import React, { useState, useEffect, useCallback } from "react";

const quizQuestions = [
    {
        question: "Which blood cell type is the most abundant white blood cell in the human body?",
        options: ["Lymphocyte", "Monocyte", "Neutrophil", "Eosinophil"],
        correct: 2,
        explanation: "Neutrophils make up 40-70% of all white blood cells and are the first responders to bacterial infections."
    },
    {
        question: "What gives red blood cells their characteristic red color?",
        options: ["Iron oxide", "Hemoglobin", "Ferritin", "Bilirubin"],
        correct: 1,
        explanation: "Hemoglobin is an iron-containing protein that binds oxygen and gives RBCs their red color."
    },
    {
        question: "Which cell type is responsible for producing antibodies?",
        options: ["T-cells", "B-cells", "Neutrophils", "Basophils"],
        correct: 1,
        explanation: "B-lymphocytes (B-cells) differentiate into plasma cells that produce antibodies for humoral immunity."
    },
    {
        question: "How long does a typical red blood cell live in circulation?",
        options: ["24 hours", "7 days", "120 days", "1 year"],
        correct: 2,
        explanation: "RBCs have a lifespan of approximately 120 days before being recycled by the spleen."
    },
    {
        question: "Which blood cell type releases histamine during allergic reactions?",
        options: ["Eosinophil", "Basophil", "Neutrophil", "Monocyte"],
        correct: 1,
        explanation: "Basophils release histamine and heparin, playing a key role in allergic and inflammatory responses."
    },
    {
        question: "What is the normal total WBC count range in a healthy adult?",
        options: ["500-1,000 /µL", "4,500-11,000 /µL", "50,000-100,000 /µL", "1,000,000-2,000,000 /µL"],
        correct: 1,
        explanation: "A healthy adult typically has 4,500-11,000 white blood cells per microliter of blood."
    },
    {
        question: "Which blood component is primarily responsible for clotting?",
        options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
        correct: 2,
        explanation: "Platelets (thrombocytes) aggregate at injury sites and form clots to stop bleeding."
    },
    {
        question: "Monocytes differentiate into which type of cell when they enter tissues?",
        options: ["Neutrophils", "Macrophages", "Basophils", "Plasma cells"],
        correct: 1,
        explanation: "Monocytes migrate into tissues and differentiate into macrophages, which phagocytose pathogens and debris."
    },
    {
        question: "What percentage of blood volume does plasma typically constitute?",
        options: ["25%", "45%", "55%", "75%"],
        correct: 2,
        explanation: "Plasma makes up about 55% of total blood volume and consists mostly of water, proteins, and electrolytes."
    },
    {
        question: "Which condition is characterized by an abnormally high number of white blood cells?",
        options: ["Anemia", "Leukocytosis", "Thrombocytopenia", "Polycythemia"],
        correct: 1,
        explanation: "Leukocytosis is an elevated WBC count, often indicating infection, inflammation, or leukemia."
    },
    {
        question: "Eosinophils are particularly effective against which type of pathogen?",
        options: ["Bacteria", "Viruses", "Parasites", "Fungi"],
        correct: 2,
        explanation: "Eosinophils release cytotoxic granules that are especially effective at killing parasitic organisms."
    },
    {
        question: "Where are most blood cells produced in an adult human?",
        options: ["Liver", "Spleen", "Bone marrow", "Thymus"],
        correct: 2,
        explanation: "The bone marrow is the primary site of hematopoiesis (blood cell production) in adults."
    },
    {
        question: "Which vitamin is essential for proper blood clotting?",
        options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
        correct: 3,
        explanation: "Vitamin K is required for the synthesis of clotting factors II, VII, IX, and X in the liver."
    },
    {
        question: "What is the approximate diameter of a red blood cell?",
        options: ["2-3 µm", "7-8 µm", "15-20 µm", "30-40 µm"],
        correct: 1,
        explanation: "RBCs are biconcave discs approximately 7-8 micrometers in diameter."
    },
    {
        question: "Which type of anemia is caused by Vitamin B12 deficiency?",
        options: ["Iron-deficiency anemia", "Sickle cell anemia", "Megaloblastic anemia", "Aplastic anemia"],
        correct: 2,
        explanation: "Vitamin B12 deficiency leads to megaloblastic anemia, characterized by abnormally large, immature red blood cells."
    }
];

const ranks = [
    { min: 0, max: 3, title: "Plasma Rookie", emoji: "💧", color: "#60a5fa" },
    { min: 4, max: 6, title: "Cell Cadet", emoji: "🔬", color: "#f59e0b" },
    { min: 7, max: 9, title: "Platelet Pro", emoji: "🩸", color: "#ef4444" },
    { min: 10, max: 12, title: "Hemoglobin Hero", emoji: "🦸", color: "#be123c" },
    { min: 13, max: 15, title: "Blood Cell Master", emoji: "👑", color: "#9f1239" }
];

const QuizPage = () => {
    const [gameState, setGameState] = useState("intro"); // intro, playing, review, results
    const [currentQ, setCurrentQ] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [answers, setAnswers] = useState([]);
    const [score, setScore] = useState(0);
    const [timer, setTimer] = useState(15);
    const [timerActive, setTimerActive] = useState(false);

    // Timer countdown
    useEffect(() => {
        if (!timerActive || timer <= 0) return;
        const interval = setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    handleTimeUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [timerActive, timer]);

    const handleTimeUp = useCallback(() => {
        setTimerActive(false);
        setSelectedAnswer(-1); // -1 means timed out
        setShowExplanation(true);
        setAnswers(prev => [...prev, { question: currentQ, answer: -1, correct: false }]);
    }, [currentQ]);

    const startQuiz = () => {
        setGameState("playing");
        setCurrentQ(0);
        setSelectedAnswer(null);
        setShowExplanation(false);
        setAnswers([]);
        setScore(0);
        setTimer(15);
        setTimerActive(true);
    };

    const handleAnswer = (index) => {
        if (selectedAnswer !== null) return;
        setTimerActive(false);
        setSelectedAnswer(index);
        setShowExplanation(true);
        const isCorrect = index === quizQuestions[currentQ].correct;
        if (isCorrect) setScore(prev => prev + 1);
        setAnswers(prev => [...prev, { question: currentQ, answer: index, correct: isCorrect }]);

        // Save badge progress
        try {
            const badges = JSON.parse(localStorage.getItem("hemovision_badges") || "{}");
            if (!badges.quiz_taken) {
                badges.quiz_taken = { unlocked: true, date: new Date().toISOString() };
            }
            if (isCorrect && score + 1 >= 12) {
                badges.blood_expert = { unlocked: true, date: new Date().toISOString() };
            }
            localStorage.setItem("hemovision_badges", JSON.stringify(badges));
        } catch {}
    };

    const nextQuestion = () => {
        if (currentQ + 1 >= quizQuestions.length) {
            setGameState("results");
        } else {
            setCurrentQ(prev => prev + 1);
            setSelectedAnswer(null);
            setShowExplanation(false);
            setTimer(15);
            setTimerActive(true);
        }
    };

    const getRank = () => ranks.find(r => score >= r.min && score <= r.max) || ranks[0];
    const progress = ((currentQ + (selectedAnswer !== null ? 1 : 0)) / quizQuestions.length) * 100;

    // --- INTRO SCREEN ---
    if (gameState === "intro") {
        return (
            <div className="page-content quiz-page">
                <div className="card glass-card quiz-intro anim-fade-in-up">
                    <div className="quiz-intro-bg"></div>
                    <div className="quiz-intro-content">
                        <div className="quiz-intro-emoji">🩸</div>
                        <h2 className="quiz-intro-title">Blood Health Quiz</h2>
                        <p className="quiz-intro-desc">
                            Test your knowledge about blood cells, hematology, and blood health! 
                            Answer 15 questions to earn your rank among blood cell experts.
                        </p>
                        <div className="quiz-intro-stats">
                            <div className="quiz-stat">
                                <span className="quiz-stat-value">15</span>
                                <span className="quiz-stat-label">Questions</span>
                            </div>
                            <div className="quiz-stat">
                                <span className="quiz-stat-value">15s</span>
                                <span className="quiz-stat-label">Per Question</span>
                            </div>
                            <div className="quiz-stat">
                                <span className="quiz-stat-value">5</span>
                                <span className="quiz-stat-label">Ranks</span>
                            </div>
                        </div>
                        <button className="btn btn-primary quiz-start-btn" onClick={startQuiz}>
                            🔬 Start Quiz
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // --- RESULTS SCREEN ---
    if (gameState === "results") {
        const rank = getRank();
        return (
            <div className="page-content quiz-page">
                <div className="card glass-card quiz-results anim-fade-in-up">
                    <div className="quiz-results-header" style={{ background: `linear-gradient(135deg, ${rank.color}, #450a0a)` }}>
                        <div className="quiz-rank-emoji">{rank.emoji}</div>
                        <h2 className="quiz-rank-title">{rank.title}</h2>
                        <p className="quiz-rank-score">{score} / {quizQuestions.length} correct</p>
                    </div>
                    <div className="quiz-results-body">
                        <div className="quiz-results-breakdown">
                            {answers.map((a, i) => (
                                <div key={i} className={`quiz-result-item ${a.correct ? 'correct' : 'wrong'}`}>
                                    <span className="quiz-result-num">Q{i + 1}</span>
                                    <span className="quiz-result-icon">{a.correct ? '✅' : a.answer === -1 ? '⏰' : '❌'}</span>
                                    <span className="quiz-result-text">{quizQuestions[i].question.substring(0, 50)}...</span>
                                </div>
                            ))}
                        </div>
                        <div className="quiz-results-actions">
                            <button className="btn btn-primary" onClick={startQuiz}>🔄 Retake Quiz</button>
                            <button className="btn btn-secondary" onClick={() => setGameState("intro")}>🏠 Back to Intro</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // --- PLAYING SCREEN ---
    const q = quizQuestions[currentQ];
    return (
        <div className="page-content quiz-page">
            {/* Progress bar */}
            <div className="quiz-progress-track">
                <div className="quiz-progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="quiz-meta">
                <span className="quiz-question-num">Question {currentQ + 1}/{quizQuestions.length}</span>
                <span className={`quiz-timer ${timer <= 5 ? 'urgent' : ''}`}>
                    ⏱️ {timer}s
                </span>
            </div>

            {/* Question card */}
            <div className="card glass-card quiz-question-card anim-fade-in-up" key={currentQ}>
                <h3 className="quiz-question-text">{q.question}</h3>
                <div className="quiz-options">
                    {q.options.map((opt, i) => {
                        let cls = "quiz-option";
                        if (selectedAnswer !== null) {
                            if (i === q.correct) cls += " correct";
                            else if (i === selectedAnswer && i !== q.correct) cls += " wrong";
                        }
                        return (
                            <button
                                key={i}
                                className={cls}
                                onClick={() => handleAnswer(i)}
                                disabled={selectedAnswer !== null}
                            >
                                <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                                <span className="quiz-option-text">{opt}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                {showExplanation && (
                    <div className="quiz-explanation anim-fade-in-up">
                        <div className={`quiz-explanation-badge ${selectedAnswer === q.correct ? 'correct' : 'wrong'}`}>
                            {selectedAnswer === q.correct ? '✅ Correct!' : selectedAnswer === -1 ? '⏰ Time\'s up!' : '❌ Incorrect'}
                        </div>
                        <p>{q.explanation}</p>
                        <button className="btn btn-primary btn-small" onClick={nextQuestion}>
                            {currentQ + 1 >= quizQuestions.length ? '📊 See Results' : '➡️ Next Question'}
                        </button>
                    </div>
                )}
            </div>

            {/* Score tracker */}
            <div className="quiz-score-tracker">
                <span>Score: <strong>{score}</strong></span>
            </div>
        </div>
    );
};

export default QuizPage;
