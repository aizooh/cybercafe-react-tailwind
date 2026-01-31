import { servicesData } from '../data/servicesData';
import ServiceCategory from '../components/Services/ServiceCategory';
import SectionTitle from '../components/Shared/SectionTitle';

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Our Services"
          subtitle="Design. Print. Brand. - All services tailored to meet your unique needs"
        />

        {/* Intro Section */}
        <div className="max-w-4xl mx-auto text-center mb-12 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Do</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            We bring together creativity and technology to make life easier for you. 
            From eye-catching graphics to reliable cyber services, we've got you covered.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto space-y-8">
          <ServiceCategory category={servicesData.graphicDesign} />
          <ServiceCategory category={servicesData.cyberServices} />
          <ServiceCategory category={servicesData.printingBranding} />
          <ServiceCategory category={servicesData.itSupport} />
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto mt-16 bg-gradient-to-r from-cafe-red to-red-800 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Need Any of These Services?</h3>
          <p className="mb-6 text-lg">
            We're only a message away! Contact us today to get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="inline-block bg-white text-cafe-red px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
            <a 
              href="tel:+254702851681" 
              className="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors"
            >
              Call: 0702 851 681
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;