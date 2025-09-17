"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const features = [
    {
      icon: "🛡️",
      title: "Quantum Identity Shield",
      description: "Next-gen biometric authentication with quantum encryption protecting your digital identity across all touchpoints.",
      gradient: "from-emerald-400 to-teal-600"
    },
    {
      icon: "🌐",
      title: "Neural Travel Companion",
      description: "AI-powered personal travel assistant that learns your preferences and anticipates your needs in real-time.",
      gradient: "from-violet-400 to-purple-600"
    },
    {
      icon: "⚡",
      title: "Lightning Emergency Network",
      description: "Sub-second emergency response system with instant location broadcasting and automated rescue coordination.",
      gradient: "from-red-400 to-pink-600"
    },
    {
      icon: "🗣️",
      title: "Universal Language Bridge",
      description: "Real-time neural translation with cultural context understanding for seamless global communication.",
      gradient: "from-blue-400 to-cyan-600"
    },
    {
      icon: "🎯",
      title: "Command Central Pro",
      description: "Advanced analytics dashboard for authorities with predictive threat assessment and resource optimization.",
      gradient: "from-orange-400 to-red-600"
    },
    {
      icon: "🚀",
      title: "Hyperspace Experience",
      description: "Ultra-fast, offline-capable progressive web app with quantum sync across all your devices.",
      gradient: "from-indigo-400 to-blue-600"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Neural Onboarding",
      description: "Advanced biometric scanning creates your unique digital identity in under 60 seconds",
      icon: "🧠"
    },
    {
      number: "02", 
      title: "Adaptive Dashboard",
      description: "Your personalized command center learns and evolves with your travel patterns",
      icon: "🎛️"
    },
    {
      number: "03",
      title: "Guardian Network",
      description: "24/7 protection with global emergency response and real-time safety monitoring",
      icon: "🛡️"
    }
  ];

  return (
    <div className="page-content-fullscreen overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15), transparent 40%)`
          }}
        ></div>
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-white pt-16">
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        ></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="opacity-0-start animate-fade-in-down inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 mb-8">
              <span className="text-sm font-medium">🚀 Next-Gen Travel Security Platform</span>
            </div>
            
            <h1 className="opacity-0-start animate-fade-in-up animate-delay-200 text-5xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent leading-tight">
              Smart Tourist
              <span className="block text-4xl sm:text-6xl lg:text-7xl mt-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Neural Network
              </span>
            </h1>
            
            <p className="opacity-0-start animate-fade-in-up animate-delay-400 text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Revolutionary quantum-secured digital identity and neural safety monitoring 
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text font-semibold">
                {" "}redefining the future of intelligent tourism
              </span>
            </p>
            
            <div className="opacity-0-start animate-scale-in animate-delay-500 flex flex-col sm:flex-row gap-6 justify-center mt-12">
              <Link href="/dashboard">
                <Button className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-semibold text-lg rounded-2xl neural-interactive hover-button-pulse">
                  <span className="relative z-10">Launch Neural Hub</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="px-8 py-4 bg-white/5 backdrop-blur-lg border-white/20 text-white hover:bg-white/10 font-semibold text-lg rounded-2xl neural-interactive">
                  Explore Technology
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full">
            <div className="w-1 h-3 bg-white/60 rounded-full mx-auto mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="opacity-0-start animate-fade-in-up text-4xl sm:text-5xl font-bold text-white mb-6">
              Revolutionary
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text"> Capabilities</span>
            </h2>
            <p className="opacity-0-start animate-fade-in-up animate-delay-200 text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced neural technologies combined with quantum security to create an unprecedented travel safety ecosystem
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`opacity-0-start animate-fade-in-up animate-delay-${Math.min(index * 100 + 300, 700)} group relative neural-glass p-8 rounded-2xl hover-card-lift overflow-hidden`}
              >
                <div className="absolute inset-0 neural-data-flow rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="text-5xl mb-6 filter group-hover:scale-110 transition-transform duration-300 hover-icon-bounce">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                
                <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-32 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="opacity-0-start animate-fade-in-up text-4xl sm:text-5xl font-bold text-white mb-6">
              Neural
              <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text"> Activation</span>
            </h2>
            <p className="opacity-0-start animate-fade-in-up animate-delay-200 text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced three-phase neural integration protocol for seamless travel security
            </p>
          </div>
          
          <div className="relative">
            {/* Connection lines */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 opacity-30 neural-data-flow"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {steps.map((step, index) => (
                <div key={index} className={`opacity-0-start animate-scale-in animate-delay-${(index + 1) * 200} relative group`}>
                  <div className="text-center">
                    <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl mb-8 neural-interactive neural-pulse">
                      <span className="text-3xl font-bold text-white">{step.number}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
                    </div>
                    
                    <div className="text-4xl mb-6 hover-icon-bounce">{step.icon}</div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed max-w-md mx-auto">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Pulse effect */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-gradient-to-r from-purple-900 via-slate-900 to-cyan-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 neural-data-flow"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="opacity-0-start animate-fade-in-up text-4xl sm:text-6xl font-bold text-white mb-8">
            Ready to Enter the
            <span className="block text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text">
              Neural Future?
            </span>
          </h2>
          <p className="opacity-0-start animate-fade-in-up animate-delay-300 text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join the elite network of quantum-secured travelers experiencing the next evolution of intelligent tourism
          </p>
          
          <div className="opacity-0-start animate-scale-in animate-delay-500 space-y-6">
            <Link href="/dashboard">
              <Button className="group relative px-12 py-6 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:from-purple-600 hover:via-pink-600 hover:to-cyan-600 text-white font-bold text-xl rounded-2xl neural-interactive hover-button-pulse">
                <span className="relative z-10">Activate Neural Hub</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
              </Button>
            </Link>
            
            <p className="text-sm text-gray-400">
              🔒 Quantum-encrypted • ⚡ Instant activation • 🌐 Global network access
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
