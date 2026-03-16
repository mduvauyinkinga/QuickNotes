import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { sampleQuizQuestions } from '@/data/mockData';
import { SUBSCRIPTION_LIMITS } from '@/types';
import { GraduationCap, ArrowLeft, BookOpen, FileText, Brain, Lock, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ModuleView = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const { user, incrementPapersAccessed, canAccessPaper } = useAuth();
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [activePaper, setActivePaper ] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const module = modules.find((m) => m.id === moduleId);
  const moduleLessons = lessons.filter((l) => l.moduleId === moduleId);
  const modulePapers = pastPapers.filter((p) => p.moduleId === moduleId);

  if (!module || !user) return null;

  const limits = SUBSCRIPTION_LIMITS[user.subscription];
  const currentLesson = moduleLessons.find((l) => l.id === selectedLesson);
  const currentPaper = modulePapers.find((p) => p.id === activePaper);

  const handleOpenPaper = (paperId: string) => {
    if (!canAccessPaper()) return;
    incrementPapersAccessed();
    setActivePaper(paperId);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <div className="min-h-screen gradient-dark">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{module.icon}</span>
            <h1 className="text-xl font-display font-bold text-foreground">{module.name}</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="lessons" className="space-y-6">
          <TabsList className="bg-secondary border border-border">
            <TabsTrigger value="lessons" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BookOpen className="h-4 w-4 mr-1" /> Lessons
            </TabsTrigger>
            <TabsTrigger value="papers" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <FileText className="h-4 w-4 mr-1" /> Past Papers
            </TabsTrigger>
          </TabsList>

          {/* Lessons Tab */}
          <TabsContent value="lessons" className="space-y-4">
            {!selectedLesson ? (
              <div className="grid gap-3">
                {moduleLessons.map((lesson, i) => (
                  <button
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson.id)}
                    className="glass-card rounded-xl p-5 text-left hover:border-primary/30 transition-all animate-fade-in flex items-center justify-between"
                    style={{ animationDelay: `${0.05 * i}s` }}
                  >
                    <div>
                      <span className="text-xs text-muted-foreground">Lesson {lesson.order}</span>
                      <h3 className="text-foreground font-semibold">{lesson.title}</h3>
                    </div>
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <Button variant="ghost" onClick={() => setSelectedLesson(null)} className="text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="h-4 w-4 mr-2" /> Back to lessons
                </Button>
                {currentLesson && (
                  <div className="glass-card rounded-xl p-6 animate-fade-in">
                    <span className="text-xs text-muted-foreground">Lesson {currentLesson.order}</span>
                    <h2 className="text-2xl font-display font-bold text-foreground mb-4">{currentLesson.title}</h2>
                    <div className="prose prose-invert max-w-none">
                      {currentLesson.content.split('\n').map((line, i) => {
                        if (line.startsWith('## ')) return <h3 key={i} className="text-lg font-bold text-primary mt-4 mb-2 font-sans">{line.replace('## ', '')}</h3>;
                        if (line.startsWith('- ')) return <p key={i} className="text-muted-foreground ml-4 my-1">• {line.replace('- ', '')}</p>;
                        if (line.startsWith('→')) return <p key={i} className="text-primary ml-4 my-1">{line}</p>;
                        if (line.trim() === '') return <br key={i} />;
                        return <p key={i} className="text-foreground my-1">{line}</p>;
                      })}
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                      <Link
                        to={`/ai?topic=${encodeURIComponent(currentLesson.title)}&module=${encodeURIComponent(module.name)}`}
                        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                      >
                        <Brain className="h-4 w-4" /> Ask AI about this lesson
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Past Papers Tab */}
          <TabsContent value="papers" className="space-y-4">
            {!activePaper ? (
              <div className="grid gap-3">
                {modulePapers.length === 0 && (
                  <p className="text-muted-foreground text-center py-12">No past papers available yet.</p>
                )}
                {modulePapers.map((paper, i) => {
                  const locked = !canAccessPaper();
                  return (
                    <button
                      key={paper.id}
                      onClick={() => !locked && handleOpenPaper(paper.id)}
                      disabled={locked}
                      className={`glass-card rounded-xl p-5 text-left transition-all animate-fade-in flex items-center justify-between ${locked ? 'opacity-50' : 'hover:border-primary/30'}`}
                      style={{ animationDelay: `${0.05 * i}s` }}
                    >
                      <div>
                        <h3 className="text-foreground font-semibold">{paper.title}</h3>
                        <span className="text-xs text-muted-foreground">{paper.questions.length} questions</span>
                      </div>
                      {locked ? <Lock className="h-5 w-5 text-muted-foreground" /> : <FileText className="h-5 w-5 text-muted-foreground" />}
                    </button>
                  );
                })}
                {!canAccessPaper() && (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground mb-2">You've reached your daily paper limit.</p>
                    <Link to="/pricing" className="text-primary text-sm hover:underline">Upgrade for more access</Link>
                  </div>
                )}
              </div>
            ) : currentPaper ? (
              <div className="space-y-4">
                <Button variant="ghost" onClick={() => { setActivePaper(null); setShowResults(false); }} className="text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="h-4 w-4 mr-2" /> Back to papers
                </Button>
                <div className="glass-card rounded-xl p-6 animate-fade-in">
                  <h2 className="text-xl font-display font-bold text-foreground mb-6">{currentPaper.title}</h2>
                  <div className="space-y-6">
                    {currentPaper.questions.map((q, qi) => (
                      <div key={q.id} className="space-y-3">
                        <div className="flex items-start gap-3">
                          <span className="text-primary font-bold">{qi + 1}.</span>
                          <div className="flex-1">
                            <p className="text-foreground font-medium mb-2">{q.question} <span className="text-muted-foreground text-xs">({q.marks} marks)</span></p>
                            {q.options && (
                              <div className="grid gap-2">
                                {q.options.map((opt) => {
                                  const selected = answers[q.id] === opt;
                                  const isCorrect = showResults && opt === q.answer;
                                  const isWrong = showResults && selected && opt !== q.answer;
                                  return (
                                    <button
                                      key={opt}
                                      onClick={() => !showResults && setAnswers({ ...answers, [q.id]: opt })}
                                      className={`text-left p-3 rounded-lg border transition-colors text-sm ${
                                        isCorrect ? 'border-success bg-success/10 text-foreground' :
                                        isWrong ? 'border-destructive bg-destructive/10 text-foreground' :
                                        selected ? 'border-primary bg-primary/10 text-foreground' :
                                        'border-border bg-secondary text-muted-foreground hover:border-primary/50'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2">
                                        {isCorrect && <CheckCircle className="h-4 w-4 text-success shrink-0" />}
                                        {isWrong && <XCircle className="h-4 w-4 text-destructive shrink-0" />}
                                        {opt}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {!showResults ? (
                    <Button onClick={() => setShowResults(true)} className="mt-6 gradient-gold text-primary-foreground border-0">
                      Check Answers
                    </Button>
                  ) : (
                    <div className="mt-6 pt-4 border-t border-border">
                      <p className="text-foreground font-semibold">
                        Score: {currentPaper.questions.filter((q) => answers[q.id] === q.answer).length}/{currentPaper.questions.length}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ModuleView;

