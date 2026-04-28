import React, { useState, useEffect, useRef } from 'react';
import { FiMessageCircle, FiX, FiSend, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { getBotResponse } from './botBrain';

const HemoBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false); // For making it slightly larger
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'Hi! I am HemoBot, your offline medical AI assistant. Everything stays strictly on your device. How can I help you today?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom of chat
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        const text = inputValue.trim();
        if (!text) return;

        // Add user message
        const userMsg = { sender: 'user', text };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Try to find the latest context from localStorage (we set this in the platform earlier)
        let lastScanContext = null;
        try {
            const history = JSON.parse(localStorage.getItem('hemovision_history') || '[]');
            if (history && history.length > 0) {
                lastScanContext = history[0].result; // assuming standard shape
            }
        } catch (e) { }

        // Get bot response (simulated async delay)
        const responseText = await getBotResponse(text, lastScanContext);
        
        setIsTyping(false);
        setMessages(prev => [...prev, { sender: 'bot', text: responseText }]);
    };

    // Prevent propagation so clicking inside bot doesn't trigger outside clicks
    const handleContainerClick = (e) => {
        e.stopPropagation();
    };

    return (
        <div className="hemobot-wrapper" onClick={handleContainerClick}>
            
            {/* The Floating Action Button */}
            {!isOpen && (
                <button 
                    className="hemobot-fab anim-bounce-in"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open HemoBot AI Assistant"
                >
                    <div className="fab-icon"><FiMessageCircle /></div>
                    <div className="fab-pulse"></div>
                    <div className="fab-tooltip">HemoBot AI</div>
                </button>
            )}

            {/* The Chat Window */}
            {isOpen && (
                <div className={`hemobot-window glass-card anim-scale-in ${isExpanded ? 'expanded' : ''}`}>
                    
                    {/* Header */}
                    <div className="bot-header">
                        <div className="bot-info">
                            <div className="bot-avatar">🤖</div>
                            <div>
                                <h4>HemoBot AI</h4>
                                <span className="bot-status"><span className="status-dot"></span> Cloud AI Connected</span>
                            </div>
                        </div>
                        <div className="bot-controls">
                            <button onClick={() => setIsExpanded(!isExpanded)} title={isExpanded ? "Collapse" : "Expand"}>
                                {isExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
                            </button>
                            <button onClick={() => setIsOpen(false)} title="Close">
                                <FiX />
                            </button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="bot-messages">
                        <div className="security-notice">
                            🌐 Connected to Cloud AI. Answering any query.
                        </div>

                        {messages.map((msg, index) => (
                            <div key={index} className={`message-wrapper ${msg.sender}`}>
                                {msg.sender === 'bot' && <div className="msg-avatar">🤖</div>}
                                <div className="message-bubble">
                                    {/* Simple markdown bold parsing for **text** */}
                                    <p dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
                                </div>
                            </div>
                        ))}
                        
                        {isTyping && (
                            <div className="message-wrapper bot">
                                <div className="msg-avatar">🤖</div>
                                <div className="message-bubble typing">
                                    <div className="dot"></div>
                                    <div className="dot"></div>
                                    <div className="dot"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form className="bot-input-area" onSubmit={handleSend}>
                        <input 
                            type="text" 
                            placeholder="Ask about cells, diet, or your latest scan..." 
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" disabled={!inputValue.trim()} className="send-btn">
                            <FiSend />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default HemoBot;
