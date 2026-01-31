import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import Button from '../Shared/Button';

const CTASection = () => {
  const contactMethods = [
    {
      icon: <Phone className="text-cafe-red" size={20} />,
      text: "0702 851 681",
      link: "tel:+254702851681"
    },
    {
      icon: <Phone className="text-cafe-red" size={20} />,
      text: "0725 642 663",
      link: "tel:+254725642663"
    },
    {
      icon: <Mail className="text-cafe-red" size={20} />,
      text: "mamicargm@gmail.com",
      link: "mailto:mamicargm@gmail.com"
    },
    {
      icon: <MapPin className="text-cafe-red" size={20} />,
      text: "Othanyana Building, Next to Equity Bank",
      link: "/contact"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-black to-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Got a project in mind? Need a quick cyber service? Or just want to ask a question? 
            We are only a message away!
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link to="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                Get In Touch
              </Button>
            </Link>
            <Link to="/services">
              <Button className="bg-cafe-red hover:bg-red-700">
                Explore Services
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.link}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                {method.icon}
                <span>{method.text}</span>
              </a>
            ))}
          </div>

          <div className="mt-8 text-sm text-gray-400">
            <p>Monday - Saturday: 8:00 AM - 6:30 PM | Sunday: Closed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;