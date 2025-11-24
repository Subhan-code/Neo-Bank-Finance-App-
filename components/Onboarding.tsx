import React, { useState } from 'react';
import { ArrowRight, Sparkles, TrendingUp, CreditCard } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const STEPS = [
  {
    id: 0,
    preTitle: "Welcome to NeoBank",
    title: "Banking",
    highlight: "Reimagined.",
    description: "Experience the future of finance with zero friction, instant transfers, and total control over your money.",
    icon: <Sparkles className="w-8 h-8 text-black" />,
    iconBg: "bg-[#ccff00]",
    highlightColor: "text-[#ccff00]",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 1,
    preTitle: "Smart Analytics",
    title: "Track Every",
    highlight: "Penny.",
    description: "Gain deep insights into your spending habits with our advanced analytics dashboard and real-time alerts.",
    icon: <TrendingUp className="w-8 h-8 text-white" />,
    iconBg: "bg-blue-600",
    highlightColor: "text-blue-500",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    preTitle: "Virtual Cards",
    title: "Cards for",
    highlight: "Everyone.",
    description: "Create unlimited virtual cards for safe online shopping, subscriptions, and one-time payments.",
    icon: <CreditCard className="w-8 h-8 text-white" />,
    iconBg: "bg-purple-600",
    highlightColor: "text-purple-500",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80"
  }
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = STEPS[currentStep];

  return (
    <div className="h-full flex flex-col bg-black text-white relative overflow-hidden">
        {/* Background Images with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
             {STEPS.map((s, index) => (
                <div 
                    key={s.id}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${currentStep === index ? 'opacity-60' : 'opacity-0'}`}
                >
                    <img src={s.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/80 to-black"></div>
                </div>
             ))}
        </div>

        {/* Skip Button */}
        <div className="absolute top-8 right-6 z-50">
            {currentStep < STEPS.length - 1 && (
                <button 
                    onClick={handleSkip}
                    className="text-gray-400 text-sm font-medium hover:text-white transition-colors px-4 py-2 rounded-full bg-white/10 backdrop-blur-md"
                >
                    Skip
                </button>
            )}
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col justify-end px-8 pb-12 z-10 relative">
            
            {/* Icon */}
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg transition-all duration-500 transform ${isAnimating ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'} ${step.iconBg}`}>
                {step.icon}
            </div>

            {/* Text Content */}
            <div className={`transition-all duration-500 transform ${isAnimating ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'}`}>
                <span className="text-[#ccff00] font-bold tracking-wider text-sm uppercase mb-2 block">{step.preTitle}</span>
                <h1 className="text-5xl font-bold leading-tight mb-4 tracking-tight">
                    {step.title} <br />
                    <span className={step.highlightColor}>{step.highlight}</span>
                </h1>
                <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xs">
                    {step.description}
                </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
                {/* Dots */}
                <div className="flex gap-2">
                    {STEPS.map((_, index) => (
                        <div 
                            key={index}
                            className={`h-2 rounded-full transition-all duration-300 ${currentStep === index ? 'w-8 ' + step.highlightColor.replace('text', 'bg') : 'w-2 bg-gray-700'}`}
                        />
                    ))}
                </div>

                {/* Action Button */}
                <button 
                    onClick={handleNext}
                    className={`group relative py-4 px-6 rounded-2xl font-bold text-lg flex items-center gap-3 overflow-hidden transition-all active:scale-95 ${currentStep === STEPS.length - 1 ? 'bg-[#ccff00] text-black pr-8 pl-8' : 'bg-white/10 backdrop-blur-md text-white hover:bg-white/20'}`}
                >
                    <span>{currentStep === STEPS.length - 1 ? 'Get Started' : 'Next'}</span>
                    {currentStep === STEPS.length - 1 ? (
                        <ArrowRight className="w-5 h-5" />
                    ) : (
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    )}
                </button>
            </div>
        </div>
    </div>
  );
};

export default Onboarding;