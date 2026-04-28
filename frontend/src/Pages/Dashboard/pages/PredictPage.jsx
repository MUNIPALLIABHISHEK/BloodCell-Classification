import React, { useState, useEffect } from "react";
import { predictImage } from "../../../helpers/uploadApi";
import { saveToCache, getFromCache, clearCache, CACHE_KEYS } from "../../../helpers/cache";
import { errorToast, successToast } from "../../../helpers/toast";

const PredictPage = ({ onUploadSuccess }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [results, setResults] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const [options, setOptions] = useState({
        classification: false,
        detection: false,
        count: false
    });
    
    const [classificationModels, setClassificationModels] = useState([]);
    const showLabels = false; // Feature disabled by user request

    useEffect(() => {
        const cachedResults = getFromCache(CACHE_KEYS.PREDICTION_RESULTS);
        if (cachedResults) {
            setResults(cachedResults);
        }
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            clearCache(CACHE_KEYS.PREDICTION_RESULTS);
            setResults(null);
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => { setPreview(reader.result); };
            reader.readAsDataURL(file);
        }
    };

    const handleOptionChange = (option) => {
        setOptions(prev => ({ ...prev, [option]: !prev[option] }));
    };

    const handleModelToggle = (model) => {
        setClassificationModels(prev => {
            if (prev.includes(model)) return prev.filter(m => m !== model);
            return [...prev, model];
        });
    };

    const handlePredict = async () => {
        if (!selectedFile) { errorToast("Please select an image first"); return; }
        if (!options.classification && !options.detection && !options.count) { errorToast("Please select at least one option"); return; }
        if (options.classification && classificationModels.length === 0) { errorToast("Please select at least one classification model"); return; }

        setIsLoading(true);
        try {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const requestData = {
                    image: reader.result,
                    fileName: selectedFile.name,
                    fileSize: selectedFile.size,
                    mimeType: selectedFile.type,
                    options: { classification: options.classification, detection: options.detection, count: options.count }
                };
                if (options.classification) requestData.classificationModels = classificationModels;
                if (options.detection || options.count) requestData.showLabels = showLabels;

                const response = await predictImage(requestData);
                if (response.success) {
                    setResults(response.data);
                    saveToCache(CACHE_KEYS.PREDICTION_RESULTS, response.data);
                    successToast("Prediction completed successfully");
                    if (response.recordId && onUploadSuccess) onUploadSuccess();
                } else {
                    errorToast(response.message || "Prediction failed. Please try again.");
                }
                setIsLoading(false);
            };
            reader.readAsDataURL(selectedFile);
        } catch (error) {
            errorToast("Failed to process prediction.");
            setIsLoading(false);
        }
    };

    const handleClear = () => {
        setSelectedFile(null);
        setPreview(null);
        setResults(null);
        setOptions({ classification: false, detection: false, count: false });
        setClassificationModels([]);
        clearCache(CACHE_KEYS.PREDICTION_RESULTS);
    };

    const handleDownloadPDF = async () => {
        try {
            const { jsPDF } = await import('jspdf');
            const doc = new jsPDF();

            // Title
            doc.setFontSize(20);
            doc.setTextColor(34, 211, 238);
            doc.text("HemoVision — Blood Cell Analysis Report", 14, 20);
            
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
            doc.text(`Image: ${selectedFile?.name || "Unknown"}`, 14, 34);
            
            doc.setDrawColor(34, 211, 238);
            doc.line(14, 38, 196, 38);

            let y = 46;

            // Classification Results
            if (results.classification && results.classification.length > 0) {
                doc.setFontSize(14);
                doc.setTextColor(139, 92, 246);
                doc.text("Classification Results", 14, y);
                y += 8;

                // Model agreement
                const cellTypes = results.classification.map(r => r.cellType);
                const allAgree = new Set(cellTypes).size === 1;
                doc.setFontSize(10);
                doc.setTextColor(0, 0, 0);
                
                if (allAgree && results.classification.length > 1) {
                    doc.text(`All ${results.classification.length} models agree: ${cellTypes[0]}`, 14, y);
                    y += 6;
                }
                
                y += 2;
                results.classification.forEach(r => {
                    doc.setFontSize(11);
                    doc.setTextColor(50, 50, 50);
                    doc.text(`${r.model}: ${r.cellType} (${r.confidence}%)`, 20, y);
                    y += 7;
                });
                y += 6;
            }

            // Detection Results
            if (results.detection) {
                doc.setFontSize(14);
                doc.setTextColor(139, 92, 246);
                doc.text("Detection Results", 14, y);
                y += 10;
                doc.setFontSize(10);
                doc.setTextColor(50, 50, 50);
                doc.text(`Detected cells: ${results.detection.detectedCount || 'N/A'}`, 20, y);
                y += 12;
            }

            // Count Results
            if (results.count) {
                doc.setFontSize(14);
                doc.setTextColor(139, 92, 246);
                doc.text("Cell Count Results", 14, y);
                y += 10;
                doc.setFontSize(11);
                doc.setTextColor(50, 50, 50);
                doc.text(`WBC Count: ${results.count.wbc}`, 20, y); y += 7;
                doc.text(`RBC Count: ${results.count.rbc}`, 20, y); y += 7;
                doc.text(`Total Cells: ${results.count.wbc + results.count.rbc}`, 20, y); y += 12;
            }

            // Footer
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text("Generated by HemoVision — Blood Cell Classification Platform", 14, 285);

            doc.save(`hemovision-report-${new Date().toISOString().slice(0,10)}.pdf`);
            successToast("PDF report downloaded!");
        } catch (error) {
            console.error("PDF generation error:", error);
            errorToast("Failed to generate PDF");
        }
    };

    // Model agreement logic
    const getModelAgreement = () => {
        if (!results?.classification || results.classification.length < 2) return null;
        const types = results.classification.map(r => r.cellType);
        const unique = [...new Set(types)];
        const majority = types.sort((a, b) =>
            types.filter(v => v === a).length - types.filter(v => v === b).length
        ).pop();
        const agreeCount = types.filter(t => t === majority).length;
        return { allAgree: unique.length === 1, majority, agreeCount, total: types.length };
    };

    return (
        <div className="page-content">
            {/* Upload & Options */}
            <div className="card glass-card upload-and-options">
                <div className="upload-section">
                    <div className="section-title">Upload Blood Cell Image</div>
                    <div className="upload-area">
                        <input type="file" id="file-input" accept="image/*" onChange={handleFileChange} style={{ display: "none" }} />
                        <label htmlFor="file-input" className="upload-label">
                            {preview ? (
                                <img src={preview} alt="Preview" className="preview-image" />
                            ) : (
                                <div className="upload-placeholder">
                                    <div className="upload-icon">🔬</div>
                                    <p>Click to upload or drag and drop</p>
                                    <p className="upload-hint">PNG, JPG, JPEG (max. 5MB)</p>
                                </div>
                            )}
                        </label>
                    </div>
                </div>

                <div className="options-section">
                    <div className="section-title">Analysis Options</div>
                    <div className="options-list">
                        <div className="option-group">
                            <label className="option-label">
                                <input type="checkbox" checked={options.classification} onChange={() => handleOptionChange('classification')} />
                                <span>Classification</span>
                            </label>
                            {options.classification && (
                                <div className="sub-options">
                                    <div className="sub-option-title">Select Models (one or more):</div>
                                    {['ResNet', 'DenseNet', 'MobileNet', 'ViT'].map((model) => (
                                        <label key={model} className="sub-option-label">
                                            <input type="checkbox" checked={classificationModels.includes(model)} onChange={() => handleModelToggle(model)} />
                                            <span>{model} {model === 'MobileNet' && <span className="recommended-badge">Recommended</span>}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="option-group">
                            <label className="option-label">
                                <input type="checkbox" checked={options.detection} onChange={() => handleOptionChange('detection')} />
                                <span>Detection</span>
                            </label>
                        </div>
                        <div className="option-group">
                            <label className="option-label">
                                <input type="checkbox" checked={options.count} onChange={() => handleOptionChange('count')} />
                                <span>Detection Count</span>
                            </label>
                        </div>
                    </div>

                    <div className="button-group">
                        <button className="btn btn-primary" onClick={handlePredict} disabled={!selectedFile || isLoading}>
                            {isLoading ? "⏳ Analyzing..." : "🔬 Submit"}
                        </button>
                        <button className="btn btn-secondary" onClick={handleClear} disabled={!selectedFile && !results}>
                            Clear
                        </button>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            {results && (
                <div className="card glass-card results-container anim-fade-in-up">
                    <div className="section-title">
                        Results
                        <button className="download-pdf-btn" onClick={handleDownloadPDF}>
                            📄 Download PDF Report
                        </button>
                    </div>
                    
                    {/* Model Agreement */}
                    {(() => {
                        const agreement = getModelAgreement();
                        if (agreement) return (
                            <div className={`model-agreement ${agreement.allAgree ? '' : 'partial'}`}>
                                <span className="agreement-icon">{agreement.allAgree ? '✅' : '⚠️'}</span>
                                <span className="agreement-text">
                                    {agreement.allAgree
                                        ? `All ${agreement.total} models agree: ${agreement.majority}`
                                        : `${agreement.agreeCount}/${agreement.total} models predict: ${agreement.majority}`
                                    }
                                </span>
                            </div>
                        );
                        return null;
                    })()}

                    {/* Classification */}
                    {results.classification && results.classification.length > 0 && (
                        <div className="result-section">
                            <h3 className="result-section-title">Classification Results</h3>
                            <table className="results-table">
                                <thead>
                                    <tr><th>Model</th><th>Cell Type</th><th>Confidence</th></tr>
                                </thead>
                                <tbody>
                                    {results.classification.map((result, index) => (
                                        <tr key={index}>
                                            <td><strong>{result.model}</strong></td>
                                            <td><span className="cell-type-badge">{result.cellType}</span></td>
                                            <td>
                                                <div className="confidence-bar-wrapper">
                                                    <div className="confidence-bar-track">
                                                        <div className="confidence-bar-fill" style={{ width: `${result.confidence}%` }} />
                                                    </div>
                                                    <span className="confidence-bar-value">{result.confidence}%</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Detection */}
                    {results.detection && (
                        <div className="result-section">
                            <h3 className="result-section-title">Detection</h3>
                            <div className="detection-image-container">
                                <img src={results.detection.image} alt="Detection Result" className="detection-image" />
                            </div>
                        </div>
                    )}

                    {/* Count */}
                    {results.count && (
                        <div className="result-section">
                            <h3 className="result-section-title">Detection Count</h3>
                            <div className="detection-image-container">
                                <img src={results.count.image} alt="Count Result" className="detection-image" />
                            </div>
                            <div className="count-stats">
                                <div className="count-item">
                                    <span className="count-label">WBC Count</span>
                                    <span className="count-value">{results.count.wbc}</span>
                                </div>
                                <div className="count-item">
                                    <span className="count-label">RBC Count</span>
                                    <span className="count-value">{results.count.rbc}</span>
                                </div>
                                <div className="count-item">
                                    <span className="count-label">Total Cells</span>
                                    <span className="count-value">{results.count.wbc + results.count.rbc}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {!results && (
                <div className="card glass-card empty-results">
                    <div className="empty-state">
                        <div className="empty-icon">🔬</div>
                        <p>Results will appear here</p>
                        <p className="empty-hint">Upload an image and select analysis options to get started</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PredictPage;
