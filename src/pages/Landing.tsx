import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import ThemeToggle from '@/components/ThemeToggle';
import { BookOpen, Brain, FileText, Sparkles, ChevronRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const features = [
    { icon: BookOpen, title: 'Organized Notes', desc: 'Browse notes by module, structured into clear lessons.' },
    { icon: Brain, title: 'AI Assistant', desc: 'Ask questions, upload screenshots, get instant help.' },
    { icon: FileText, title: 'Past Papers', desc: 'Practice with real exam questions and test yourself.' },
    { icon: Sparkles, title: 'AI Summaries', desc: 'Get AI-generated summaries and quiz questions.' },
  ];

  return (
    <div className="min-h-screen gradient-dark">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-display text-foreground">QuickNotes</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" onClick={() => navigate('/login')} className="text-muted-foreground hover:text-foreground">
            Login
          </Button>
          <Button onClick={() => navigate('/dashboard')} className="gradient-gold text-primary-foreground border-0">
            Dashboard
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-20 pb-32 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-muted-foreground text-sm mb-8 animate-fade-in">
          <Sparkles className="h-4 w-4 text-primary" />
          AI-Powered Study Platform
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 animate-fade-in text-foreground leading-tight">
          Study <span className="text-gradient-gold">Smarter</span>,<br />Not Harder
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Access organized notes, practice with past papers, and get instant AI help — all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <Button size="lg" onClick={() => navigate('/signup')} className="gradient-gold text-primary-foreground border-0 text-lg px-8 py-6 glow-gold">
            Get Started Free <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/pricing')} className="border-border text-foreground hover:bg-secondary text-lg px-8 py-6">
            View Plans
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-32 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="glass-card rounded-xl p-6 animate-fade-in hover:border-primary/30 transition-colors"
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <div className="w-12 h-12 rounded-lg gradient-gold flex items-center justify-center mb-4">
                <f.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2 font-sans">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">QuickNotes © 2024</span>
          </div>
          <Link to="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
