import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { GraduationCap, Mail, Lock, User, AlertCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFirstAdmin, setIsFirstAdmin] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { 
      setError('Password must be at least 6 characters'); 
      return; 
    }
    setLoading(true);
    const success = await signup(name, email, password, isFirstAdmin);
    setLoading(false);
    if (success) navigate('/dashboard');
    else setError('Signup failed. Email in use or server error.');
  };

  const adminFlag = localStorage.getItem('adminCreated') === null;

  return (
    <div className="min-h-screen gradient-dark flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <GraduationCap className="h-10 w-10 text-primary" />
            <span className="text-2xl font-bold font-display text-foreground">QuickNotes</span>
          </Link>
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Create account</h1>
          <p className="text-muted-foreground">Start your study journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-lg p-3">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@school.com" className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 6 characters" className="pl-10 bg-secondary border-border text-foreground placeholder:text-muted-foreground" required />
            </div>
          </div>
          
          {adminFlag && (
            <div className="space-y-2 p-3 bg-primary/5 rounded-lg border border-primary/20">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="first-admin" 
                  checked={isFirstAdmin}
                  onCheckedChange={(checked) => setIsFirstAdmin(!!checked)}
                />
                <Label htmlFor="first-admin" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  First time setup? Create admin account
                </Label>
              </div>
              <p className="text-xs text-muted-foreground ml-6">
                <Shield className="h-3 w-3 inline mr-1" />
                This will be your only admin account. Check to get admin access.
              </p>
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full gradient-gold text-primary-foreground border-0">
            {loading ? 'Creating account...' : 'Create account'}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;

