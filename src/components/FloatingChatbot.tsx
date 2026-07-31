import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  MessageSquare, 
  Send, 
  X, 
  RotateCcw, 
  Sparkles, 
  ChevronDown, 
  Store, 
  Clock, 
  Check, 
  AlertCircle,
  Minimize2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  KANZ_CHATBOT_SYSTEM_MESSAGE, 
  SUGGESTED_QUESTIONS_AR, 
  SUGGESTED_QUESTIONS_EN 
} from '../data/chatbotSystemMessage';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  status?: 'sending' | 'sent' | 'error';
}

const PRODUCTION_WEBHOOK_URL = 'https://muinat82-o.app.n8n.cloud/webhook/website_chatbot';

export const FloatingChatbot: React.FC = () => {
  const { language, isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize session ID & initial greeting
  useEffect(() => {
    let storedSession = localStorage.getItem('kanz_chat_session_id');
    if (!storedSession) {
      storedSession = `kanz_sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('kanz_chat_session_id', storedSession);
    }
    setSessionId(storedSession);

    const initialGreeting: Message = {
      id: 'welcome-msg',
      sender: 'bot',
      text: language === 'ar' 
        ? 'أهلاً بك في مخبز كنز 🌾 كيف يمكنني مساعدتك اليوم؟ يمكنك الاستفسار عن المخبوزات، المواعيد، أو خدمات التموين والمناسبات.'
        : 'Welcome to Kanz Bakery 🌾 How can I assist you today? Feel free to ask about our fresh baked goods, opening hours, or event catering services.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([initialGreeting]);
  }, []);

  // Update welcome message if language changes and only welcome message exists
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome-msg') {
      setMessages([{
        id: 'welcome-msg',
        sender: 'bot',
        text: language === 'ar' 
          ? 'أهلاً بك في مخبز كنز 🌾 كيف يمكنني مساعدتك اليوم؟ يمكنك الاستفسار عن المخبوزات، المواعيد، أو خدمات التموين والمناسبات.'
          : 'Welcome to Kanz Bakery 🌾 How can I assist you today? Feel free to ask about our fresh baked goods, opening hours, or event catering services.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  }, [language]);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isLoading]);

  // Helper to extract clean answer from n8n response payload
  const parseN8nResponse = (data: any): string => {
    if (!data) return '';
    if (typeof data === 'string') return data;
    
    if (Array.isArray(data) && data.length > 0) {
      return parseN8nResponse(data[0]);
    }

    if (typeof data === 'object') {
      if (data.output && typeof data.output === 'string') return data.output;
      if (data.text && typeof data.text === 'string') return data.text;
      if (data.message && typeof data.message === 'string') return data.message;
      if (data.response && typeof data.response === 'string') return data.response;
      if (data.reply && typeof data.reply === 'string') return data.reply;
      if (data.content && typeof data.content === 'string') return data.content;
      if (data.json) return parseN8nResponse(data.json);
      if (data.data) return parseN8nResponse(data.data);
      
      // Look for any string value inside the object
      for (const key of Object.keys(data)) {
        if (typeof data[key] === 'string' && data[key].trim().length > 0) {
          return data[key];
        }
      }
    }
    return String(data);
  };

  // Local fallback response generator if n8n webhook is unreachable
  const getFallbackBotResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (isRtl) {
      if (q.includes('موقع') || q.includes('عنوان') || q.includes('فرع') || q.includes('مكان')) {
        return 'يقع مخبز كنز في طريق الملك فهد، حي الملقا / العليا بمدينة الرياض. يسعدنا استقبالكم يومياً من 6:00 صباحاً وحتى 11:30 مساءً.';
      }
      if (q.includes('سعر') || q.includes('اسعار') || q.includes('بكم') || q.includes('منيو')) {
        return 'تشمل قوائمنا: خبز السوردو الطبيعي (28 ر.س)، كرواسون الزبدة النقي (12 ر.س)، عقدة الهيل والزعفران (18 ر.س)، وتارت الفستق بماء الورد (32 ر.س). يمكنك تصفح المنيو الكامل في الصفحة الرئيسية!';
      }
      if (q.includes('مناسبات') || q.includes('تموين') || q.includes('حفلات') || q.includes('جملة')) {
        return 'نوفر خدمات التموين الفاخرة وحفلات الزفاف والمناسبات الخاصة! يمكنك استخدام حاسبة التموين في قسم الطلبات الخارجية وتعبئة الطلب مباشرة.';
      }
      return 'شكراً لتواصلك مع مخبز كنز! يسعدنا تقديم أشهى المخبوزات الطازجة المحضرة بكل حب يومياً. هل تود الاستفسار عن الأصناف أو مواقعنا؟';
    } else {
      if (q.includes('location') || q.includes('where') || q.includes('address') || q.includes('hours')) {
        return 'Kanz Bakery is located on King Fahd Road, Al Malqa District, Riyadh. Open daily from 6:00 AM to 11:30 PM.';
      }
      if (q.includes('price') || q.includes('menu') || q.includes('cost') || q.includes('sourdough') || q.includes('croissant')) {
        return 'Our top items: Signature Country Sourdough (28 SAR), Classic Butter Croissant (12 SAR), Cardamom & Saffron Knot (18 SAR), and Pistachio Rose Tart (32 SAR). Check our menu section for more!';
      }
      if (q.includes('catering') || q.includes('event') || q.includes('bulk') || q.includes('wedding')) {
        return 'We cater private events, office meetings, and weddings! You can use our interactive catering calculator on the website to submit a bulk request.';
      }
      return 'Thank you for reaching out to Kanz Bakery! We craft artisanal breads and pastries fresh daily. How else can I assist you today?';
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsgId = `user_${Date.now()}`;
    const newMsg: Message = {
      id: userMsgId,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sending'
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(PRODUCTION_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json, text/plain, */*'
        },
        body: JSON.stringify({
          chatInput: text,
          message: text,
          action: 'sendMessage',
          sessionId: sessionId || 'kanz_guest_session',
          language: language,
          systemMessage: KANZ_CHATBOT_SYSTEM_MESSAGE
        })
      });

      // Update user message status to sent
      setMessages((prev) =>
        prev.map((msg) => (msg.id === userMsgId ? { ...msg, status: 'sent' } : msg))
      );

      if (!response.ok) {
        throw new Error(`Server returned HTTP status ${response.status}`);
      }

      const responseText = await response.text();
      let parsedData: any;
      try {
        parsedData = JSON.parse(responseText);
      } catch {
        parsedData = responseText;
      }

      const botText = parseN8nResponse(parsedData) || getFallbackBotResponse(text);

      const botMsg: Message = {
        id: `bot_${Date.now()}`,
        sender: 'bot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.warn('n8n Chatbot webhook request error:', err);
      
      // Update user message status
      setMessages((prev) =>
        prev.map((msg) => (msg.id === userMsgId ? { ...msg, status: 'sent' } : msg))
      );

      // Provide helpful response fallback
      const fallbackText = getFallbackBotResponse(text);
      const botMsg: Message = {
        id: `bot_fallback_${Date.now()}`,
        sender: 'bot',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    const welcomeMsg: Message = {
      id: `welcome_${Date.now()}`,
      sender: 'bot',
      text: language === 'ar' 
        ? 'تمت إعادة ضبط المحادثة. كيف يمكنني مساعدتك في مخبز كنز؟'
        : 'Chat reset. How can I help you at Kanz Bakery today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([welcomeMsg]);
  };

  const suggestedQuestions = language === 'ar' ? SUGGESTED_QUESTIONS_AR : SUGGESTED_QUESTIONS_EN;

  return (
    <>
      {/* FLOATING CHAT TRIGGER BUTTON */}
      <div 
        className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-50 flex flex-col items-end pointer-events-auto`}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mb-3 hidden sm:flex items-center gap-2 bg-[#4a2c2a] text-[#fdfbf7] px-4 py-2 rounded-full shadow-lg border border-amber-900/30 text-xs font-serif cursor-pointer hover:bg-[#3d2422] transition-all"
            onClick={() => setIsOpen(true)}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>{language === 'ar' ? 'مساعد كنز الذكي جاهز!' : 'Ask Kanz AI Assistant'}</span>
          </motion.div>
        )}

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          id="kanz-floating-chatbot-trigger"
          className="relative w-14 h-14 rounded-full bg-[#4a2c2a] text-[#fdfbf7] shadow-xl flex items-center justify-center border-2 border-amber-200/40 hover:bg-[#39211f] transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/30"
          aria-label="Toggle Kanz Bakery Assistant"
        >
          {isOpen ? (
            <ChevronDown className="w-7 h-7 text-amber-100" />
          ) : (
            <>
              <Bot className="w-7 h-7 text-amber-200" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-[#fdfbf7]">
                  {unreadCount}
                </span>
              )}
            </>
          )}
        </motion.button>
      </div>

      {/* CHATBOT CONTAINER WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`fixed bottom-24 ${isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'} z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[580px] max-h-[calc(100vh-8rem)] bg-[#fdfbf7] rounded-3xl shadow-2xl border border-[#4a2c2a]/15 flex flex-col overflow-hidden font-sans`}
          >
            {/* CHAT HEADER */}
            <div className="bg-[#4a2c2a] text-[#fdfbf7] p-4 px-5 flex items-center justify-between border-b border-amber-900/40">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full bg-amber-950/70 border border-amber-400/30 flex items-center justify-center shadow-inner">
                  <Bot className="w-5 h-5 text-amber-300" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-[#4a2c2a]" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base leading-tight tracking-wide text-amber-100 flex items-center gap-1.5">
                    KANZ <span className="font-sans font-semibold text-xs text-amber-300">كنز AI</span>
                  </h3>
                  <p className="text-[11px] text-amber-200/70 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    {language === 'ar' ? 'متصل الآن • خبير مخبز كنز' : 'Online • Bakery Concierge'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-amber-200/80">
                <button
                  onClick={handleClearChat}
                  className="p-1.5 hover:bg-amber-900/50 rounded-full transition-colors"
                  title={language === 'ar' ? 'إعادة المحادثة' : 'Clear Chat'}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-amber-900/50 rounded-full transition-colors"
                  title={language === 'ar' ? 'إغلاق' : 'Close'}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* QUICK INFO BANNER */}
            <div className="bg-amber-900/5 border-b border-[#4a2c2a]/10 px-4 py-2 flex items-center justify-between text-[11px] text-[#4a2c2a]/80">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-700" />
                {language === 'ar' ? 'مفتوح يومياً: 6:00 ص - 11:30 م' : 'Open Daily: 6:00 AM - 11:30 PM'}
              </span>
              <span className="flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5 text-amber-700" />
                {language === 'ar' ? 'الرياض • حي الملقا' : 'Riyadh • Al Malqa'}
              </span>
            </div>

            {/* MESSAGES BODY */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin scrollbar-thumb-amber-200">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-end gap-2 max-w-[85%]">
                    {msg.sender === 'bot' && (
                      <div className="w-6 h-6 rounded-full bg-[#4a2c2a] text-amber-200 flex items-center justify-center shrink-0 text-[10px]">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div
                      className={`p-3 px-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-[#4a2c2a] text-[#fdfbf7] rounded-br-none'
                          : 'bg-stone-100 text-[#3a201e] border border-amber-900/10 rounded-bl-none font-serif'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-stone-400 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 max-w-[85%]"
                >
                  <div className="w-6 h-6 rounded-full bg-[#4a2c2a] text-amber-200 flex items-center justify-center shrink-0 text-[10px]">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-stone-100 border border-amber-900/10 p-3 px-4 rounded-2xl rounded-bl-none flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-amber-700 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-2 h-2 bg-amber-700 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-2 h-2 bg-amber-700 rounded-full animate-bounce" />
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* SUGGESTED QUESTIONS CHIPS */}
            {messages.length <= 3 && !isLoading && (
              <div className="px-3 py-2 border-t border-[#4a2c2a]/10 bg-amber-50/50 flex flex-wrap gap-1.5">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="text-[11px] bg-white hover:bg-amber-100/60 text-[#4a2c2a] border border-[#4a2c2a]/20 px-2.5 py-1 rounded-full transition-all text-left truncate max-w-full"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* INPUT BAR */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white border-t border-[#4a2c2a]/15 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'اكتب سؤالك هنا عن مخبز كنز...'
                    : 'Type your message to Kanz AI...'
                }
                disabled={isLoading}
                className="flex-1 bg-stone-100 border border-stone-200 rounded-full px-4 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#4a2c2a]/30"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="w-10 h-10 rounded-full bg-[#4a2c2a] text-[#fdfbf7] flex items-center justify-center shrink-0 hover:bg-[#38201f] disabled:opacity-40 disabled:hover:bg-[#4a2c2a] transition-all"
                aria-label="Send Message"
              >
                <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
