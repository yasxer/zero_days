import { departments, iconMap } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Clock } from 'lucide-react';
import Department3D from '@/components/Department3D';

// This is required for static site generation with dynamic routes
export function generateStaticParams() {
  return departments.map((dept) => ({
    slug: dept.id,
  }));
}

export default async function DepartmentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const department = departments.find((d) => d.id === slug);

  if (!department) {
    notFound();
  }

  const IconComponent = iconMap[department.icon];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <Link href="/departments" className="text-gray-500 hover:text-white mb-8 inline-flex items-center transition-colors group">
        <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Departments
      </Link>
      
      {/* Grid Layout - Flattened for flexible ordering */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-16 gap-y-12">
        
        {/* 1. Header Area (Title + Description) */}
        <div className="order-1 lg:col-span-2">
          <div className="flex items-center mb-10">
            <div className="p-5 bg-gray-900 rounded-2xl border border-gray-800 mr-8 text-[#F4B000] shadow-[0_0_30px_rgba(244,176,0,0.1)]">
               {IconComponent && <IconComponent size={56} strokeWidth={1.5} />}
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">{department.title}</h1>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-16 leading-relaxed border-l-4 border-[#F4B000] pl-8 py-2">
            {department.description}
          </p>
        </div>

        {/* 2. 3D Visual */}
        <div className="order-2 lg:col-span-1 lg:row-span-1 w-full h-[400px] lg:h-[500px]">
          <Department3D domain={slug} />
        </div>

        {/* 3. Services Grid */}
        <div className="order-3 lg:col-span-2">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <span className="w-2 h-8 bg-[#F4B000] mr-4 rounded-full"></span>
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {department.services.map((service, index) => (
              <div 
                key={index} 
                className="group flex items-start p-6 bg-gray-900/40 rounded-xl border border-gray-800 hover:border-[#F4B000] hover:bg-gray-900/80 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 h-full"
              >
                <CheckCircle className="text-gray-600 group-hover:text-[#F4B000] mr-4 mt-1 w-6 h-6 shrink-0 transition-colors" />
                <span className="text-gray-300 group-hover:text-white text-lg font-medium transition-colors">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Estimated Effort Box */}
        <div className="order-4 lg:col-span-1">
          <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 sticky top-24 hover:border-gray-700 transition-colors">
            <h3 className="text-xl font-bold text-white mb-8 border-b border-gray-800 pb-6 flex items-center">
              <Clock className="mr-3 w-6 h-6 text-[#F4B000]" />
              Estimated Effort
            </h3>
            <div className="space-y-8">
              {department.estimatedEffort.map((effort, index) => (
                <div key={index} className="relative pl-4 border-l-2 border-gray-800">
                  <span className="block text-gray-500 mb-2 uppercase tracking-widest text-xs font-bold">Option {index + 1}</span>
                  <span className="text-white font-medium text-xl">{effort}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-8 border-t border-gray-800">
              <p className="text-gray-500 text-sm mb-6 italic">
                * Timelines are estimates and vary based on project scope.
              </p>
              <Link href="/contact" className="block w-full bg-[#F4B000] text-black text-center font-bold py-4 rounded-lg hover:bg-[#D72638] hover:text-white transition-all duration-300 shadow-lg hover:shadow-[#D72638]/20">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
