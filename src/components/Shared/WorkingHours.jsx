import { workingHours } from '../../data/workingHours';

const WorkingHours = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-black mb-4">Working Hours</h3>
      <div className="space-y-2">
        {workingHours.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between items-center py-2 ${
              item.day === 'Sunday' 
                ? 'text-red-600 font-semibold' 
                : 'text-gray-700'
            }`}
          >
            <span className="font-medium">{item.day}</span>
            <span>{item.hours}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-red-50 rounded border-l-4 border-cafe-red">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">Note:</span> We're closed on Sundays and public holidays
        </p>
      </div>
    </div>
  );
};

export default WorkingHours;