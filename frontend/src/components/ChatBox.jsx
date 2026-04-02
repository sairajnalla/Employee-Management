import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

function ChatBox({ currentUser }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey team, when is the next release?", sender: "Jane Smith", time: "10:00 AM" },
    { id: 2, text: "Tomorrow at 2 PM.", sender: "Admin User", time: "10:05 AM" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setMessages([...messages, {
        id: Date.now(),
        text: input,
        sender: currentUser.name,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setInput('');
    }
  };

  if (!isOpen) {
    return (
      <button 
        className="chat-toggle-btn"
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className="chat-box glass-card">
      <div className="chat-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <MessageSquare size={18} /> Team Chat
        </div>
        <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}>
          <X size={18} />
        </button>
      </div>
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`chat-message ${msg.sender === currentUser.name ? 'own-message' : ''}`}>
            <span className="chat-sender">{msg.sender} <small>{msg.time}</small></span>
            <div className="chat-bubble">{msg.text}</div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="chat-input-form">
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Type a message..." 
        />
        <button type="submit"><Send size={16} /></button>
      </form>
    </div>
  );
}

export default ChatBox;
