import { useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { GraduationCap, ArrowLeft, Send, ImagePlus, Sparkles, BookOpen, HelpCircle, Lock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  image?: string;
}

const AI_RESPONSES: Record<string, string> = {
  quiz: "Here's a quick quiz based on your topic:\n\n**Q1:** What is the main concept discussed?\nA) Option A  B) Option B  C) Option C  D) Option D\n\n**Q2:** Which formula is most relevant?\nA) E=mc²  B) F=ma  C) V=IR  D) a²+b²=c²\n\n**Q3:** True or False: The concept applies universally?\n\nTry answering these and I'll check your work! 📝",
  summary: "📋 **Summary:**\n\nThis topic covers the fundamental principles and key formulas you need to know. The core ideas revolve around understanding relationships between variables, applying theoretical concepts to practical problems, and using mathematical frameworks to solve questions.\n\n**Key Takeaways:**\n• Understand the core definitions\n• Memorize essential formulas\n• Practice with worked examples\n• Review past paper patterns",
  default: "Great question! Let me help you understand this better.\n\nThe key thing to remember is that this concept builds on foundational principles. Break it down step by step:\n\n1. **Identify** what you're solving for\n2. **Recall** the relevant formula or concept\n3. **Apply** it to the specific problem\n4. **Check** your answer makes sense\n\nWould you like me to create a **Quiz** or **Summary** for this topic? 🎯",
};

const AiAssistant = () => {
  const { user, canAccessAi, incrementAiQuestions } = useAuth();
  const [searchParams] = useSearchParams();
  const topic = searchParams.get('topic') || '';
  const moduleParam = searchParams.get('module') || '';
  
  const [messages, setMessages] = useState<Message[]>(() => {
    if (topic) {
      return [
        { id: '0', role: 'ai', content: `I'm ready to help you with **${topic}** (${moduleParam}). Ask me anything, upload a screenshot, or choose:\n\n• **Quiz** — Test your knowledge\n• **Summary** — Get a quick overview` },
      ];
    }
    return [
      { id: '0', role: 'ai', content: "👋 Hi! I'm your AI study assistant. You can:\n\n• **Type a question** about any module\n• **Upload a screenshot** of work you need help with\n• Ask me for a **Quiz** or **Summary**\n\nWhat would you like help with?" },
    ];
  });
  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleSend = () => {
    if ((!input.trim() && !imagePreview) || !canAccessAi()) return;

    const success = incrementAiQuestions();
    if (!success) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input || 'Help with this:',
      image: imagePreview || undefined,
    };

    const lower = input.toLowerCase();
    let responseType: 'quiz' | 'summary' | 'default' = 'default';
    if (lower.includes('quiz') || lower.includes('test') || lower.includes('question')) responseType = 'quiz';
    else if (lower.includes('summary') || lower.includes('summarize') || lower.includes('summarise')) responseType = 'summary';

    const aiMsg: Message = {
      id: crypto.randomUUID(),
      role: 'ai',
      content: AI_RESPONSES[responseType],
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput('');
    setImagePreview(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const aiLimited = !canAccessAi();

  return (
    <div className="min-h-screen gradient-dark flex flex-col">
      <header className="border-b border-border px-6 py-4 shrink-0">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h1 className="text-lg font-display font-bold text-foreground">AI Assistant</h1>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">
            {user.aiQuestionsUsedToday}/{user.subscription === 'standard' ? '5' : '∞'} questions used
          </span>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-[80%] rounded-xl p-4 ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'glass-card'
              }`}>
                {msg.image && (
                  <img src={msg.image} alt="Uploaded" className="rounded-lg mb-3 max-h-48 object-cover" />
                )}
                <div className="whitespace-pre-wrap text-sm">
                  {msg.content.split(/(\*\*.*?\*\*)/).map((part, i) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <strong key={i} className={msg.role === 'ai' ? 'text-primary' : ''}>{part.slice(2, -2)}</strong>;
                    }
                    return <span key={i}>{part}</span>;
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 pb-2 shrink-0">
        <div className="max-w-4xl mx-auto flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => { setInput('Give me quiz questions'); }}
            className="border-border text-muted-foreground hover:text-foreground hover:border-primary/50 text-xs"
            disabled={aiLimited}
          >
            <HelpCircle className="h-3 w-3 mr-1" /> Quiz
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => { setInput('Give me a summary'); }}
            className="border-border text-muted-foreground hover:text-foreground hover:border-primary/50 text-xs"
            disabled={aiLimited}
          >
            <BookOpen className="h-3 w-3 mr-1" /> Summary
          </Button>
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border px-6 py-4 shrink-0">
        <div className="max-w-4xl mx-auto">
          {aiLimited && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 bg-secondary rounded-lg p-3">
              <Lock className="h-4 w-4 text-destructive" />
              Daily AI limit reached. <Link to="/pricing" className="text-primary hover:underline">Upgrade</Link> for unlimited access.
            </div>
          )}
          {imagePreview && (
            <div className="relative inline-block mb-3">
              <img src={imagePreview} alt="Preview" className="h-20 rounded-lg" />
              <button onClick={() => setImagePreview(null)} className="absolute -top-2 -right-2 bg-destructive rounded-full p-0.5">
                <X className="h-3 w-3 text-foreground" />
              </button>
            </div>
          )}
          <div className="flex gap-2">
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <Button
              variant="outline"
              size="icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={aiLimited}
              className="border-border text-muted-foreground hover:text-foreground shrink-0"
            >
              <ImagePlus className="h-4 w-4" />
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={aiLimited ? 'Limit reached' : 'Ask me anything...'}
              disabled={aiLimited}
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
            <Button
              onClick={handleSend}
              disabled={aiLimited || (!input.trim() && !imagePreview)}
              className="gradient-gold text-primary-foreground border-0 shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;

