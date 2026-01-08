import { Building2, Award, FileText, Calculator, ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  icon: string;
  href: string;
}

const iconMap: Record<string, any> = {
  Building2,
  Award,
  FileText,
  Calculator
};

export function ServiceCard({ title, description, price, icon, href }: ServiceCardProps) {
  const Icon = iconMap[icon] || FileText;

  return (
    <a href={href} className="group">
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-500 h-full flex flex-col">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
          <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-sm text-gray-600 mb-4 flex-grow">{description}</p>
        <div className="flex items-center justify-between">
          <div className="text-blue-600">
            Starting at {price}
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </a>
  );
}
