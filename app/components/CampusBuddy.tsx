'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, GraduationCap, Sparkles } from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────
type ChatStep = 'ASK_NAME' | 'QUICK_REPLY' | 'CONVERSATION';
type Sender = 'bot' | 'user';

interface ChatMessage {
  id: string;
  sender: Sender;
  text: string;
  timestamp: Date;
}

type QuickReplyKey = 'Admissions' | 'About Fees' | 'School Info' | 'Contact Us';

// ── Scripted content ───────────────────────────────────────────────────────
const QUICK_REPLIES: QuickReplyKey[] = ['Admissions', 'About Fees', 'School Info', 'Contact Us'];

const SCRIPTED_RESPONSES: Record<QuickReplyKey, string> = {
  'Admissions':
    "St. Mary's accepts students from Nursery to Class 5. 🎓 The entrance exam is held every January. You can register online via our portal or walk in to the school office. Documents needed: Birth Certificate, previous TC, and a passport photo.",
  'About Fees':
    "Our fees are charged term-wise across 3 terms per year. 💛 We offer sibling concessions and merit-based scholarships. Full fee details are shared at the time of admission confirmation. No hidden charges!",
  'School Info':
    "St. Mary's Convent was established in 1998 with the motto 'Light to Enlighten'. 🌟 We are CBSE-affiliated, located in Sector 12, New Delhi, with 500+ students across Nursery to Class 5 and 4 Houses: Red, Blue, Green & Yellow.",
  'Contact Us':
    "You can reach us at 📞 +91 90000 11111 or ✉️ admin@stmarys.edu.in. Our office is open Monday–Saturday, 8 AM to 2 PM. Address: Sector 12, New Delhi — 110001.",
};

const FALLBACK_RESPONSE =
  "Thanks for reaching out! 🙏 Our admin team will get back to you soon. You can also call us at +91 90000 11111 or visit the school office (Mon–Sat, 8 AM–2 PM).";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'bot',
    text: "👋 Welcome to St. Mary's Convent! Before we begin, may I know your name?",
    timestamp: new Date(),
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────
function matchScriptedResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('admission') || lower.includes('enroll') || lower.includes('class') || lower.includes('register'))
    return SCRIPTED_RESPONSES['Admissions'];
  if (lower.includes('fee') || lower.includes('cost') || lower.includes('payment') || lower.includes('scholarship'))
    return SCRIPTED_RESPONSES['About Fees'];
  if (lower.includes('school') || lower.includes('estab') || lower.includes('about') || lower.includes('history') || lower.includes('motto'))
    return SCRIPTED_RESPONSES['School Info'];
  if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('address') || lower.includes('office'))
    return SCRIPTED_RESPONSES['Contact Us'];
  return FALLBACK_RESPONSE;
}

function formatTimestamp(ts: Date, _tick: number): string {
  const seconds = Math.floor((Date.now() - ts.getTime()) / 1000);
  if (seconds < 60) return 'less than a minute ago';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  return `${Math.floor(minutes / 60)}h ago`;
}

function newMessage(sender: Sender, text: string): ChatMessage {
  return { id: `${Date.now()}-${Math.random()}`, sender, text, timestamp: new Date() };
}

// ── Sub-components ─────────────────────────────────────────────────────────
function BotBubble({ msg, tick }: { msg: ChatMessage; tick: number }) {
  return (
    <div className="flex items-start gap-2">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-700 to-blue-700 flex items-center justify-center flex-shrink-0 mt-0.5">
        <GraduationCap className="w-3.5 h-3.5 text-white" />
      </div>
      <div>
        <div className="bg-slate-100 text-slate-800 text-sm px-3 py-2 rounded-2xl rounded-tl-sm max-w-[85%] leading-relaxed">
          {msg.text}
        </div>
        <p className="text-[10px] text-slate-400 mt-0.5 ml-1">{formatTimestamp(msg.timestamp, tick)}</p>
      </div>
    </div>
  );
}

