import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChat, HiX } from 'react-icons/hi';
import { personalInfo, projects, skills } from '../data/portfolioData';
import './ChatBot.css';

const faqResponses = {
  'who are you': `Hi! I'm ${personalInfo.displayName}, an AI Engineer & Full-Stack Developer based in ${personalInfo.location}. I build AI-powered products that solve real-world problems.`,
  'what projects': `I've built ${projects.length} featured projects:\n${projects.map((p, i) => `${i + 1}. ${p.title} — ${p.shortDescription}`).join('\n')}`,
  'skills': `Here are my core skills:\n${skills.map((s) => `• ${s.name} (${s.level}%)`).join('\n')}`,
  'contact': `You can reach me at ${personalInfo.email} or connect on LinkedIn: ${personalInfo.linkedin}`,
  'experience': `I started my AI & ML journey in 2024. Since then I've built Interviewer AI (hackathon), Cardio Scanner (healthcare AI), and Mean AI (AI assistant). Currently building AI products.`,
  'education': `I'm a B.Tech AI & ML student at Prathyusha Engineering College, based in ${personalInfo.location}.`,
  'resume': `You can download my resume from the About section on this page.`,
  'hire': `I'm available for internships, freelance projects, AI development, and full-time roles. Feel free to reach out via the Contact section!`,
};

const defaultResponse = `I can answer questions about Naveen's background, projects, skills, and experience. Try asking:\n- "Who are you?"\n- "What projects have you built?"\n- "What are your skills?"\n- "How to contact you?"\n- "What's your experience?"`;

function getResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('who') || lower.includes('your name') || lower.includes('about you')) return faqResponses['who are you'];
  if (lower.includes('project') || lower.includes('built') || lower.includes('portfolio')) return faqResponses['what projects'];
  if (lower.includes('skill') || lower.includes('know') || lower.includes('tech')) return faqResponses['skills'];
  if (lower.includes('contact') || lower.includes('email') || lower.includes('linkedin') || lower.includes('reach')) return faqResponses['contact'];
  if (lower.includes('experience') || lower.includes('timeline') || lower.includes('journey')) return faqResponses['experience'];
  if (lower.includes('education') || lower.includes('college') || lower.includes('study') || lower.includes('student')) return faqResponses['education'];
  if (lower.includes('resume') || lower.includes('cv')) return faqResponses['resume'];
  if (lower.includes('hire') || lower.includes('freelance') || lower.includes('job') || lower.includes('intern')) return faqResponses['hire'];
  return defaultResponse;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "👋 Hi! I'm Naveen's AI assistant. Ask me anything about his work!" },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const timeoutRef = useRef(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      const response = getResponse(userMsg);
      setMessages((prev) => [...prev, { role: 'bot', text: response }]);
    }, 600);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI Assistant"
      >
        {isOpen ? <HiX size={24} /> : <HiChat size={24} />}
      </motion.button>

      {/* Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-widget"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="chatbot-header">
              <span className="chatbot-avatar">🤖</span>
              <div>
                <span className="chatbot-name">Ask Naveen AI</span>
                <span className="chatbot-status">Online</span>
              </div>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`chatbot-msg ${msg.role}`}>
                  <div className="chatbot-msg-text">{msg.text}</div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form className="chatbot-input" onSubmit={handleSend}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Naveen..."
              />
              <button type="submit" aria-label="Send">
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
