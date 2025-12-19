

// client/src/components/Chatbot.js
import React, { useState } from "react";
import axios from "axios";
import "../styles/Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([{ role: "bot", content: "Hi! I’m your medical assistant 🤖. How can I help you today?" }]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false); 

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);

    try {
      const res = await axios.post("http://localhost:5000/api/chatbot", { message: input });
      setMessages([...newMessages, { role: "bot", content: res.data.reply }]);
    } catch (err) {
      console.error("Chatbot error:", err);
      setMessages([...newMessages, { role: "bot", content: "⚠️ Sorry, I’m having trouble right now." }]);
    }

    setInput("");
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="chatbot-wrapper">
      <div className="chatbot-toggle-button" onClick={toggleChat}>
        <span className="button-text">{isOpen ? 'x' : '💬'}</span>
      </div>
      <div className={`chatbot-container ${isOpen ? 'open' : 'closed'}`}>
        <div className="chat-window">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              {msg.content}
            </div>
          ))}
        </div>
        <div className="chat-input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                sendMessage();
              }
            }}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;