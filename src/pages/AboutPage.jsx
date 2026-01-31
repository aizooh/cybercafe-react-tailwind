import { motion } from 'framer-motion';
import { Users, Target, Award, Heart } from 'lucide-react';
import SectionTitle from '../components/Shared/SectionTitle';

const AboutPage = () => {
  const values = [
    {
      icon: <Target className="text-cafe-red" size={24} />,
      title: "Our Mission",
      description: "To make digital services SIMPLE, CREATIVE, and STRESS-FREE for everyone. We help individuals and institutions shine both online and offline."
    },
    {
      icon: <Users className="text-cafe-red" size={24} />,
      title: "Our Team",
      description: "A passionate team of designers, IT professionals, and customer service experts dedicated to delivering quality in every design and every print."
    },
    {
      icon: <Award className="text-cafe-red" size={24} />,
      title: "Our Expertise",
      description: "From eye-catching graphics to reliable cyber services and online applications, we bring together creativity and technology to make life easier."
    },
    {
      icon: <Heart className="text-cafe-red" size={24} />,
      title: "Our Promise",
      description: "Friendly, fast, and reliable services. Designs that stand out and tell your story. A one-stop hub for all your digital needs."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Who We Are"
          subtitle="Design. Print. Brand. - Your trusted digital partner"
        />

        <div className="max-w-4xl mx-auto">
          {/* Story Section */}
          <div className="bg-white p-8 rounded-lg shadow-md mb-12">
            <h2 className="text-2xl font-bold text-black mb-6">About Mamicar</h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                At Mamicar's, we believe <strong>DIGITAL should feel SIMPLE, CREATIVE, and STRESS-FREE.</strong> 
                From eye-catching graphics to reliable Cyber Services such as online applications, 
                we help individuals and Institutions shine online and offline.
              </p>
              <p>
                We simplify your search for digital services and products, with <strong>SPEED, CREATIVITY and RELIABILITY.</strong> 
                Our mission is to bring together creativity and technology to make life easier for you.
              </p>
              <p>
                Located at Othanyana Building, next to Equity Bank, we've become the go-to destination 
                for anyone seeking quality graphic design, professional printing, reliable cyber services, 
                and comprehensive IT support. Our commitment to excellence has made us a trusted name 
                in the community.
              </p>
              <p className="text-cafe-red font-semibold">
                Quality in every Design, Every Print.
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-50 rounded-lg">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* What Makes Us Different */}
          <div className="bg-gradient-to-r from-cafe-red to-red-800 text-white p-8 rounded-lg mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Why Choose Mamicar?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-black mb-2">Fast</div>
                <div className="text-white/90">Quick turnaround on all services</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2">Creative</div>
                <div className="text-white/90">Designs that stand out and tell your story</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2">Reliable</div>
                <div className="text-white/90">Always dependable, never disappoint</div>
              </div>
            </div>
          </div>

          {/* Services Overview */}
          <div className="bg-white p-8 rounded-lg shadow-md mb-12">
            <h3 className="text-2xl font-bold text-black mb-6 text-center">Our Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <span className="text-cafe-red mr-3 text-xl">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900">Graphic Design</h4>
                  <p className="text-gray-600 text-sm">Logos, Posters, Business Cards, Social Media content</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-cafe-red mr-3 text-xl">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900">Cyber Services</h4>
                  <p className="text-gray-600 text-sm">Online applications, eCitizen services, KRA Pin</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-cafe-red mr-3 text-xl">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900">Printing & Branding</h4>
                  <p className="text-gray-600 text-sm">High-quality prints and branded items</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-cafe-red mr-3 text-xl">✓</span>
                <div>
                  <h4 className="font-bold text-gray-900">IT Support</h4>
                  <p className="text-gray-600 text-sm">Cyber security and technical assistance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Client Testimonials */}
          <div className="bg-black text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-8 text-center">What Clients Say</h3>
            <div className="space-y-6">
              <div className="border-l-4 border-cafe-red pl-4">
                <p className="italic mb-2">"Always reliable. I pop in for printing and quick designs and they never disappoint."</p>
                <p className="text-cafe-red font-bold">- James K</p>
              </div>
              <div className="border-l-4 border-cafe-red pl-4">
                <p className="italic mb-2">"Whenever I am in need of a quick design, I know Mamicar will do it."</p>
                <p className="text-cafe-red font-bold">- Sammy W.</p>
              </div>
              <div className="border-l-4 border-cafe-red pl-4">
                <p className="italic mb-2">"Mamicar is the best! You guys make everything online applications so easy for us!"</p>
                <p className="text-cafe-red font-bold">- Brian N.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;