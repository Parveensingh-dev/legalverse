import { Check } from "lucide-react";
import { Button } from "./ui/button";

interface PricingCardProps {
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
}

export function PricingCard({ name, price, features, popular }: PricingCardProps) {
  return (
    <div className={`bg-white rounded-lg p-6 border-2 ${popular ? 'border-blue-600 shadow-xl scale-105' : 'border-gray-200'} relative`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-1 rounded-full text-sm">
          Most Popular
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="text-gray-900 mb-2">{name}</h3>
        <div className="text-3xl text-blue-600 mb-2">{price}</div>
        <p className="text-sm text-gray-600">One-time payment</p>
      </div>
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
      <Button className={`w-full ${popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
        Choose {name}
      </Button>
    </div>
  );
}
