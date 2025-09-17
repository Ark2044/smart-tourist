import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function EmergencyPage() {
  const emergencyContacts = [
    { country: "International", number: "112", description: "Universal emergency number" },
    { country: "United States", number: "911", description: "Police, Fire, Medical" },
    { country: "United Kingdom", number: "999", description: "Police, Fire, Medical" },
    { country: "European Union", number: "112", description: "Universal emergency number" },
  ];

  const emergencyTypes = [
    {
      icon: "🚨",
      title: "Medical Emergency",
      description: "Immediate medical assistance required",
      action: "Call local emergency services or use panic button"
    },
    {
      icon: "👮",
      title: "Security Threat",
      description: "Personal safety or security concerns",
      action: "Contact local police or use emergency alert"
    },
    {
      icon: "🔥",
      title: "Fire Emergency",
      description: "Fire or evacuation situations",
      action: "Exit safely and call fire department"
    },
    {
      icon: "🌊",
      title: "Natural Disaster",
      description: "Earthquakes, floods, or severe weather",
      action: "Follow local emergency procedures"
    }
  ];

  return (
    <div className="page-content-standard bg-gradient-to-br from-slate-950 via-red-950 to-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold neural-heading mb-6">
            Emergency Information
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Essential emergency contacts and procedures for tourists worldwide
          </p>
        </div>

        {/* Emergency Alert */}
        <div className="neural-glass-card mb-12 bg-gradient-to-r from-red-600/30 to-pink-600/30 border-red-500/30">
          <div className="text-center">
            <div className="text-6xl mb-4">🚨</div>
            <h2 className="text-2xl font-bold neural-heading mb-4">
              In Case of Emergency
            </h2>
            <p className="text-gray-300 mb-6">
              If you&apos;re registered with Smart Tourist Platform, use the panic button for immediate assistance
            </p>
            <Link href="/dashboard">
              <Button className="neural-btn-primary bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg">
                Access Emergency Features
              </Button>
            </Link>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold neural-heading mb-8 text-center">
            Emergency Contact Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="neural-glass-card hover-card-lift">
                <h3 className="text-xl font-semibold neural-subheading mb-2">{contact.country}</h3>
                <div className="text-3xl font-bold text-red-400 mb-2">{contact.number}</div>
                <p className="text-gray-300">{contact.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Types */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold neural-heading mb-8 text-center">
            Types of Emergencies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {emergencyTypes.map((type, index) => (
              <div key={index} className="neural-glass-card hover-card-lift">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-semibold neural-subheading mb-3">{type.title}</h3>
                <p className="text-gray-300 mb-4">{type.description}</p>
                <div className="bg-yellow-600/20 border-l-4 border-yellow-400 p-4 rounded">
                  <p className="text-sm text-yellow-300 font-medium">
                    <strong>Action:</strong> {type.action}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="neural-glass-card">
          <h2 className="text-2xl font-bold neural-heading mb-6 text-center">
            Emergency Preparedness Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-300">Keep emergency contacts readily available</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-300">Know your location and local emergency numbers</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-300">Carry identification and travel documents</span>
              </li>
            </ul>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-300">Stay connected with family and friends</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-300">Register with Smart Tourist Platform for enhanced safety</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-300">Know the location of nearest hospital and police station</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}