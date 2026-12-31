import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import {
  chatGreeting,
  suggestedQuestions,
  profile,
} from '@/data/portfolioData';

interface Msg {
  from: 'bot' | 'user';
  text: string;
}

function answer(q: string): string {
  const s = q.toLowerCase();
  if (/(education|college|degree|bca|study|school|university|academic)/.test(s))
    return `Vishnupriya is pursuing a BCA at Shree Devi College of Information Science, Mangalore (Mangalore University), 2024–2027, with a CGPA of 9.71, specializing in AI, Big Data and Cyber Security. Earlier, she completed PUC (Commerce) at GHSS Kumbla with 98% and SSLC at St. Monica English Medium School, Kumbla with 87%.`;
  if (/(skill|technolog|stack|language|program)/.test(s))
    return `Her technical skills include Programming (C, C++, Java, Python, R), Web Technologies (HTML, CSS, JavaScript, PHP), Database (SQL), and Frameworks & APIs (Flask, Google Gemini API).`;
  if (/(intern|zephyr|experience|work)/.test(s))
    return `She is currently a Full Stack Web Development Intern at Zephyr Technologies & Solutions Pvt. Ltd., Mangalore (ongoing). The internship gives practical frontend exposure with HTML, CSS and JavaScript, plus full stack development learning alongside the team.`;
  if (/(smartassist|project|assistant)/.test(s))
    return `SmartAssist is her AI-Powered Student Academic Assistant (in progress), built with Python, Flask and the Google Gemini API. It supports students with academic information, topic explanations, summaries, study support and practice questions.`;
  if (/(award|achiev|excel)/.test(s))
    return `She received Academic Excellence Awards in both the first and second years of her BCA for academic performance.`;
  if (/(contact|email|reach|connect|github|linkedin|hire)/.test(s))
    return `You can reach her at ${profile.email}, on GitHub (github.com/vishnupiyaa07) or LinkedIn (linkedin.com/in/vishnupriya.k). She is based in Kasaragod, Kerala, India.`;
  if (/(who|about|yourself|vishnupriya|intro)/.test(s))
    return `${profile.name} is a BCA student specializing in AI, Big Data and Cyber Security at Shree Devi College of Information Science, Mangalore. She enjoys exploring emerging technologies and building practical solutions.`;
  if (/(location|where|live|from|kerala)/.test(s))
    return `She is based in Kasaragod, Kerala, India.`;
  return "I can help with Vishnupriya's education, skills, internship, SmartAssist project, achievements or contact details. Try one of the suggested questions below.";
}

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: 'bot', text: chatGreeting }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { from: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: answer(trimmed) }]);
      setTyping(false);
    }, 700);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        className={`fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-grad text-white shadow-xl shadow-blue-500/30 ${open ? '' : 'pulse-ring'}`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            className="glass fixed bottom-24 right-4 z-[70] flex h-[480px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl sm:right-6"
            style={{ background: 'var(--bg-2)' }}
            role="dialog"
            aria-label="Ask About Vishnupriya"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] bg-grad px-5 py-4">
              <Bot size={20} className="text-white" />
              <div>
                <p className="text-sm font-bold text-white">Ask About Vishnupriya</p>
                <p className="text-[10px] text-blue-100">Rule-based portfolio assistant</p>
              </div>
            </div>

            <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex items-start gap-2 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${m.from === 'bot' ? 'bg-grad text-white' : 'glass'}`} style={m.from === 'user' ? { color: 'var(--text)' } : undefined}>
                    {m.from === 'bot' ? <Bot size={14} /> : <User size={14} />}
                  </span>
                  <p
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.from === 'bot' ? 'glass rounded-tl-sm' : 'bg-grad rounded-tr-sm text-white'
                    }`}
                    style={m.from === 'bot' ? { color: 'var(--text)' } : undefined}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-grad text-white">
                    <Bot size={14} />
                  </span>
                  <span className="glass flex gap-1 rounded-2xl rounded-tl-sm px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B5CF6]" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar">
              {suggestedQuestions.slice(0, 3).map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="shrink-0 rounded-full border border-[#3B82F6]/30 px-3 py-1.5 text-[10px] font-medium text-[#3B82F6] transition-colors hover:bg-[#3B82F6]/10"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--line)] p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects…"
                aria-label="Message"
                className="glass w-full rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#3B82F6]/50"
                style={{ color: 'var(--text)' }}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-grad text-white"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

