import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const MinimizeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);


const DraggableFloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const { t } = useTranslation();
  const [scrollOffset, setScrollOffset] = useState(0);
  
  
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! ¿En qué puedo ayudarte hoy?', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatBodyRef = useRef(null);

  const chatRef = useRef(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setPosition({
      x: 30,
      y: (window.innerHeight / 2) + 140
    });
  }, []);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  const handleMouseDown = (e) => {
    if (e.target.closest('.chat-header-controls button')) return;
    
    setIsDragging(true);
    dragOffsetRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.preventDefault();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    let newX = e.clientX - dragOffsetRef.current.x;
    let newY = e.clientY - dragOffsetRef.current.y;

    if (chatRef.current) {
        const chatRect = chatRef.current.getBoundingClientRect();
        newX = Math.max(0, Math.min(newX, window.innerWidth - chatRect.width));
        newY = Math.max(0, Math.min(newY, window.innerHeight - chatRect.height));
    }

    setPosition({ x: newX, y: newY });
  };

    useEffect(() => {
    const handleScroll = () => {
      // Fórmula para un suave efecto de "oleaje"
      const offset = Math.sin(window.scrollY / 150) * 10;
      setScrollOffset(offset);
    };

    // Añade el listener cuando el componente se monta
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Limpia el listener cuando el componente se desmonta
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, position]); 
  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setIsMinimized(false);
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
    };

    setMessages(prevMessages => [...prevMessages, newMessage]);
    setInputValue('');
  };

  if (!position) {
    return null;
  }

  return (
    <div
      ref={chatRef}
      className={`floating-chat-container ${isOpen ? 'open' : ''} ${isMinimized ? 'minimized' : ''}`}
      style={{ transform: `translate3d(${position.x}px, ${position.y + scrollOffset}px, 0)` }}
    >
      <div className="chat-window">
        <div className="chat-header" onMouseDown={handleMouseDown}>
          <span>{t('chat.head')}</span>
          <div className="chat-header-controls">
            <button onClick={toggleMinimize} aria-label="Minimizar chat"><MinimizeIcon /></button>
            <button onClick={toggleOpen} aria-label="Cerrar chat"><CloseIcon /></button>
          </div>
        </div>
        <div className="chat-body" ref={chatBodyRef}>
          {messages.map(message => (
            <div
              key={message.id}
              className={`message ${message.sender === 'user' ? 'sent' : 'received'}`}
            >
              <p>{message.text}</p>
            </div>
          ))}
        </div>
        <form className="chat-footer" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder="Escribe un mensaje..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit">{t('chat.send')}</button>
        </form>
      </div>

      <button
        className="floating-chat-button"
        onClick={toggleOpen}
        onMouseDown={handleMouseDown}
        aria-label="Abrir chat"
      >
        <ChatIcon />
      </button>
    </div>
  );
};

export default DraggableFloatingChat;