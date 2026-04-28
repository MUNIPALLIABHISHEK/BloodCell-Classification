import React, { useState, useEffect, useCallback } from 'react';

// Using mock representations or emojis since we don't have a dedicated dataset of high-res images in the frontend bundle.
// In a real app, these would be URLs to sample images. We'll simulate it with CSS art and descriptions.
const cellDeck = [
    { type: 'Neutrophil', emoji: '🔵', desc: 'Multi-lobed nucleus, pale granules' },
    { type: 'Lymphocyte', emoji: '🟣', desc: 'Large round nucleus, thin cytoplasm' },
    { type: 'Monocyte', emoji: '🟤', desc: 'Kidney-shaped nucleus, largest cell' },
    { type: 'Eosinophil', emoji: '🟠', desc: 'Bi-lobed nucleus, bright red/orange granules' },
    { type: 'Basophil', emoji: '⚫', desc: 'Dark purple granules hiding the nucleus' }
];

const CellSorterGamePage = () => {
    const [gameState, setGameState] = useState('start'); // start, playing, gameover
    const [timeLeft, setTimeLeft] = useState(60);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [highScore, setHighScore] = useState(0);
    
    const [currentCell, setCurrentCell] = useState(null);
    const [feedback, setFeedback] = useState(null); // 'correct' or 'wrong'

    useEffect(() => {
        const saved = localStorage.getItem('hemovision_sorter_score');
        if (saved) setHighScore(parseInt(saved, 10));
    }, []);

    // Timer logic
    useEffect(() => {
        if (gameState !== 'playing' || timeLeft <= 0) return;
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [gameState, timeLeft]);

    // End game if time runs out
    useEffect(() => {
        if (timeLeft === 0 && gameState === 'playing') {
            endGame();
        }
    }, [timeLeft, gameState]);

    const startGame = () => {
        setGameState('playing');
        setTimeLeft(60);
        setScore(0);
        setCombo(0);
        setFeedback(null);
        nextCell();
    };

    const endGame = () => {
        setGameState('gameover');
        if (score > highScore) {
            setHighScore(score);
            localStorage.setItem('hemovision_sorter_score', score.toString());
        }
    };

    const nextCell = () => {
        const random = cellDeck[Math.floor(Math.random() * cellDeck.length)];
        setCurrentCell(random);
    };

    const handleGuess = (guessedType) => {
        if (gameState !== 'playing') return;

        if (guessedType === currentCell.type) {
            // Correct
            const points = 10 + (combo * 2);
            setScore(prev => prev + points);
            setCombo(prev => prev + 1);
            setFeedback('correct');
        } else {
            // Wrong
            setCombo(0);
            setFeedback('wrong');
        }

        // Flash feedback then next card
        setTimeout(() => {
            setFeedback(null);
            nextCell();
        }, 300);
    };

    // Keyboard support
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (gameState !== 'playing') return;
            switch(e.key) {
                case '1': handleGuess('Neutrophil'); break;
                case '2': handleGuess('Lymphocyte'); break;
                case '3': handleGuess('Monocyte'); break;
                case '4': handleGuess('Eosinophil'); break;
                case '5': handleGuess('Basophil'); break;
                default: break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameState, currentCell, combo]); // Add deps so handleGuess closure is fresh

    return (
        <div className="page-content game-page">
            <div className="game-layout anim-fade-in-up">
                
                <div className="game-header">
                    <h2>🃏 Cell Sorter Rush</h2>
                    <div className="game-stats">
                        <div className={`stat-box timer ${timeLeft <= 10 ? 'urgent' : ''}`}>⏱️ <strong>{timeLeft}s</strong></div>
                        <div className="stat-box">Score: <strong>{score}</strong></div>
                    </div>
                </div>

                <div className="card glass-card sorter-container">
                    
                    {gameState === 'start' && (
                        <div className="game-overlay">
                            <span className="overlay-icon">⚡</span>
                            <h3>Train Your AI Eyes!</h3>
                            <p>You have 60 seconds. An image (simulated) of a cell will appear. Rapidly sort it into the correct category using the buttons or hotkeys (1-5). Build your combo for massive points!</p>
                            <button className="btn btn-primary" onClick={startGame}>Start 60s Rush</button>
                            <p className="mt-4 text-muted">High Score: {highScore}</p>
                        </div>
                    )}

                    {gameState === 'gameover' && (
                        <div className="game-overlay gameover">
                            <span className="overlay-icon">⏱️</span>
                            <h3>Time's Up!</h3>
                            <p>Final Score: {score}</p>
                            {score > highScore && <p className="new-high-score">🎉 New High Score! 🎉</p>}
                            <button className="btn btn-primary" onClick={startGame}>Play Again</button>
                        </div>
                    )}

                    {gameState === 'playing' && currentCell && (
                        <div className={`sorter-play-area ${feedback ? feedback : ''}`}>
                            
                            <div className="combo-meter">
                                {combo > 2 && <span className="anim-pulse">🔥 Combo x{combo}</span>}
                            </div>

                            <div className="sorter-card anim-scale-in">
                                <div className="sorter-card-emoji">{currentCell.emoji}</div>
                                <div className="sorter-card-desc">"{currentCell.desc}"</div>
                            </div>

                            <div className="sorter-controls">
                                <button className="sort-btn" onClick={() => handleGuess('Neutrophil')}>
                                    <span className="hotkey">1</span> Neutrophil
                                </button>
                                <button className="sort-btn" onClick={() => handleGuess('Lymphocyte')}>
                                    <span className="hotkey">2</span> Lymphocyte
                                </button>
                                <button className="sort-btn" onClick={() => handleGuess('Monocyte')}>
                                    <span className="hotkey">3</span> Monocyte
                                </button>
                                <button className="sort-btn" onClick={() => handleGuess('Eosinophil')}>
                                    <span className="hotkey">4</span> Eosinophil
                                </button>
                                <button className="sort-btn" onClick={() => handleGuess('Basophil')}>
                                    <span className="hotkey">5</span> Basophil
                                </button>
                            </div>

                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default CellSorterGamePage;