function UserBubble({ msg, tick }: { msg: ChatMessage; tick: number }) {
  return (
    <div className="flex justify-end">
      <div>
        <div className="bg-purple-600 text-white text-sm px-3 py-2 rounded-2xl rounded-tr-sm max-w-[85%] leading-relaxed">
          {msg.text}
        </div>
        <p className="text-[10px] text-slate-400 mt-0.5 text-right mr-1">{formatTimestamp(msg.timestamp, tick)}</p>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function CampusBuddy() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>('ASK_NAME');
  const [visitorName, setVisitorName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [freeInput, setFreeInput] = useState('');
  const [tick, setTick] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 30_000);
    return () => clearInterval(id);
  }, []);

  function appendMessage(sender: Sender, text: string) {
    setMessages(prev => [...prev, newMessage(sender, text)]);
  }

  function handleNameSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = nameInput.trim();
    if (!name) return;
    setVisitorName(name);
    appendMessage('user', name);
    setTimeout(() => {
      appendMessage(
        'bot',
        `Hi ${name}! 😊 Great to meet you. How can I help you today? Pick a topic below or type your question.`,
      );
      setStep('QUICK_REPLY');
    }, 400);
    setNameInput('');
  }

  function handleQuickReply(key: QuickReplyKey) {
    appendMessage('user', key);
    setTimeout(() => {
      appendMessage('bot', SCRIPTED_RESPONSES[key]);
      setStep('CONVERSATION');
    }, 400);
  }

  function handleFreeTextSend() {
    const text = freeInput.trim();
    if (!text) return;
    appendMessage('user', text);
    setTimeout(() => {
      appendMessage('bot', matchScriptedResponse(text));
    }, 400);
    setFreeInput('');
  }

  function handleFreeKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleFreeTextSend();
  }

  return (
    <>
      {/* ── Chat panel ── */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[460px] max-w-[calc(100vw-24px)] h-[620px] bg-slate-50 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 transition-all duration-300 ease-out origin-bottom-right ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-blue-700 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">Campus Buddy</span>
                <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full">AI</span>
              </div>
              <p className="text-[10px] text-white/70">St. Mary&apos;s Convent</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/70 hover:text-white transition"
            aria-label="Close chat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-slate-50">
          {messages.map(msg =>
            msg.sender === 'bot'
              ? <BotBubble key={msg.id} msg={msg} tick={tick} />
              : <UserBubble key={msg.id} msg={msg} tick={tick} />
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick-reply buttons — shown after name is given */}
        {step === 'QUICK_REPLY' && (
          <div className="px-3 py-2 border-t border-slate-200 bg-white flex flex-wrap gap-2 flex-shrink-0">
            {QUICK_REPLIES.map(key => (
              <button
                key={key}
                onClick={() => handleQuickReply(key)}
                className="text-xs font-medium px-3 py-1.5 border border-purple-200 text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-full transition"
              >
                {key}
              </button>
            ))}
          </div>
        )}

        {/* Name input — step 1 */}
        {step === 'ASK_NAME' && (
          <form
            onSubmit={handleNameSubmit}
            className="px-3 py-3 border-t border-slate-200 bg-white flex gap-2 flex-shrink-0"
          >
            <label htmlFor="buddy-name" className="sr-only">Your name</label>
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">👤</span>
              <input
                id="buddy-name"
                type="text"
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                placeholder="Enter your full name"
                className="w-full pl-8 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-slate-400"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold px-4 py-2 rounded-xl transition flex-shrink-0"
            >
              Continue
            </button>
          </form>
        )}

        {/* Free-text input — step 3 */}
        {step === 'CONVERSATION' && (
          <div className="px-3 py-3 border-t border-slate-200 bg-white flex gap-2 flex-shrink-0">
            <input
              type="text"
              value={freeInput}
              onChange={e => setFreeInput(e.target.value)}
              onKeyDown={handleFreeKeyDown}
              placeholder={`Ask anything, ${visitorName}…`}
              className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-slate-400"
            />
            <button
              onClick={handleFreeTextSend}
              aria-label="Send"
              className="w-9 h-9 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 flex items-center justify-center flex-shrink-0 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* ── Floating trigger button ── */}
      <button
        onClick={() => setIsOpen(o => !o)}
        aria-label={isOpen ? 'Close Campus Buddy' : 'Open Campus Buddy'}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-amber-400 hover:bg-amber-300 text-blue-950 shadow-lg shadow-amber-400/40 flex items-center justify-center transition-all duration-200"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
      </button>
    </>
  );
}
