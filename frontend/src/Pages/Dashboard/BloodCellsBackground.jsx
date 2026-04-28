import React, { useMemo } from 'react';

const BloodCellsBackground = () => {
    // Generate random cells for the background
    const cells = useMemo(() => {
        return Array.from({ length: 15 }).map((_, i) => {
            const size = Math.random() * 40 + 20; // 20px - 60px
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const animationDuration = Math.random() * 10 + 15; // 15s - 25s
            const delay = Math.random() * 5;
            // Opacity based on size to create depth (smaller = further = less opaque)
            const opacity = (size - 10) / 100;

            return {
                id: i,
                size,
                left: `${left}%`,
                top: `${top}%`,
                animationDuration: `${animationDuration}s`,
                animationDelay: `${delay}s`,
                opacity: opacity + 0.1, // Don't let it be completely invisible
            };
        });
    }, []);

    return (
        <div className="dashboard-bg-mesh" style={{ overflow: 'hidden' }}>
            {cells.map((cell) => (
                <div
                    key={cell.id}
                    style={{
                        position: 'absolute',
                        left: cell.left,
                        top: cell.top,
                        width: `${cell.size}px`,
                        height: `${cell.size}px`,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle at 30% 30%, rgba(239, 68, 68, 0.4), rgba(159, 18, 57, 0.6))',
                        boxShadow: 'inset -2px -2px 10px rgba(0,0,0,0.3)',
                        opacity: cell.opacity,
                        filter: `blur(${cell.size < 30 ? '3px' : '1px'})`,
                        animation: `cellFloat ${cell.animationDuration} infinite alternate ease-in-out`,
                        animationDelay: cell.animationDelay,
                        pointerEvents: 'none',
                    }}
                >
                    {/* Inner dimple to make it look like a real RBC */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '40%',
                        height: '40%',
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.1)',
                        boxShadow: 'inset 2px 2px 5px rgba(100,0,0,0.2)'
                    }} />
                </div>
            ))}
        </div>
    );
};

export default BloodCellsBackground;
