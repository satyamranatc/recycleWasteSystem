import React, { useState, useEffect, useRef } from 'react';
import './Chatbot.css';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: '👋 Hi! I\'m EcoBot, your recycling assistant! Ask me anything about waste management, recycling, or how to use this app.' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Comprehensive waste management knowledge base
    const getResponse = (userMessage) => {
        const msg = userMessage.toLowerCase().trim();

        // Greetings
        if (msg.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/)) {
            return '👋 Hello! How can I help you with recycling today?';
        }

        // Waste types
        if (msg.includes('what') && (msg.includes('recycle') || msg.includes('accept') || msg.includes('waste') || msg.includes('type'))) {
            return '♻️ We accept:\n\n🗑️ **Plastic** - Bottles, containers, packaging\n📄 **Paper** - Newspapers, cardboard, magazines\n🔩 **Metal** - Cans, aluminum foil, scrap metal\n⚡ **E-Waste** - Electronics, batteries, cables\n\nSelect your waste type when submitting a request!';
        }

        // Plastic recycling
        if (msg.includes('plastic')) {
            return '🗑️ **Plastic Recycling:**\n\nWe accept clean plastic bottles, containers, and packaging. Please rinse them before pickup.\n\n✅ Accepted: Water bottles, food containers, plastic bags\n❌ Not accepted: Dirty plastics, styrofoam';
        }

        // Paper recycling
        if (msg.includes('paper') || msg.includes('cardboard')) {
            return '📄 **Paper Recycling:**\n\nWe accept newspapers, cardboard boxes, magazines, and office paper.\n\n✅ Accepted: Clean, dry paper products\n❌ Not accepted: Wet or food-stained paper, wax-coated paper';
        }

        // Metal recycling
        if (msg.includes('metal') || msg.includes('aluminum') || msg.includes('can')) {
            return '🔩 **Metal Recycling:**\n\nWe accept aluminum cans, tin cans, and scrap metal.\n\n✅ Accepted: Clean cans, aluminum foil, metal scraps\n❌ Not accepted: Paint cans, aerosol cans with contents';
        }

        // E-waste
        if (msg.includes('ewaste') || msg.includes('e-waste') || msg.includes('electronic') || msg.includes('battery') || msg.includes('batteries')) {
            return '⚡ **E-Waste Recycling:**\n\nWe accept old electronics, batteries, cables, and chargers.\n\n✅ Accepted: Phones, laptops, batteries, cables\n❌ Not accepted: CRT monitors (special handling required)';
        }

        // How to schedule/submit
        if (msg.includes('how') && (msg.includes('schedule') || msg.includes('submit') || msg.includes('request') || msg.includes('pickup'))) {
            return '📝 **How to Schedule a Pickup:**\n\n1. Click "Submit Request" or go to the Recycling Form\n2. Select your waste type\n3. Enter quantity and upload a photo (optional)\n4. Use the location button or enter your address\n5. Choose a pickup date & time\n6. Submit your request!\n\nOur team will collect it on the scheduled date.';
        }

        // Location/address
        if (msg.includes('location') || msg.includes('address')) {
            return '📍 **Location Detection:**\n\nClick the "📍 Use Current Location" button on the form to automatically detect your address!\n\nMake sure to allow location access in your browser. Your exact coordinates will be saved for accurate pickup.';
        }

        // Pickup time
        if (msg.includes('when') || msg.includes('time') || msg.includes('pickup')) {
            return '🕐 **Pickup Schedule:**\n\nYou can choose your preferred pickup date and time when submitting a request. Our riders will collect your waste on the scheduled date.\n\nTypical pickup hours: 9 AM - 6 PM, Monday to Saturday';
        }

        // Benefits/why recycle
        if (msg.includes('why') || msg.includes('benefit') || msg.includes('important')) {
            return '🌍 **Why Recycle?**\n\n✨ Reduces landfill waste\n🌱 Conserves natural resources\n💚 Protects the environment\n♻️ Saves energy\n🌊 Reduces pollution\n\nEvery small action counts!';
        }

        // Tips
        if (msg.includes('tip') || msg.includes('advice') || msg.includes('help')) {
            return '💡 **Recycling Tips:**\n\n• Rinse containers before recycling\n• Remove caps from bottles\n• Flatten cardboard boxes\n• Keep paper dry\n• Separate different materials\n• Don\'t bag recyclables\n\nClean, sorted waste is easier to recycle!';
        }

        // Dashboard
        if (msg.includes('dashboard') || msg.includes('track') || msg.includes('status')) {
            return '📊 **Your Dashboard:**\n\nGo to your User Dashboard to:\n• View all your requests\n• Track pickup status\n• See your recycling history\n• Check points earned\n\nStay updated on your eco-impact!';
        }

        // Login/account
        if (msg.includes('login') || msg.includes('account') || msg.includes('register') || msg.includes('sign')) {
            return '🔐 **Account & Login:**\n\nCreate an account to:\n• Submit recycling requests\n• Track your pickups\n• Earn rewards\n• View your impact\n\nClick "Login" or "Register" to get started!';
        }

        // Thank you
        if (msg.includes('thank') || msg.includes('thanks')) {
            return '🙏 You\'re welcome! Happy recycling! 🌱';
        }

        // Goodbye
        if (msg.match(/^(bye|goodbye|see you|exit|quit)/)) {
            return '👋 Goodbye! Keep recycling and saving the planet! 🌍♻️';
        }

        // Default fallback
        return '🤔 I\'m not sure about that. Try asking me about:\n\n• Waste types we accept\n• How to schedule a pickup\n• Recycling tips\n• Why recycling is important\n• How to use the app\n\nOr type "help" for more options!';
    };

    const handleSend = () => {
        if (!inputText.trim()) return;

        // Add user message
        const userMsg = { type: 'user', text: inputText };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');

        // Show typing indicator
        setIsTyping(true);

        // Simulate bot thinking time
        setTimeout(() => {
            const botResponse = getResponse(inputText);
            const botMsg = { type: 'bot', text: botResponse };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 800);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chatbot-container">
            {/* Floating Button */}
            {!isOpen && (
                <button
                    className="chatbot-button"
                    onClick={() => setIsOpen(true)}
                    title="Chat with EcoBot"
                >
                    <span className="chatbot-icon">♻️</span>
                    <span className="chatbot-badge">Ask me!</span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="chatbot-window">
                    {/* Header */}
                    <div className="chatbot-header">
                        <div className="chatbot-header-info">
                            <span className="chatbot-avatar">♻️</span>
                            <div>
                                <h4>EcoBot</h4>
                                <span className="chatbot-status">● Online</span>
                            </div>
                        </div>
                        <button
                            className="chatbot-close"
                            onClick={() => setIsOpen(false)}
                            title="Close chat"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="chatbot-messages">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`chatbot-message ${msg.type === 'user' ? 'user-message' : 'bot-message'}`}
                            >
                                {msg.type === 'bot' && <span className="message-avatar">♻️</span>}
                                <div className="message-bubble">
                                    {msg.text.split('\n').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i < msg.text.split('\n').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </div>
                                {msg.type === 'user' && <span className="message-avatar">👤</span>}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="chatbot-message bot-message">
                                <span className="message-avatar">♻️</span>
                                <div className="message-bubble typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="chatbot-input-container">
                        <input
                            type="text"
                            className="chatbot-input"
                            placeholder="Ask about recycling..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <button
                            className="chatbot-send"
                            onClick={handleSend}
                            disabled={!inputText.trim()}
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
