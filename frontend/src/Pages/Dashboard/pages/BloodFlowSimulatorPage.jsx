import React, { useRef, useEffect, useState } from 'react';

const BloodFlowSimulatorPage = () => {
    const canvasRef = useRef(null);
    const [hydration, setHydration] = useState(50); // 0-100 (affects flow speed and cell clumping)
    const [iron, setIron] = useState(50); // 0-100 (affects cell color/health)
    const [plaque, setPlaque] = useState(20); // 0-100 (affects vessel width)
    const [heartRate, setHeartRate] = useState(70); // 40-180 bpm (affects pulsation)

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Canvas sizing
        const updateSize = () => {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = 400; // Fixed height
        };
        updateSize();
        window.addEventListener('resize', updateSize);

        // Simulation parameters derived from state
        const numCells = 150;
        const baseSpeedX = 1 + (hydration / 100) * 4; // Faster if hydrated
        let pulsePhase = 0;

        // Particle Class
        class Cell {
            constructor() {
                this.x = Math.random() * canvas.width;
                // Distribute Y based on plaque (plaque narrows the vessel)
                const margin = (plaque / 100) * (canvas.height / 2.5);
                this.y = margin + Math.random() * (canvas.height - 2 * margin);
                this.size = 6 + Math.random() * 4;
                this.speedX = baseSpeedX + Math.random() * 2;
                this.speedY = (Math.random() - 0.5) * 1.5;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotSpeed = (Math.random() - 0.5) * 0.1;
            }

            update(currentBaseSpeed, margin, pulseFactor) {
                // Determine health color based on iron
                const isHealthy = Math.random() * 100 < iron;
                this.color = isHealthy 
                    ? `rgba(239, 68, 68, ${0.7 + Math.random() * 0.3})` // Bright red
                    : `rgba(180, 50, 50, ${0.4 + Math.random() * 0.4})`; // Dull/pale red

                // Clumping effect based on low hydration
                const clumping = 1 - (hydration / 100);
                this.speedX = currentBaseSpeed + Math.random() * 2 - clumping * 1.5; 
                this.speedX = Math.max(0.5, this.speedX); // Ensure it doesn't go backwards
                
                // Pulsation effect
                this.x += this.speedX * pulseFactor;
                this.y += this.speedY;
                this.rotation += this.rotSpeed;

                // Bounce off vessel walls (affected by plaque)
                if (this.y < margin + this.size || this.y > canvas.height - margin - this.size) {
                    this.speedY *= -1;
                    // Add turbulence if high plaque
                    if (plaque > 50) this.speedY += (Math.random() - 0.5) * 2;
                }

                // Wrap around X
                if (this.x > canvas.width + this.size * 2) {
                    this.x = -this.size * 2;
                    this.y = margin + Math.random() * (canvas.height - 2 * margin);
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                
                // Draw biconcave RBC effect
                ctx.beginPath();
                ctx.arc(0, 0, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                
                // Inner indent
                ctx.beginPath();
                ctx.arc(0, 0, this.size * 0.5, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0,0,0,0.15)';
                ctx.fill();

                ctx.restore();
            }
        }

        // Initialize cells
        const cells = Array.from({ length: numCells }, () => new Cell());

        // Render loop
        const render = () => {
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw Vessel Walls (Plaque effect)
            const margin = (plaque / 100) * (canvas.height / 2.5);
            ctx.fillStyle = 'rgba(239, 68, 68, 0.1)';
            ctx.fillRect(0, margin, canvas.width, canvas.height - 2 * margin);
            
            // Draw Plaque
            if (plaque > 0) {
                const gradientTop = ctx.createLinearGradient(0, 0, 0, margin);
                gradientTop.addColorStop(0, '#fde047'); // Yellowish cholesterol
                gradientTop.addColorStop(1, 'transparent');
                ctx.fillStyle = gradientTop;
                ctx.fillRect(0, 0, canvas.width, margin);

                const gradientBottom = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - margin);
                gradientBottom.addColorStop(0, '#fde047');
                gradientBottom.addColorStop(1, 'transparent');
                ctx.fillStyle = gradientBottom;
                ctx.fillRect(0, canvas.height - margin, canvas.width, margin);
            }

            // Calculate pulse (Heart Rate)
            // heartRate is bpm. 60bpm = 1 beat per sec.
            const beatsPerSec = heartRate / 60;
            pulsePhase += (Math.PI * 2 * beatsPerSec) / 60; // Assuming 60fps
            const pulseFactor = 1 + Math.max(0, Math.sin(pulsePhase)) * 0.5;

            // Updated base speed
            const currentBaseSpeed = 1 + (hydration / 100) * 4;

            // Update and draw cells
            cells.forEach(cell => {
                cell.update(currentBaseSpeed, margin, pulseFactor);
                cell.draw();
            });

            // Draw some WBCs
            ctx.fillStyle = 'rgba(200, 200, 255, 0.8)';
            const wbcCount = 5;
            for(let i=0; i<wbcCount; i++) {
                const x = (Date.now() / 20 + i * (canvas.width/wbcCount)) % (canvas.width + 100) - 50;
                const y = canvas.height/2 + Math.sin(x/50 + i) * (canvas.height/3 - margin);
                ctx.beginPath();
                ctx.arc(x, y, 10, 0, Math.PI * 2);
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', updateSize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [hydration, iron, plaque, heartRate]);

    return (
        <div className="page-content simulator-page">
            <div className="simulator-layout anim-fade-in-up">
                
                {/* Canvas Container */}
                <div className="card glass-card canvas-card">
                    <div className="canvas-header">
                        <h2>🌊 Live Vessel Simulation</h2>
                        <div className="bpm-indicator">
                            <span className="heart-icon anim-heartbeat" style={{ animationDuration: `${60/heartRate}s` }}>❤️</span>
                            {heartRate} BPM
                        </div>
                    </div>
                    <div className="canvas-wrapper">
                        <canvas ref={canvasRef} className="blood-canvas"></canvas>
                        
                        {/* Simulation overlays */}
                        {hydration < 30 && <div className="sim-alert water-alert">⚠️ Dehydration detected: Sluggish flow</div>}
                        {plaque > 70 && <div className="sim-alert plaque-alert">⚠️ Critical Plaque: High pressure, restricted flow</div>}
                        {iron < 30 && <div className="sim-alert iron-alert">⚠️ Low Iron: Pale, weak erythrocytes</div>}
                    </div>
                </div>

                {/* Control Panel */}
                <div className="card glass-card simulator-controls">
                    <h3>Lifestyle Factors</h3>
                    
                    <div className="slider-group">
                        <label>
                            <span>💧 Hydration</span>
                            <span className="val">{hydration}%</span>
                        </label>
                        <input type="range" min="0" max="100" value={hydration} onChange={(e) => setHydration(e.target.value)} />
                        <p className="slider-desc">Increases blood plasma volume, allowing faster flow and less clumping.</p>
                    </div>

                    <div className="slider-group">
                        <label>
                            <span>🥩 Iron Intake</span>
                            <span className="val">{iron}%</span>
                        </label>
                        <input type="range" min="0" max="100" value={iron} onChange={(e) => setIron(e.target.value)} />
                        <p className="slider-desc">Higher iron promotes healthy, bright red hemoglobin creation.</p>
                    </div>

                    <div className="slider-group">
                        <label>
                            <span>🍔 Cholesterol / Plaque</span>
                            <span className="val">{plaque}%</span>
                        </label>
                        <input type="range" min="0" max="100" value={plaque} onChange={(e) => setPlaque(e.target.value)} />
                        <p className="slider-desc">Narrows blood vessels, causing turbulence and increasing blood pressure.</p>
                    </div>

                    <div className="slider-group">
                        <label>
                            <span>🫀 Heart Rate</span>
                            <span className="val">{heartRate} BPM</span>
                        </label>
                        <input type="range" min="40" max="180" value={heartRate} onChange={(e) => setHeartRate(e.target.value)} />
                        <p className="slider-desc">Controls the rhythmic pulsation of the blood flow.</p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default BloodFlowSimulatorPage;
