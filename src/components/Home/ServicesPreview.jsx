import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Palette, Wifi, Printer, Lock } from 'lucide-react';
import SectionTitle from '../Shared/SectionTitle';
import Button from '../Shared/Button';

const ServicesPreview = () => {
  const services = [
    {
      icon: <Palette className="text-cafe-red" size={32} />,
      title: "Graphic Design",
      description: "Logos, Posters, Business Cards, Social Media content - you name it, we design it",
      features: ["Logo & Branding", "Business Cards", "Social Media Graphics"]
    },
    {
      icon: <Wifi className="text-cafe-red" size={32} />,
      title: "Cyber Services",
      description: "Fast access to online applications, printing, scanning, and documentation",
      features: ["eCitizen Services", "KRA Pin & Returns", "Online Applications"]
    },
    {
      icon: <Printer className="text-cafe-red" size={32} />,
      title: "Printing & Branding",
      description: "High-quality prints, branded items and custom designs",
      features: ["Color Printing", "Branded Merchandise", "Lamination & Binding"]
    },
    {
      icon: <Lock className="text-cafe-red" size={32} />,
      title: "IT & Security Support",
      description: "Comprehensive technical assistance and cyber security",
      features: ["Computer Repair", "Virus Removal", "Network Setup"]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="What We Do"
          subtitle="We bring together creativity and technology to make life easier for you"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-all border-2 border-gray-100 hover:border-cafe-red"
            >
              <div className="mb-4 p-3 bg-red-50 w-fit rounded-lg">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-black mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-center">
                    <span className="w-2 h-2 bg-cafe-red rounded-full mr-2 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/services">
            <Button>
              Explore All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;