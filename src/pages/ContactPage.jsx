import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionTitle from '../components/Shared/SectionTitle';
import WorkingHours from '../components/Shared/WorkingHours';
import Button from '../components/Shared/Button';

const ContactPage = () => {
  const contactInfo = [
    {
      icon: <MapPin className="text-cafe-red" size={24} />,
      title: "Visit Us",
      details: ["Othanyana Building", "Next to Equity Bank", "Nyahururu, Kenya"]
    },
    {
      icon: <Phone className="text-cafe-red" size={24} />,
      title: "Call | WhatsApp",
      details: ["0702 851 681", "0725 642 663"],
      phones: [
        { number: "0702 851 681", tel: "+254702851681", whatsapp: "254702851681" },
        { number: "0725 642 663", tel: "+254725642663", whatsapp: "254725642663" }
      ]
    },
    {
      icon: <Mail className="text-cafe-red" size={24} />,
      title: "Email Us",
      details: ["mamicargm@gmail.com"],
      link: "mailto:mamicargm@gmail.com"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Let's Connect"
          subtitle="Got a project in mind? Need a quick cyber service? Or just want to ask a question? We are only a message away!"
        />

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-12 bg-white p-8 rounded-xl shadow-md">
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            Mamicar
          </h2>
          <p className="text-xl font-semibold text-red-600 mb-4">
            DESIGN. PRINT. BRAND.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            At Mamicar's, we believe DIGITAL should feel SIMPLE, CREATIVE, and STRESS-FREE.
            From eye-catching graphics to reliable Cyber Services such as online applications,
            we help individuals and Institutions shine online and offline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-4 mb-4">
                  {item.icon}
                  <h3 className="text-xl font-bold text-black">{item.title}</h3>
                </div>
                
                {/* Phone numbers with Call and WhatsApp buttons */}
                {item.phones ? (
                  <div className="space-y-3">
                    {item.phones.map((phone, idx) => (
                      <div key={idx} className="space-y-2">
                        <p className="text-gray-700 font-medium">{phone.number}</p>
                        <div className="flex gap-2">
                          <a
                            href={`tel:${phone.tel}`}
                            className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-cafe-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold"
                          >
                            <Phone size={16} className="mr-2" />
                            Call
                          </a>
                          <a
                            href={`https://wa.me/${phone.whatsapp}?text=Hello%20Mamicar!%20I%20would%20like%20to%20inquire%20about%20your%20services.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-semibold"
                          >
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                            </svg>
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    {item.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-700 mb-1 font-medium">
                        {detail}
                      </p>
                    ))}
                    {item.link && (
                      <a
                        href={item.link}
                        className="inline-block mt-3 text-cafe-red hover:underline font-medium"
                      >
                        Click to {item.title.toLowerCase()}
                      </a>
                    )}
                  </>
                )}
              </motion.div>
            ))}

            {/* Working Hours */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center space-x-4 mb-4">
                <Clock className="text-cafe-red" size={24} />
                <h3 className="text-xl font-bold text-black">Work Hours</h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Monday - Saturday</span>
                  <span className="text-gray-900 font-bold">8:00 AM - 6:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Sunday</span>
                  <span className="text-red-600 font-bold">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map & Contact Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Google Map */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-black mb-4">Our Location</h3>
              <div className="rounded-lg overflow-hidden shadow-md">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d671.5440968917118!2d36.36406930289428!3d0.03858574562896068!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x178763c5bd950d21%3A0xcfd6cb9889ba9719!2sEquity%20Bank%20Nyahururu!5e0!3m2!1sen!2ske!4v1769862666861!5m2!1sen!2ske" 
                  width="100%" 
                  height="400" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mamicar Location - Othanyana Building, Nyahururu"
                ></iframe>
              </div>
              <p className="text-gray-600 mt-4 text-center">
                <MapPin className="inline text-cafe-red mr-2" size={18} />
                Othanyana Building, Next to Equity Bank, Nyahururu
              </p>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-black mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cafe-red focus:border-transparent"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cafe-red focus:border-transparent"
                      placeholder="Your phone number"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cafe-red focus:border-transparent"
                    placeholder="Your email address"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Service Needed</label>
                  <select 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cafe-red focus:border-transparent"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="graphic-design">Graphic Design</option>
                    <option value="cyber-services">Cyber Services</option>
                    <option value="printing">Printing & Branding</option>
                    <option value="ecitizen">eCitizen Services</option>
                    <option value="kra">KRA Pin Registration/Returns</option>
                    <option value="other">Other Services</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Message</label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cafe-red focus:border-transparent"
                    placeholder="Tell us about your requirements"
                    required
                  ></textarea>
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;