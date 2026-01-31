import ServiceCard from './ServiceCard';

const ServiceCategory = ({ category }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center mb-6">
        <span className="text-4xl mr-4" role="img" aria-label="category icon">
          {category.icon}
        </span>
        <h2 className="text-2xl font-bold text-black">{category.title}</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.services.map((service, index) => (
          <ServiceCard 
            key={index} 
            service={service} 
            icon={category.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default ServiceCategory;