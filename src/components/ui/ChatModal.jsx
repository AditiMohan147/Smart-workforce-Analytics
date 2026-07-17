import React, { useState, useRef, useEffect } from 'react';
import { X, Phone, Video, Send } from 'lucide-react';
import './ChatModal.css';

export const ChatModal = ({ employee, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hi there! I'm ${employee.name}. How can I help you?`, sender: 'them', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMsg = {
      id: Date.now(),
      text: inputValue,
      sender: 'me',
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate a mock reply
    setTimeout(() => {
      setIsTyping(false);
      const replyMsg = {
        id: Date.now() + 1,
        text: `Got it! I'm currently ${employee.status.toLowerCase()}, but I'll look into that right away.`,
        sender: 'them',
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1500 + Math.random() * 1000);
  };

  const handleCallClick = (type) => {
    if (type === 'video') {
      window.open('https://meet.google.com/new', '_blank');
    } else if (type === 'audio') {
      window.location.href = `tel:+1555${Math.floor(1000000 + Math.random() * 9000000)}`;
    }
  };

  return (
    <div className="chat-modal-overlay" onClick={onClose}>
      <div className="chat-modal-content" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">
              {employee.avatar || employee.name.split(' ').map(n => n[0]).join('')}
              <div 
                className="chat-status-dot" 
                style={{ backgroundColor: employee.status === 'Available' ? 'var(--status-success)' : employee.status === 'In a Meeting' ? 'var(--status-busy)' : 'var(--color-primary)' }}
              ></div>
            </div>
            <div>
              <h3 className="chat-employee-name">{employee.name}</h3>
              <p className="chat-employee-role">{employee.status}</p>
            </div>
          </div>
          <div className="chat-header-actions">
            <button className="chat-action-btn" title="Audio Call" onClick={() => handleCallClick('audio')}>
              <Phone size={18} />
            </button>
            <button className="chat-action-btn" title="Video Call" onClick={() => handleCallClick('video')}>
              <Video size={18} />
            </button>
            <button className="chat-action-btn" title="Close Chat" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Message Area */}
        <div className="chat-body">
          {messages.map(msg => (
            <div key={msg.id} className={`chat-message ${msg.sender === 'me' ? 'sent' : 'received'}`}>
              <div className="message-bubble">{msg.text}</div>
              <div className="message-time">{msg.time}</div>
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form className="chat-footer" onSubmit={handleSend}>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Type a message..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            autoFocus
          />
          <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
            <Send size={18} />
          </button>
        </form>

      </div>
    </div>
  );
};
