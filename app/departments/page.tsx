import DepartmentCard from '@/components/DepartmentCard';
import { departments } from '@/lib/data';

export default function Departments() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-12 text-center text-white">Our Departments</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {departments.map((dept) => (
          <DepartmentCard
            key={dept.id}
            id={dept.id}
            title={dept.title}
            description={dept.description}
            icon={dept.icon}
          />
        ))}
      </div>
    </div>
  );
}
