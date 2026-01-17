import React, { useState, useEffect, useRef } from 'react';
import { getCurrentUser, getStorageData, createOrGetChat, addMessageToChat, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './Chat.css';

const Chat = ({ farmerId, consumerId, orderId }) => {
  const [chat, setChat] = useState(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const currentUser = getCurrentUser();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadChat();
  }, [farmerId, consumerId, orderId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChat = () => {
    if (!currentUser || !farmerId || !consumerId) return;
    
    const userId1 = currentUser.role === 'farmer' ? currentUser.id : consumerId;
    const userId2 = currentUser.role === 'consumer' ? currentUser.id : farmerId;
    
    let chatObj = createOrGetChat(userId1, userId2, orderId || 'general');
    setChat(chatObj);
    setMessages(chatObj.messages || []);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim() || !chat) return;

    const newMessage = {
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: message.trim()
    };

    addMessageToChat(chat.id, newMessage);
    setMessage('');
    loadChat();
  };

  const getOtherUserName = () => {
    const users = getStorageData(storageKeys.USERS);
    const otherUserId = currentUser.role === 'farmer' ? consumerId : farmerId;
    const otherUser = users.find(u => u.id === otherUserId);
    return otherUser ? otherUser.name : 'Unknown';
  };

  return (
    <Layout>
      <div className="chat-container">
        <div className="chat-header">
          <h2>Chat with {getOtherUserName()}</h2>
          {orderId && (
            <span className="order-badge">Order #{orderId.slice(-8)}</span>
          )}
        </div>

        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="empty-chat">
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={`message ${msg.senderId === currentUser.id ? 'sent' : 'received'}`}
              >
                <div className="message-content">
                  <div className="message-sender">{msg.senderName}</div>
                  <div className="message-text">{msg.text}</div>
                  <div className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-form" onSubmit={handleSend}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="chat-input"
          />
          <button type="submit" className="send-btn">
            Send
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default Chat;
