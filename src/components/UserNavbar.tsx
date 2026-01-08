import { useState } from "react";
import { LogOut, FileText, PlusCircle, Phone, Menu, X, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { getUserServices } from "../lib/database";
import { UserService } from "../lib/supabase";
import { useEffect } from "react";

export function UserNavbar() {
  const { user, signOut } = useAuth();
  const [servicesInProcess, setServicesInProcess] = useState<UserService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadServices();
    }
  }, [user]);

  const loadServices = async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await getUserServices(user.id);
    if (data) {
      const inProcess = data.filter(s => 
        s.status === 'pending' || s.status === 'in_progress'
      );
      setServicesInProcess(inProcess);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/user-dashboard" className="flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded">
                <span className="text-xl">LegalServices</span>
              </div>
            </a>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center gap-6">
            {/* Services in Process */}
            <a
              href="/user-dashboard"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <FileText className="w-5 h-5" />
              <span>Services in Process</span>
              {!loading && servicesInProcess.length > 0 && (
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {servicesInProcess.length}
                </span>
              )}
            </a>

            {/* Apply for New Service */}
            <a
              href="/user-dashboard?tab=apply"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Apply for New Service</span>
            </a>

            {/* Consultation Number */}
            <div className="flex items-center gap-2 text-gray-700">
              <Phone className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-xs text-gray-500">Consultation</div>
                <div className="text-sm font-semibold">+91 9876543210</div>
              </div>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                {user?.email?.charAt(0).toUpperCase() || "U"}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden lg:inline">Logout</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="p-2 text-gray-700">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}







