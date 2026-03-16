import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import ThemeToggle from '@/components/ThemeToggle';
import { SUBSCRIPTION_LIMITS } from '@/types';
import { GraduationCap, LogOut, Brain, CreditCard, BookOpen, Shield, Sparkles, Calendar, ScrollText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { AdminModuleCode, AdminYear } from '@/types';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedYear, setSelectedYear] = useState('1');
  const [moduleCodes, setModuleCodes] = useState<AdminModuleCode[]>([]);
  const [years, setYears] = useState<AdminYear[]>([]);

  useEffect(() => {
    const savedModules = localStorage.getItem('quicknotes_module_codes');
    if (savedModules) setModuleCodes(JSON.parse(savedModules));

    const savedYears = localStorage.getItem('quicknotes_years');
    if (savedYears) setYears(JSON.parse(savedYears));
  }, []);

  const yearModules = moduleCodes.filter(m => m.yearId === years.find(y => y.year.toString() === selectedYear)?.id);

  const yearsList = [1,2,3];

  if (!user) return null;

  const limits = SUBSCRIPTION_LIMITS[user.subscription];
  const tierLabel = user.subscription.charAt(0).toUpperCase() + user.subscription.slice(1);

  return (
    <div className="min-h-screen gradient-dark">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" onClick={() => navigate('/login')} className="text-muted-foreground hover:text-foreground">
              Login
            </Button>
            <Link to="/dashboard" className="flex items-center gap-2">
              <GraduationCap className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold font-display text-foreground">QuickNotes</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user.name} · <span className="text-primary">{tierLabel}</span>
            </span>
            <Button variant="ghost" size="sm" onClick={() => navigate('/ai')} className="text-muted-foreground hover:text-foreground">
              <Brain className="h-4 w-4 mr-1" /> AI
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/pricing')} className="text-muted-foreground hover:text-foreground">
              <CreditCard className="h-4 w-4 mr-1" /> Plans
            </Button>
            {user.role === 'admin' && (
              <Button variant="ghost" size="sm" onClick={() => navigate('/admin')} className="text-muted-foreground hover:text-foreground">
                <Shield className="h-4 w-4 mr-1" /> Admin
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => { logout(); navigate('/'); }} className="text-muted-foreground hover:text-foreground">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Hey, {user.name.split(' ')[0]} 👋
          </h1>
          <p className="text-muted-foreground">Pick a year and module</p>
        </div>

        {/* Usage Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">AI Questions</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {user.aiQuestionsUsedToday}<span className="text-muted-foreground text-sm font-normal">/{limits.aiQuestions === 999 ? '∞' : limits.aiQuestions}</span>
            </p>
          </div>
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Papers Today</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {user.papersAccessedToday}<span className="text-muted-foreground text-sm font-normal">/{limits.papers === 999 ? '∞' : limits.papers}</span>
            </p>
          </div>
        </div>

        {/* Years Scroll Table */}
        <div className="mb-8">
          <ScrollArea className="w-full h-20 whitespace-nowrap border rounded-lg p-4">
            <div className="flex gap-4">
              {yearsList.map((year) => (
                <Button
                  key={year}
                  variant={selectedYear === year.toString() ? 'default' : 'outline'}
                  className="h-16 w-24 font-bold text-lg"
                  onClick={() => setSelectedYear(year.toString())}
                >
                  <Calendar className="h-6 w-6 mr-2" />
                  {year}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>

        <h2 className="text-xl font-display font-bold text-foreground mb-4 flex items-center gap-2">
          <ScrollText className="h-5 w-5" />
          {selectedYear}ST YEAR Modules ({yearModules.length})
        </h2>
        {yearModules.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No modules for this year yet. <Link to="/admin" className="text-primary hover:underline">Add in Admin</Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {yearModules.map((mod) => (
              <Link
                key={mod.id}
                to={`/module/${mod.code}`}
                className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all group animate-fade-in"
              >
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">{mod.name}</h3>
                <p className="text-sm text-muted-foreground">{mod.code} - {mod.description}</p>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

