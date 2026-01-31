const ServiceCard = ({ service, icon }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start space-x-4">
        <span className="text-3xl" role="img" aria-label="service icon">
          {icon}
        </span>
        <div>
          <h3 className="font-semibold text-lg text-black mb-2">
            {service}
          </h3>
          <p className="text-gray-600 text-sm">
            Professional and reliable service with quick turnaround time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;