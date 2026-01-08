import { Search, Star, Building2, FileCheck, Shield, TrendingUp, Users, Award } from "lucide-react";
import { ServiceCard } from "../components/ServiceCard";
import { featuredServices, serviceCategories } from "../data/services";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-cyan-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-gray-900 mb-4">
              India's Most Trusted Legal Services Platform
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Start, manage, and protect your business with expert legal assistance
            </p>
            
            {/* Rating */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-700">4.9/5 based on 50,000+ reviews</span>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search for services (e.g., Company Registration, GST, Trademark)"
                    className="pl-10"
                  />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Search
                </Button>
              </div>
            </div>

            {/* Quick Service Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {["Company Registration", "GST Registration", "Trademark", "Tax Filing"].map((service) => (
                <button
                  key={service}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:border-blue-600 hover:text-blue-600 transition-colors"
                >
                  {service}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Popular Services</h2>
            <p className="text-gray-600">Most sought-after legal services for businesses</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Explore Our Services</h2>
            <p className="text-gray-600">Comprehensive solutions for every business need</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className={`h-2 bg-gradient-to-r ${category.color}`}></div>
                <div className="p-6">
                  <h3 className="text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                  <ul className="space-y-2 mb-6">
                    {category.services.map((service, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {service}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full">
                    View All Services
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "100,000+", label: "Happy Customers" },
              { icon: FileCheck, value: "500,000+", label: "Services Delivered" },
              { icon: Award, value: "50+", label: "Expert Professionals" },
              { icon: TrendingUp, value: "99%", label: "Success Rate" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-10 h-10 mx-auto mb-3 opacity-90" />
                <div className="text-3xl mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-gray-600">Experience the difference with our professional services</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "100% Secure",
                description: "Your data is safe with bank-grade encryption and secure storage"
              },
              {
                icon: Award,
                title: "Expert Guidance",
                description: "Get assistance from qualified professionals with years of experience"
              },
              {
                icon: TrendingUp,
                title: "Fast Processing",
                description: "Quick turnaround time with transparent tracking of your application"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8">
            Join thousands of businesses that trust us for their legal needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Start Now
            </Button>
            <Button variant="outline">
              Talk to an Expert
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
