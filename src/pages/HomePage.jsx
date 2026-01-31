import { ArrowRight, CheckCircle, Users, Shield, Palette, Wifi, FileText, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const features = [
    {
      icon: <Palette className="text-cafe-red" size={24} />,
      title: "Graphic Design",
      description: "Logos, Posters, Business Cards, Social Media content - you name it, we design it"
    },
    {
      icon: <Wifi className="text-cafe-red" size={24} />,
      title: "Cyber Services",
      description: "Fast access to online applications, printing, scanning, and documentation"
    },
    {
      icon: <FileText className="text-cafe-red" size={24} />,
      title: "Printing & Branding",
      description: "High-quality prints, branded items and custom designs for your business"
    },
    {
      icon: <Lock className="text-cafe-red" size={24} />,
      title: "IT & Security Support",
      description: "Comprehensive IT support and cyber security solutions"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        {/* Enhanced Background with animations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-gray-50"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-cafe-red rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-black rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
        </div>
        
        <div className="container mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cafe-red to-red-800">MAMICAR</span>
            </h1>
            
            <p className="text-2xl md:text-3xl font-bold text-cafe-red mb-6">
              DESIGN. PRINT. BRAND.
            </p>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-6 max-w-3xl mx-auto font-medium">
              Quality in every Design, Every Print.
            </p>
            
            <p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto">
              We simplify your search for digital services and products, with <strong>SPEED, CREATIVITY and RELIABILITY.</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link 
                to="/services" 
                className="group inline-flex items-center justify-center px-8 py-4 bg-cafe-red text-white font-semibold rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Explore Services
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-cafe-red text-cafe-red font-semibold rounded-lg hover:bg-cafe-red hover:text-white transition-all transform hover:scale-105"
              >
                Get In Touch
              </Link>
            </div>
            
            {/* Enhanced Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100 hover:border-cafe-red">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cafe-red to-black mb-2">Fast</div>
                <div className="text-gray-600 font-medium">Service Delivery</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100 hover:border-cafe-red">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cafe-red to-black mb-2">Creative</div>
                <div className="text-gray-600 font-medium">Design Solutions</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100 hover:border-cafe-red">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cafe-red to-black mb-2">Reliable</div>
                <div className="text-gray-600 font-medium">Always Dependable</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100 hover:border-cafe-red">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cafe-red to-black mb-2">Simple</div>
                <div className="text-gray-600 font-medium">Stress-Free Process</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cafe-red rounded-full filter blur-3xl opacity-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              What We <span className="text-cafe-red">Do</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We bring together creativity and technology to make life easier for you
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group bg-white/5 backdrop-blur-sm p-8 rounded-xl hover:bg-white transition-all duration-300 border border-white/10 hover:border-cafe-red hover:shadow-2xl hover:shadow-cafe-red/20 transform hover:-translate-y-2"
              >
                <div className="mb-6 p-3 bg-cafe-red/10 group-hover:bg-cafe-red w-12 h-12 rounded-lg flex items-center justify-center transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-gray-900 mb-3 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-600 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                Why Choose <span className="text-cafe-red">Us?</span>
              </h2>
              
              <div className="space-y-6">
                {[
                  "Friendly, Fast, and Reliable Services",
                  "Designs that stand out and tell your story",
                  "A one-stop hub for all your digital and Cyber needs",
                  "Professional team with years of experience",
                  "Affordable pricing for quality work",
                  "Conveniently located next to Equity Bank"
                ].map((item, index) => (
                  <div key={index} className="flex items-start group hover:translate-x-2 transition-transform">
                    <CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700 text-lg group-hover:text-gray-900">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link 
                to="/about" 
                className="inline-flex items-center mt-8 px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105 group"
              >
                Learn more about us
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
              </Link>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-cafe-red to-red-800 rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
                <div className="relative p-12">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="text-center relative z-10">
                    <div className="text-white text-6xl font-black mb-4">8AM - 6:30PM</div>
                    <div className="text-white/90 text-2xl font-bold mb-2">Monday to Saturday</div>
                    <div className="text-white/80 mt-4">Closed on Sundays</div>
                    <div className="mt-6 pt-6 border-t border-white/20">
                      <p className="text-white font-semibold">Othanyana Building</p>
                      <p className="text-white/90 text-sm">Next to Equity Bank</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              What Our <span className="text-cafe-red">Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <p className="text-gray-700 mb-4 italic">
                "Always reliable. I pop in for printing and quick designs and they never disappoint."
              </p>
              <p className="font-bold text-gray-900">- James K</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <p className="text-gray-700 mb-4 italic">
                "Whenever I am in need of a quick design, I know Mamicar will do it."
              </p>
              <p className="font-bold text-gray-900">- Sammy W.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <p className="text-gray-700 mb-4 italic">
                "Mamicar is the best! You guys make everything online applications so easy for us!"
              </p>
              <p className="font-bold text-gray-900">- Brian N.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cafe-red/20 to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Let's <span className="text-cafe-red">Connect</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Got a project in mind? Need a quick cyber service? Or just want to ask a question? 
            We are only a message away!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Contact Us Now
            </Link>
            
            <a 
              href="tel:+254725642663" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-cafe-red bg-cafe-red text-white font-semibold rounded-lg hover:bg-red-700 hover:border-red-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Call: 0725 642 663
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;