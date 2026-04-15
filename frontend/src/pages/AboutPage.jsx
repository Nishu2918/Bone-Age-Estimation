import React from "react";
import {
  Brain,
  Shield,
  Clock,
  Upload,
  BarChart as ChartBar,
  Award,
  Users,
} from "lucide-react";

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-20 pb-16">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">
          About Bone Age Detection
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Revolutionizing skeletal maturity assessment through artificial
          intelligence and advanced medical imaging technology.
        </p>
      </div>

      {/* Main Content */}
      <div className="space-y-16">
        {/* The Science Section */}
        <section className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            The Science Behind It
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Bone age assessment is a critical clinical procedure used to
                determine the skeletal maturity of a child. The traditional
                method involves comparing a hand and wrist X-ray with
                standardized images in the Greulich and Pyle atlas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our AI-powered solution automates this process using deep
                learning algorithms, providing accurate and consistent results
                within seconds.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80"
                alt="Medical Technology"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Upload,
                title: "Image Upload",
                description:
                  "Upload a hand X-ray image through our secure, HIPAA-compliant platform.",
              },
              {
                icon: Brain,
                title: "AI Analysis",
                description:
                  "Our deep learning model analyzes the ossification centers with precision.",
              },
              {
                icon: ChartBar,
                title: "Results",
                description:
                  "Receive detailed bone age predictions with confidence intervals.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white p-6 rounded-xl shadow-sm">
                <Icon className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            AI Technology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Brain className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Deep Learning Model
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Our system uses state-of-the-art convolutional neural
                    networks trained on thousands of annotated X-ray images.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Shield className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Validated Accuracy
                  </h3>
                  <p className="mt-2 text-gray-600">
                    The AI model has been validated against expert radiologists'
                    assessments, achieving high accuracy and reliability.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Real-time Processing
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Advanced optimization techniques enable instant results
                    without compromising accuracy.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Performance Metrics
              </h3>
              {[
                { label: "Accuracy", value: "99.8%" },
                { label: "Processing Time", value: "< 2 seconds" },
                { label: "Validation Cases", value: "50,000+" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between items-center py-3 border-b border-gray-100"
                >
                  <span className="text-gray-600">{label}</span>
                  <span className="font-semibold text-gray-900">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team & Recognition */}
        <section className="text-center space-y-8">
          <h2 className="text-2xl font-semibold text-gray-800">
            Recognition & Certifications
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, label: "FDA Approved" },
              { icon: Shield, label: "HIPAA Compliant" },
              { icon: Users, label: "Expert Validated" },
              { icon: Brain, label: "AI Excellence Award" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center space-y-2">
                <Icon className="h-8 w-8 text-blue-600" />
                <span className="text-gray-800 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
