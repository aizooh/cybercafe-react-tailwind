import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    'Graphic Design',
    'Cyber Services',
    'Printing & Branding',
    'eCitizen Services',
    'KRA Pin & Returns',
    'IT Support'
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, name: 'Facebook', url: 'https://facebook.com/mamicargm' },
    { icon: <Instagram size={20} />, name: 'Instagram', url: 'https://instagram.com/mamicargm' },
    { icon: <Twitter size={20} />, name: 'Twitter', url: 'https://twitter.com/mamicargm' },
  ];

  return (
    <footer className="bg-black text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo.jpeg" 
                alt="Mamicar Logo" 
                className="h-12 w-auto"
              />
              <div>
                <h2 className="text-xl font-black">MAMICAR</h2>
                <p className="text-xs text-cafe-red font-semibold">Design. Print. Brand.</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted digital solutions partner. We simplify your search for digital 
              services with SPEED, CREATIVITY, and RELIABILITY.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cafe-red transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-400">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="text-cafe-red mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-400">
                  Othanyana Building<br />
                  Next to Equity Bank<br />
                  Nyahururu, Kenya
                </span>
              </div>
              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-3">
                  <Phone className="text-cafe-red flex-shrink-0" size={18} />
                  <div className="flex flex-col">
                    <a 
                      href="tel:+254702851681" 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      0702 851 681
                    </a>
                    <a 
                      href="tel:+254725642663" 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      0725 642 663
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-cafe-red flex-shrink-0" size={18} />
                <a 
                  href="mailto:mamicargm@gmail.com" 
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  mamicargm@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Mamicar. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Monday - Saturday: 8:00 AM - 6:30 PM | Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;