import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { GraduationCap, ArrowLeft, Check, Crown, Zap, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SubscriptionTier } from '@/types';

const plans: { tier: SubscriptionTier; name: string; price: string; icon: React.ElementType; features: string[]; gradient: string; popular?: boolean }[] = [
  {
    tier: 'standard',
    name: 'Standard',
    price: 'Free',
    icon: Star,
    gradient: 'bg-secondary',
    features: [
      '2 question papers per day',
      'Access to all lessons',
'10 AI questions per day',
      'Limited summaries',
    ],
  },
  {
    tier: 'boost',
    name: 'Boost',
    price: 'R49/mo',
    icon: Zap,
    gradient: 'gradient-boost',
    popular: true,
    features: [
      '20+ question papers per day',
      'Full AI access',
      'AI-generated summaries',
      'AI-generated quizzes',
      'Priority support',
    ],
  },
  {
    tier: 'premium',
    name: 'Premium',
    price: 'R99/mo',
    icon: Crown,
    gradient: 'gradient-premium',
    features: [
      'Unlimited question papers',
      'Unlimited AI access',
      'All AI features',
      'Offline access',
      'Priority support',
      'Early access to new content',
    ],
  },
];

const Pricing = () => {
  const { user, updateSubscription, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen gradient-dark">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-primary" />
            <h1 className="text-lg font-display font-bold text-foreground">Subscription Plans</h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-foreground mb-3">Choose Your Plan</h2>
          <p className="text-muted-foreground">Unlock your full study potential</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => {
            const isCurrentPlan = user?.subscription === plan.tier;
            return (
              <div
                key={plan.tier}
                className={`rounded-xl p-6 animate-fade-in relative ${
                  plan.popular ? 'border-2 border-boost glow-gold' : 'glass-card'
                }`}
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full gradient-boost text-foreground text-xs font-semibold">
                    Most Popular
                  </div>
                )}
                <div className={`w-12 h-12 rounded-lg ${plan.gradient} flex items-center justify-center mb-4`}>
                  <plan.icon className={`h-6 w-6 ${plan.tier === 'standard' ? 'text-muted-foreground' : plan.tier === 'premium' ? 'text-primary-foreground' : 'text-foreground'}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                <p className="text-3xl font-bold text-foreground mb-6">{plan.price}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                {isAuthenticated ? (
                  <Button
                    onClick={() => updateSubscription(plan.tier)}
                    disabled={isCurrentPlan}
                    className={`w-full border-0 ${
                      isCurrentPlan
                        ? 'bg-secondary text-muted-foreground'
                        : plan.popular
                        ? 'gradient-boost text-foreground'
                        : plan.tier === 'premium'
                        ? 'gradient-gold text-primary-foreground'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {isCurrentPlan ? 'Current Plan' : plan.price === 'Free' ? 'Downgrade' : 'Upgrade'}
                  </Button>
                ) : (
                  <Link to="/signup">
                    <Button className="w-full gradient-gold text-primary-foreground border-0">
                      Get Started
                    </Button>
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Pricing;
