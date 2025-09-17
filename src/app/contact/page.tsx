import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ContactPage() {
  const contactMethods = [
    {
      icon: "📧",
      title: "Email Support",
      description: "Get help via email",
      contact: "support@smarttourist.com",
      availability: "24/7 response within 2 hours"
    },
    {
      icon: "💬",
      title: "Live Chat",
      description: "Instant assistance",
      contact: "Available in app",
      availability: "24/7 multilingual support"
    },
    {
      icon: "🚨",
      title: "Emergency Line",
      description: "Critical situations",
      contact: "Emergency features in app",
      availability: "Immediate response"
    }
  ];

  const offices = [
    {
      region: "Global Headquarters",
      address: "Digital Platform - Worldwide Coverage",
      description: "Serving tourists and authorities globally through our digital platform"
    }
  ];

  return (
    <div className="page-content-standard bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold neural-heading mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get in touch with our support team for assistance, questions, or feedback
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="neural-glass-card">
            <h2 className="text-2xl font-bold neural-heading mb-6">
              Send us a Message
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" type="text" placeholder="John" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" type="text" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="support">Technical Support</SelectItem>
                    <SelectItem value="emergency">Emergency Assistance</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Please describe your inquiry or issue..." 
                  rows={5}
                />
              </div>
              
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="neural-glass-card">
              <h2 className="text-2xl font-bold neural-heading mb-6">
                Get Support
              </h2>
              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="text-3xl">{method.icon}</div>
                    <div>
                      <h3 className="font-semibold neural-subheading mb-1">{method.title}</h3>
                      <p className="text-gray-300 text-sm mb-1">{method.description}</p>
                      <p className="text-purple-400 font-medium">{method.contact}</p>
                      <p className="text-gray-400 text-xs">{method.availability}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Office Information */}
            <div className="neural-glass-card">
              <h2 className="text-2xl font-bold neural-heading mb-6">
                Our Presence
              </h2>
              <div className="space-y-4">
                {offices.map((office, index) => (
                  <div key={index}>
                    <h3 className="font-semibold neural-subheading mb-2">{office.region}</h3>
                    <p className="text-gray-300 mb-2">{office.address}</p>
                    <p className="text-gray-400 text-sm">{office.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Note */}
            <div className="neural-glass-card bg-red-600/20 border-red-500/30">
              <div className="flex items-start space-x-3">
                <div className="text-2xl">🚨</div>
                <div>
                  <h3 className="font-semibold text-red-400 mb-2">
                    Emergency Situations
                  </h3>
                  <p className="text-red-300 text-sm mb-3">
                    For immediate emergency assistance, use the panic button in the Smart Tourist app or contact local emergency services.
                  </p>
                  <p className="text-red-400 text-xs">
                    This contact form is not monitored for emergency situations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="neural-glass-card mt-16">
          <h2 className="text-2xl font-bold neural-heading mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold neural-subheading mb-2">
                How does the digital identity verification work?
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                Our blockchain-powered KYC process securely verifies your identity through biometric scanning and document validation.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold neural-subheading mb-2">
                Is my personal data secure?
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                Yes, we use advanced encryption and blockchain technology to ensure your data is secure and private.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold neural-subheading mb-2">
                How does the emergency response system work?
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                The panic button instantly alerts local authorities with your real-time location and emergency details.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold neural-subheading mb-2">
                Which languages are supported?
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                We support multiple languages with real-time translation capabilities for global accessibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}