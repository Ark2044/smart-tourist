import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      title: "Digital Identity Verification",
      description: "Secure KYC process with blockchain technology",
      features: ["Biometric verification", "Document scanning", "Real-time validation", "Privacy protection"]
    },
    {
      title: "Smart Tourism Dashboard",
      description: "Personalized travel experience with AI assistance",
      features: ["Local recommendations", "Real-time translation", "Cultural insights", "Route optimization"]
    },
    {
      title: "Emergency Response",
      description: "24/7 safety monitoring and rapid response",
      features: ["Panic button", "Location tracking", "Authority alerts", "Medical assistance"]
    },
    {
      title: "Authority Management",
      description: "Comprehensive tools for tourism safety officers",
      features: ["Real-time monitoring", "Incident management", "Evidence vault", "Alert system"]
    }
  ];

  return (
    <div className="page-content-standard bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold neural-heading mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive tourism safety and digital identity solutions designed for the modern traveler
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="neural-glass-card hover-card-lift">
              <h3 className="text-2xl font-semibold neural-subheading mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <svg className="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold neural-heading mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Experience the future of tourism safety with our comprehensive platform
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="neural-btn-primary px-8 py-4 text-lg">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}