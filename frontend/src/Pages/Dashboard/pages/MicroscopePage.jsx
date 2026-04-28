import React, { useState, useRef, useEffect } from 'react';

const MicroscopePage = () => {
    const [image, setImage] = useState(null);
    const [zoomLevel, setZoomLevel] = useState(2);
    
    // Filters
    const [brightness, setBrightness] = useState(100);
    const [contrast, setContrast] = useState(100);
    const [saturation, setSaturation] = useState(100);
    const [blur, setBlur] = useState(0); // Focus
    const [hue, setHue] = useState(0);
    const [stain, setStain] = useState('none'); // none, wright, eosin, grayscale

    const wrapperRef = useRef(null);
    const imgRef = useRef(null);
    const [magnifierStyle, setMagnifierStyle] = useState({ display: 'none' });

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const resetFilters = () => {
        setBrightness(100);
        setContrast(100);
        setSaturation(100);
        setBlur(0);
        setHue(0);
        setStain('none');
    };

    // Calculate filter string
    const getFilterString = () => {
        let filterStr = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) blur(${blur}px) hue-rotate(${hue}deg)`;
        if (stain === 'grayscale') filterStr += ' grayscale(100%)';
        return filterStr;
    };

    const getOverlayStyle = () => {
        if (stain === 'wright') return { background: 'rgba(100, 50, 150, 0.25)', mixBlendMode: 'color' };
        if (stain === 'eosin') return { background: 'rgba(255, 50, 100, 0.2)', mixBlendMode: 'color' };
        return { display: 'none' };
    };

    // Magnifier Logic
    const handleMouseMove = (e) => {
        if (!wrapperRef.current || !imgRef.current || !image) return;
        
        const { left, top, width, height } = wrapperRef.current.getBoundingClientRect();
        
        const x = e.clientX - left;
        const y = e.clientY - top;

        if (x < 0 || y < 0 || x > width || y > height) {
            setMagnifierStyle({ display: 'none' });
            return;
        }

        // Calculate background position
        const rx = (x / width) * 100;
        const ry = (y / height) * 100;

        setMagnifierStyle({
            display: 'block',
            left: `${x - 75}px`,
            top: `${y - 75}px`,
            backgroundImage: `url('${image}')`,
            backgroundPosition: `${rx}% ${ry}%`,
            backgroundSize: `${zoomLevel * 100}%`,
            filter: getFilterString()
        });
    };

    return (
        <div className="page-content microscope-page">
            <div className="microscope-layout anim-fade-in-up">
                
                {/* Control Panel */}
                <div className="microscope-controls card glass-card">
                    <div className="controls-header">
                        <h2>🔬 Optics Control</h2>
                        <button className="btn btn-secondary btn-small" onClick={resetFilters}>Reset All</button>
                    </div>

                    <div className="control-group">
                        <label>Image Source</label>
                        <input type="file" accept="image/*" id="micro-upload" onChange={handleImageUpload} hidden />
                        <label htmlFor="micro-upload" className="btn btn-primary upload-btn">
                            {image ? 'Change Sample' : 'Load Sample'}
                        </label>
                    </div>

                    <div className="control-section">
                        <h3>Lighting & Focus</h3>
                        
                        <div className="slider-group">
                            <label>Brightness <span>{brightness}%</span></label>
                            <input type="range" min="0" max="200" value={brightness} onChange={(e) => setBrightness(e.target.value)} />
                        </div>
                        
                        <div className="slider-group">
                            <label>Contrast <span>{contrast}%</span></label>
                            <input type="range" min="0" max="200" value={contrast} onChange={(e) => setContrast(e.target.value)} />
                        </div>

                        <div className="slider-group">
                            <label>Focus (Blur) <span>{blur}px</span></label>
                            <input type="range" min="0" max="5" step="0.1" value={blur} onChange={(e) => setBlur(e.target.value)} />
                        </div>
                    </div>

                    <div className="control-section">
                        <h3>Color & Stains</h3>

                        <div className="slider-group">
                            <label>Saturation <span>{saturation}%</span></label>
                            <input type="range" min="0" max="200" value={saturation} onChange={(e) => setSaturation(e.target.value)} />
                        </div>

                        <div className="stain-options">
                            <button className={`stain-btn ${stain === 'none' ? 'active' : ''}`} onClick={() => setStain('none')}>Original</button>
                            <button className={`stain-btn wright ${stain === 'wright' ? 'active' : ''}`} onClick={() => setStain('wright')}>Wright's Stain</button>
                            <button className={`stain-btn eosin ${stain === 'eosin' ? 'active' : ''}`} onClick={() => setStain('eosin')}>H&E (Eosin)</button>
                            <button className={`stain-btn gray ${stain === 'grayscale' ? 'active' : ''}`} onClick={() => setStain('grayscale')}>Grayscale</button>
                        </div>
                    </div>

                    <div className="control-section">
                        <h3>Magnification Level (Hover lens)</h3>
                        <div className="slider-group">
                            <label>Zoom <span>{zoomLevel}x</span></label>
                            <input type="range" min="1" max="5" step="0.5" value={zoomLevel} onChange={(e) => setZoomLevel(e.target.value)} />
                        </div>
                    </div>
                </div>

                {/* Main Viewfinder */}
                <div className="microscope-viewfinder card glass-card">
                    <div className="viewfinder-header">
                        <span className="rec-indicator"></span>
                        <span>Microscope Feed - Objective Lens</span>
                    </div>
                    
                    <div className="viewfinder-lens">
                        {image ? (
                            <div 
                                className="img-wrapper" 
                                ref={wrapperRef}
                                onMouseMove={handleMouseMove}
                                onMouseLeave={() => setMagnifierStyle({ display: 'none' })}
                            >
                                <img 
                                    ref={imgRef}
                                    src={image} 
                                    alt="Sample" 
                                    style={{ filter: getFilterString() }} 
                                />
                                <div className="stain-overlay" style={getOverlayStyle()}></div>
                                
                                {/* Magnifying Glass */}
                                <div className="magnifier-glass" style={magnifierStyle}>
                                    <div className="stain-overlay" style={getOverlayStyle()}></div>
                                </div>
                            </div>
                        ) : (
                            <div className="empty-view">
                                <div className="crosshair"></div>
                                <p>Insert Sample Slide to Begin Observation</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MicroscopePage;
