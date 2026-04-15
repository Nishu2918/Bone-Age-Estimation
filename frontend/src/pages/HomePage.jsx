import React from "react";
import { ArrowRight, Activity, Brain, Award, Users } from "lucide-react";

const HomePage = ({ onNavigate }) => {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-[80vh] relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white -z-10"></div>
        <div className="max-w-3xl text-center space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Advanced Bone Age Detection
            <span className="block text-blue-600">Powered by AI</span>
          </h1>
          <p className="text-xl text-gray-600">
            Upload hand X-ray images and get instant bone age predictions using
            state-of-the-art artificial intelligence.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={onNavigate}
              className="flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105 duration-200"
            >
              <span>Start Analysis</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-12 relative">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
              alt="X-ray Analysis"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-lg">
              <p className="text-blue-600 font-semibold">
                Trusted by leading medical institutions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16 rounded-2xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Brain, label: "AI Accuracy", value: "99.8%" },
              { icon: Activity, label: "Analyses Completed", value: "100K+" },
              { icon: Users, label: "Medical Professionals", value: "5,000+" },
              { icon: Award, label: "Clinical Studies", value: "50+" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <Icon className="h-8 w-8 text-blue-600 mx-auto" />
                <p className="mt-4 text-3xl font-bold text-gray-900">{value}</p>
                <p className="mt-2 text-gray-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose Our Platform?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Instant Analysis",
              description:
                "Get accurate results within seconds using our advanced AI model",
              image:
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Clinical Accuracy",
              description:
                "Validated through extensive clinical trials and peer reviews",
              image:
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Secure Platform",
              description:
                "HIPAA-compliant platform ensuring data privacy and security",
              image:
                "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=800&q=80",
            },
          ].map(({ title, description, image }) => (
            <div
              key={title}
              className="bg-white rounded-xl shadow-sm overflow-hidden transform hover:scale-105 transition-transform duration-200"
            >
              <img src={image} alt={title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-gray-600">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">
          Ready to Transform Your Practice?
        </h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of medical professionals who trust our AI-powered bone
          age detection system.
        </p>
        <button
          onClick={onNavigate}
          className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
};

export default HomePage;
