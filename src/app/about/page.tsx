import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: "🔒",
      title: "Security First",
      description: "Blockchain-powered security and privacy protection for all user data"
    },
    {
      icon: "🌍",
      title: "Global Accessibility",
      description: "Multilingual support and universal design for travelers worldwide"
    },
    {
      icon: "⚡",
      title: "Real-time Response",
      description: "Instant emergency response and 24/7 monitoring capabilities"
    },
    {
      icon: "🤝",
      title: "Collaborative Safety",
      description: "Connecting tourists, authorities, and communities for mutual safety"
    }
  ];

  return (
    <div className="page-content-standard bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold neural-heading mb-6">
            About Smart Tourist Platform
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Revolutionizing tourism safety through advanced digital identity verification and real-time monitoring
          </p>
        </div>

        {/* Mission */}
        <div className="neural-glass-card mb-16 bg-gradient-to-r from-purple-600/30 to-cyan-600/30">
          <div className="text-center">
            <h2 className="text-3xl font-bold neural-subheading mb-6">Our Mission</h2>
            <p className="text-xl leading-relaxed text-gray-200">
              To create a safer, smarter, and more connected travel experience by leveraging cutting-edge technology, 
              ensuring every tourist can explore the world with confidence and peace of mind.
            </p>
          </div>
        </div>

        {/* What We Do */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold neural-heading mb-8 text-center">
            What We Do
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="neural-glass-card">
              <h3 className="text-2xl font-semibold neural-subheading mb-4">For Tourists</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span>Secure digital identity verification with blockchain technology</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span>AI-powered travel recommendations and real-time assistance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span>One-tap emergency response with location sharing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span>Multilingual support and cultural guidance</span>
                </li>
              </ul>
            </div>
            
            <div className="neural-glass-card">
              <h3 className="text-2xl font-semibold neural-subheading mb-4">For Authorities</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-3">•</span>
                  <span>Real-time monitoring and alert management dashboard</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-3">•</span>
                  <span>Instant notification system for emergency situations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-3">•</span>
                  <span>Secure evidence vault for incident documentation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-3">•</span>
                  <span>Analytics and reporting tools for tourism safety insights</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold neural-heading mb-8 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="neural-glass-card text-center hover-card-lift">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-semibold neural-subheading mb-3">{value.title}</h3>
                <p className="text-gray-300 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology */}
        <div className="neural-glass-card mb-16">
          <h2 className="text-2xl font-bold neural-heading mb-6 text-center">
            Powered by Advanced Technology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-purple-600/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
                <span className="text-2xl">⛓️</span>
              </div>
              <h3 className="font-semibold neural-subheading mb-2">Blockchain Security</h3>
              <p className="text-gray-300 text-sm">Immutable and secure digital identity verification</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500/30">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="font-semibold neural-subheading mb-2">AI-Powered</h3>
              <p className="text-gray-300 text-sm">Intelligent recommendations and real-time assistance</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500/20 to-pink-600/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4 border border-pink-500/30">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold neural-subheading mb-2">Progressive Web App</h3>
              <p className="text-gray-300 text-sm">Cross-platform accessibility with offline capabilities</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold neural-heading mb-6">
            Join the Future of Tourism Safety
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the next generation of travel security and assistance with Smart Tourist Platform
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="neural-btn-primary px-8 py-4 text-lg">
              Get Started Today
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}