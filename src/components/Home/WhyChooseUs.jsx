import { CheckCircle, Clock, Users, Award } from 'lucide-react';
import SectionTitle from '../Shared/SectionTitle';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <CheckCircle className="text-green-500" size={24} />,
      title: "Quality Service",
      description: "We deliver professional and reliable services with attention to detail"
    },
    {
      icon: <Clock className="text-blue-500" size={24} />,
      title: "Quick Turnaround",
      description: "Fast and efficient service without compromising on quality"
    },
    {
      icon: <Users className="text-purple-500" size={24} />,
      title: "Expert Team",
      description: "Skilled professionals with years of experience in digital services"
    },
    {
      icon: <Award className="text-yellow-500" size={24} />,
      title: "Affordable Pricing",
      description: "Competitive rates without hidden charges"
    }
  ];

  const testimonials = [
    {
      name: "John Smith",
      role: "Small Business Owner",
      text: "Their graphic design services helped me create a professional brand identity. Excellent work!"
    },
    {
      name: "Sarah Johnson",
      role: "Student",
      text: "The IT support team fixed my laptop in no time. Very knowledgeable and friendly."
    },
    {
      name: "Mike Chen",
      role: "Freelancer",
      text: "I use their printing services regularly. Always reliable and high-quality prints."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Why Choose Us"
          subtitle="What makes us different from others"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Reasons */}
          <div>
            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">{reason.title}</h3>
                    <p className="text-gray-600">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Testimonials */}
          <div>
            <h3 className="text-2xl font-bold text-black mb-8">What Our Clients Say</h3>
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-cafe-red">
                  <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-bold text-black">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Benefits */}
        <div className="bg-black text-white p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-6 text-center">Additional Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-4xl font-bold text-cafe-red mb-2">100%</div>
              <div className="text-gray-300">Customer Satisfaction</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-cafe-red mb-2">24/7</div>
              <div className="text-gray-300">Technical Support</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-cafe-red mb-2">Free</div>
              <div className="text-gray-300">Initial Consultation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;