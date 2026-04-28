import React, { useRef, useEffect, useState, useCallback } from 'react';

const MacrophageGamePage = () => {
    const canvasRef = useRef(null);
    const [gameState, setGameState] = useState('start'); // start, playing, gameover
    const [score, setScore] = useState(0);
    const [infection, setInfection] = useState(0);
    const [highScore, setHighScore] = useState(0);

    // Mouse tracking for player movement
    const mousePos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Load high score
        const saved = localStorage.getItem('hemovision_macro_score');
        if (saved) setHighScore(parseInt(saved, 10));
    }, []);

    const startGame = () => {
        setGameState('playing');
        setScore(0);
        setInfection(0);
    };

    const endGame = useCallback((finalScore) => {
        setGameState('gameover');
        if (finalScore > highScore) {
            setHighScore(finalScore);
            localStorage.setItem('hemovision_macro_score', finalScore.toString());
        }
    }, [highScore]);

    useEffect(() => {
        if (gameState !== 'playing') return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;

        // Container bounds
        let width = canvas.parentElement.clientWidth;
        let height = 500;
        canvas.width = width;
        canvas.height = height;

        // Resize handler
        const handleResize = () => {
            width = canvas.parentElement.clientWidth;
            canvas.width = width;
        };
        window.addEventListener('resize', handleResize);

        // Player (Macrophage)
        const player = {
            x: width / 2,
            y: height - 100,
            radius: 30,
            speed: 0.1, // LERP factor
            color: 'rgba(255, 255, 255, 0.8)',
            pulsate: 0
        };

        // Entities arrays
        let pathogens = [];
        let particles = [];
        
        let frames = 0;
        let currentInfection = 0;
        let currentScore = 0;

        // Spawner configuration
        let spawnRate = 60; // Spawn every X frames
        let baseSpeed = 1.5;

        // Classes
        class Pathogen {
            constructor() {
                this.radius = 10 + Math.random() * 8;
                this.x = this.radius + Math.random() * (width - this.radius * 2);
                this.y = -this.radius;
                this.speed = baseSpeed + Math.random() * 1.5;
                this.color = '#22c55e'; // Toxic green
                this.wobble = Math.random() * Math.PI * 2;
            }
            update() {
                this.y += this.speed;
                this.wobble += 0.1;
                this.x += Math.sin(this.wobble) * 2;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.strokeStyle = '#15803d';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        }

        class Particle {
            constructor(x, y, color) {
                this.x = x;
                this.y = y;
                this.vx = (Math.random() - 0.5) * 6;
                this.vy = (Math.random() - 0.5) * 6;
                this.life = 1;
                this.color = color;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.life -= 0.05;
            }
            draw() {
                ctx.globalAlpha = Math.max(0, this.life);
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        // Mouse handlers attached to canvas
        const getMousePos = (e) => {
            const rect = canvas.getBoundingClientRect();
            mousePos.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        };
        canvas.addEventListener('mousemove', getMousePos);
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            mousePos.current = {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };
        }, { passive: false });

        // Initialize mouse in center
        mousePos.current = { x: width / 2, y: height - 100 };

        // Render Loop
        const loop = () => {
            ctx.clearRect(0, 0, width, height);
            frames++;

            // Difficulty ramping
            if (frames % 600 === 0) { // Every 10 seconds
                spawnRate = Math.max(15, spawnRate - 5);
                baseSpeed += 0.2;
            }

            // Spawn pathogens
            if (frames % spawnRate === 0) {
                pathogens.push(new Pathogen());
            }

            // Update Player (LERP to mouse pos)
            player.x += (mousePos.current.x - player.x) * player.speed;
            player.y += (mousePos.current.y - player.y) * player.speed;
            
            // Keep player in bounds
            player.x = Math.max(player.radius, Math.min(width - player.radius, player.x));
            player.y = Math.max(player.radius, Math.min(height - player.radius, player.y));

            // Pulsate
            player.pulsate += 0.1;
            const drawRadius = player.radius + Math.sin(player.pulsate) * 3;

            // Update & Draw Pathogens
            for (let i = pathogens.length - 1; i >= 0; i--) {
                const p = pathogens[i];
                p.update();
                p.draw();

                // Collision with player
                const dist = Math.hypot(player.x - p.x, player.y - p.y);
                if (dist < player.radius + p.radius) {
                    // Eat pathogen
                    for(let k=0; k<10; k++) particles.push(new Particle(p.x, p.y, p.color));
                    pathogens.splice(i, 1);
                    currentScore += 10;
                    setScore(currentScore);
                    
                    // Slightly increase size temporarily to simulate eating
                    player.radius = Math.min(60, player.radius + 1);
                    continue;
                }

                // Missed pathogen
                if (p.y > height + p.radius) {
                    pathogens.splice(i, 1);
                    currentInfection += 5;
                    setInfection(currentInfection);
                    
                    // Screen flash red effect
                    ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
                    ctx.fillRect(0, 0, width, height);

                    if (currentInfection >= 100) {
                        cancelAnimationFrame(animationId);
                        endGame(currentScore);
                        return;
                    }
                }
            }

            // Shrink player back to normal slowly
            if (player.radius > 30) player.radius -= 0.05;

            // Draw Player (Macrophage)
            ctx.beginPath();
            ctx.arc(player.x, player.y, drawRadius, 0, Math.PI * 2);
            ctx.fillStyle = player.color;
            ctx.fill();
            
            // Draw pseudopods (wavy edge)
            ctx.beginPath();
            for(let a=0; a<Math.PI*2; a+=0.5) {
                const r = drawRadius + Math.sin(a * 4 + frames * 0.05) * 5;
                const px = player.x + Math.cos(a) * r;
                const py = player.y + Math.sin(a) * r;
                if(a===0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.fill();

            // Nucleus
            ctx.beginPath();
            ctx.arc(player.x, player.y, drawRadius * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(100, 100, 255, 0.8)';
            ctx.fill();

            // Particles
            for(let i = particles.length - 1; i >= 0; i--) {
                const pt = particles[i];
                pt.update();
                pt.draw();
                if(pt.life <= 0) particles.splice(i, 1);
            }

            // Infection Bar background rendering
            const ibHeight = 10;
            ctx.fillStyle = '#333';
            ctx.fillRect(0, height - ibHeight, width, ibHeight);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(0, height - ibHeight, width * (currentInfection / 100), ibHeight);

            animationId = requestAnimationFrame(loop);
        };

        animationId = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener('resize', handleResize);
            canvas.removeEventListener('mousemove', getMousePos);
            cancelAnimationFrame(animationId);
        };
    }, [gameState, endGame]);

    return (
        <div className="page-content game-page">
            <div className="game-layout anim-fade-in-up">
                
                <div className="game-header">
                    <h2>🦠 Macrophage Mayhem</h2>
                    <div className="game-stats">
                        <div className="stat-box">Score: <strong>{score}</strong></div>
                        <div className="stat-box">High Score: <strong>{highScore}</strong></div>
                    </div>
                </div>

                <div className="card glass-card canvas-container">
                    
                    {gameState === 'start' && (
                        <div className="game-overlay">
                            <span className="overlay-icon">🛡️</span>
                            <h3>Protect the Bloodstream!</h3>
                            <p>You are a powerful Macrophage. Move your mouse to hunt down and perform phagocytosis on the invasive green pathogens before they bypass your defenses.</p>
                            <button className="btn btn-primary" onClick={startGame}>Start Defense</button>
                        </div>
                    )}

                    {gameState === 'gameover' && (
                        <div className="game-overlay gameover">
                            <span className="overlay-icon">💀</span>
                            <h3>Infection Critical!</h3>
                            <p>Final Score: {score}</p>
                            <button className="btn btn-primary" onClick={startGame}>Play Again</button>
                        </div>
                    )}

                    <canvas ref={canvasRef} className={`game-canvas ${gameState !== 'playing' ? 'blur' : ''}`}></canvas>
                    
                    {gameState === 'playing' && (
                        <div className="infection-meter-ui">
                            <span>Infection Level</span>
                            <strong>{infection}%</strong>
                        </div>
                    )}
                </div>

                <div className="game-lore card glass-card">
                    <h4>📖 The Science</h4>
                    <p>Macrophages are large, specialized cells that recognize, engulf, and destroy target cells. The term means "big eater" in Greek. They patrol for potential pathogens and essentially "eat" them through a process called <strong>phagocytosis</strong>.</p>
                </div>
            </div>
        </div>
    );
};

export default MacrophageGamePage;
