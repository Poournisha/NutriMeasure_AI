import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Bot, User, Loader2, RotateCcw, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import AppLayout from '@/components/layouts/AppLayout';
import { sendChatMessage } from '@/api/api';
import type { ChatMessage } from '@/types/types';

const EXAMPLE_QUESTIONS = [
  'How much protein should I take daily?',
  'Can I eat dosa after gym?',
  'Suggest a low-calorie dinner for hostel students.',
  'What Indian foods are rich in iron?',
  'How many calories are in 3 idlis with sambar?',
  'What is a good breakfast for weight loss?',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `**Welcome to NutriVision AI Chatbot!** 🥗

I'm your personal AI nutrition assistant powered by Google Gemini. I specialize in:

- **Indian hostel food nutrition** — idli, dosa, rice, dal, chapati & more
- **Personalized dietary advice** based on your BMI and goals  
- **Calorie & macro queries** for specific meals
- **Deficiency management** — protein, iron, calcium, vitamins
- **Pre/post workout nutrition** for active students

Ask me anything about nutrition, food, or healthy eating!`,
  timestamp: new Date(),
};

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === 'user';
  return (
    <div className={cn('flex gap-3', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div className={cn(
        'w-7 h-7 flex items-center justify-center shrink-0 mt-0.5',
        isUser ? 'bg-primary' : 'bg-secondary border border-border'
      )}>
        {isUser
          ? <User className="w-3.5 h-3.5 text-primary-foreground" />
          : <Bot className="w-3.5 h-3.5 text-foreground" />}
      </div>
      <div className={cn(
        'max-w-[80%] px-4 py-3 text-sm border',
        isUser
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card text-foreground border-border'
      )}>
        {/* Render simple markdown-like bold */}
        <div className="whitespace-pre-wrap break-words leading-relaxed">
          {msg.content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i}>{part.slice(2, -2)}</strong>;
            }
            return <span key={i}>{part}</span>;
          })}
        </div>
        <p className={cn(
          'text-xs mt-1.5',
          isUser ? 'text-primary-foreground/60' : 'text-muted-foreground'
        )}>
          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setInput('');

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    // Build history for context (last 6 messages, excluding welcome)
    const history = messages
      .filter(m => m.id !== 'welcome')
      .slice(-6)
      .map(m => ({ role: m.role, content: m.content }));

    const reply = await sendChatMessage(content, history);
    const assistantMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: reply,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, assistantMsg]);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const reset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  return (
    <AppLayout>
      <div className="px-4 md:px-8 py-8 max-w-3xl mx-auto space-y-4 flex flex-col" style={{ minHeight: 'calc(100vh - 60px)' }}>

        {/* Header */}
        <div className="border-b border-border pb-4 shrink-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">AI Nutrition Chatbot</h1>

              <Badge className="font-mono text-xs bg-success/10 text-success border-success/30">Groq Powered</Badge>
            </div>
            <Button variant="outline" onClick={reset} className="rounded-none text-xs h-8">
              <RotateCcw className="w-3 h-3 mr-1" /> New Chat
            </Button>
          </div>
          <p className="text-muted-foreground text-sm mt-1">Ask about Indian food nutrition, hostel meals, BMI, and dietary advice.</p>
        </div>

        {/* Example questions */}
        <div className="shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-3.5 h-3.5 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Quick questions:</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {EXAMPLE_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                disabled={loading}
                className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 border border-border hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Chat messages */}
        <div className="flex-1 border border-border bg-card min-h-96 max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <MessageBubble key={msg.id} msg={msg} />
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="w-7 h-7 flex items-center justify-center shrink-0 bg-secondary border border-border">
                <Bot className="w-3.5 h-3.5 text-foreground" />
              </div>
              <div className="bg-card border border-border px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-mono">Gemini is thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="shrink-0 border border-border bg-card p-3 flex gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about nutrition, hostel foods, BMI, or dietary advice..."
            className="flex-1 min-w-0 resize-none rounded-none text-sm min-h-12 max-h-32"
            disabled={loading}
            rows={2}
          />
          <Button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 shrink-0 self-end h-12"
          >
            {loading
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <Send className="w-4 h-4" />}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center shrink-0">
          Press Enter to send · Shift+Enter for new line · Powered by Groq llama-3.3-70b
        </p>
      </div>
    </AppLayout>
  );
}
