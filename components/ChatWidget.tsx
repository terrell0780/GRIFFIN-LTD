import React, { useState, useEffect } from 'react';
import { MessageSquare, X, CalendarCheck, Send } from 'lucide-react';

interface ChatWidgetProps {
  onBookClick: () => void;
}

export const ChatWidget = ({ onBookClick }: ChatWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: number; sender: 'user' | 'agent'; text: string; time: string; type?: 'system' | 'button' }>>([
    {
      id: 1,
      sender: 'agent',
      text: "Hi there! 👋 Welcome to M. Griffin Ltd. How can we help you with your plumbing or heating today?",
      time: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  const addAgentResponse = (inputText: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let reply = "Thanks for asking! We've been serving Victoria since 1946 with premium craftsmanship. For scheduling a visit or getting an estimate, we highly recommend using our online request form or calling us directly at (250) 382-5159.";
      
      const lower = inputText.toLowerCase();
      if (lower.includes('emergency') || lower.includes('leak') || lower.includes('burst') || lower.includes('urgent') || lower.includes('flood') || lower.includes('broke')) {
        reply = "🚨 **EMERGENCY DETECTED**: If you have an active leak, water emergency, or freezing heating concern, please call our 24/7 priority line directly at **(250) 382-5159** immediately. Turn off your main water valve to prevent structural damage if possible!";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('estimate') || lower.includes('quote') || lower.includes('rate') || lower.includes('fee')) {
        reply = "We offer professional, transparent pricing based on the scope of work. To request a detailed estimate for your project, you can use our instant booking request form here! Or call our office during business hours.";
      } else if (lower.includes('heating') || lower.includes('boiler') || lower.includes('furnace') || lower.includes('cold') || lower.includes('heat') || lower.includes('gas')) {
        reply = "Our experienced gas fitters and residential engineers can service, tune up, or replace boilers, gas furnaces, and heat pumps across Greater Victoria. Would you like to schedule an assessment?";
      } else if (lower.includes('service') || lower.includes('area') || lower.includes('serve') || lower.includes('where') || lower.includes('location')) {
        reply = "We serve all of Greater Victoria! This includes the core districts (Victoria, Saanich, Oak Bay, Esquimalt), West Shore (Langford, Colwood, View Royal), and the Saanich Peninsula up to Sidney.";
      }
      
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'agent',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1200);
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    setMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);

    if (!textToSend) {
      setInputValue('');
    }
    
    addAgentResponse(text);
  };

  const handleQuickAction = (action: string) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'user',
      text: action,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let reply = "";
      if (action.includes("Emergency")) {
        reply = "🔴 **For Immediate Emergencies**: Please call our operator directly at **(250) 382-5159**. Our technicians are on standby 24/7 to resolve plumbing leaks, heating failures, or gas line safety concerns.";
      } else if (action.includes("Book")) {
        reply = "📅 **Schedule Online**: You can request an appointment directly using our online request system! Click the button below to get started.";
        setMessages(prev => [
          ...prev, 
          {
            id: Date.now() + 1,
            sender: 'agent',
            text: reply,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          },
          {
            id: Date.now() + 2,
            sender: 'agent',
            text: "LAUNCH_BOOKING_FORM",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'button'
          }
        ]);
        return;
      } else if (action.includes("Pricing")) {
        reply = "💰 **Pricing & Quotes**: We provide upfront, transparent quotations. Small repairs can often be estimated over the phone or scheduled, whereas larger layouts receive high-accuracy assessments. Feel free to describe your plumbing job below!";
      } else if (action.includes("Since")) {
        reply = "🏆 **Our Heritage**: Founded in 1946, M. Griffin Ltd has been keeping Victoria warm and functional for over 75 years. We pride ourselves on clean craftsmanship, prompt timing, and keeping our shop local at 2333 Government St.";
      }

      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'agent',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] font-sans">
      {/* Floating Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-blue-600 text-white shadow-2xl hover:bg-blue-700 hover:scale-105 transition-all duration-300"
          aria-label="Open support chat"
        >
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-duration-1000"></span>
              <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-white text-[10px] font-bold items-center justify-center">1</span>
            </span>
          )}
          <MessageSquare className="w-7 h-7" />
          <span className="absolute right-full mr-3 hidden group-hover:inline-block bg-slate-950 text-white text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap shadow-md pointer-events-none transition-opacity">
            Chat with us
          </span>
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] h-[500px] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200 text-slate-900">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 to-blue-750 text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center font-bold text-white text-sm border border-white/20">
                  MG
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm leading-tight text-white">M. Griffin Support</h4>
                <p className="text-[11px] text-blue-200 flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                  Replies in seconds
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
              aria-label="Minimize Support chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 text-left">
            {messages.map((msg) => {
              if (msg.type === 'button') {
                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="bg-white border border-blue-100 rounded-2xl p-4 shadow-sm w-full space-y-2 mt-1">
                      <p className="text-xs font-medium text-slate-500">Quick Appointment Link</p>
                      <button 
                        onClick={() => { setIsOpen(false); onBookClick(); }}
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center space-x-2"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        <span>Open Booking Form</span>
                      </button>
                    </div>
                  </div>
                );
              }

              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                    isUser 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                  }`}>
                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                    <p className={`text-[10px] mt-1 text-right ${isUser ? 'text-white/60' : 'text-slate-400'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                  <div className="flex space-x-1.5 items-center h-4">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Reply Pills */}
          <div className="p-3 bg-white border-t border-slate-100 flex flex-wrap gap-2 justify-start">
            {[
              '🚨 Emergency Help',
              '📅 Book Service',
              '💰 Pricing Request',
              '🏆 Since 1946'
            ].map((action) => (
              <button
                key={action}
                onClick={() => handleQuickAction(action)}
                className="text-xs bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-full font-medium transition-all"
              >
                {action}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 bg-slate-50 border-t border-slate-100 flex items-center space-x-2"
          >
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
            <button 
              type="submit"
              disabled={!inputValue.trim()}
              className="bg-blue-600 disabled:bg-slate-300 text-white p-2 rounded-xl transition-all hover:bg-blue-700 flex items-center justify-center shadow-md disabled:shadow-none"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
