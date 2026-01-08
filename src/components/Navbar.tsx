import { useState } from "react";
import { ChevronDown, Menu, X, Phone, Mail } from "lucide-react";
import { megaMenuData } from "../data/services";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  const menuItems = [
    { id: "businessRegistration", label: "Business Registration", data: megaMenuData.businessRegistration },
    { id: "taxCompliance", label: "Tax & Compliance", data: megaMenuData.taxCompliance },
    { id: "trademarkIP", label: "Trademark & IP", data: megaMenuData.trademarkIP },
    { id: "lawyerServices", label: "Lawyer Services", data: megaMenuData.lawyerServices },
    { id: "documentation", label: "Documentation", data: megaMenuData.documentation },
    { id: "others", label: "Others", data: megaMenuData.others }
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3" />
                <span className="text-sm">+91 9876543210</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Mail className="w-3 h-3" />
                <span className="text-sm">support@legalservices.com</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a href="/login" className="text-sm hover:underline">Login</a>
              <a href="/signup" className="text-sm hover:underline">Sign Up</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded">
                <span className="text-xl">LegalServices</span>
              </div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setActiveMegaMenu(item.id)}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">
                  {item.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown */}
      {activeMegaMenu && (
        <div
          className="absolute left-0 w-full bg-white border-t border-gray-200 shadow-lg"
          onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
          onMouseLeave={() => setActiveMegaMenu(null)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {menuItems.find(m => m.id === activeMegaMenu)?.data.items.map((service) => (
                <a
                  key={service.name}
                  href={service.href}
                  className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded transition-colors"
                >
                  {service.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-4">
            {menuItems.map((item) => (
              <div key={item.id} className="space-y-2">
                <div className="text-gray-900">{item.label}</div>
                <div className="pl-4 space-y-1">
                  {item.data.items.slice(0, 4).map((service) => (
                    <a
                      key={service.name}
                      href={service.href}
                      className="block text-sm text-gray-600 hover:text-blue-600 py-1"
                    >
                      {service.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
