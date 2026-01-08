import { useState, useEffect } from "react";
import { Clock, CheckCircle, AlertCircle, PlusCircle, IndianRupee } from "lucide-react";
import { Button } from "../components/ui/button";
import { UserNavbar } from "../components/UserNavbar";
import { useAuth } from "../contexts/AuthContext";
import { getUserServices, createUserService, getServices, updatePaymentStatus } from "../lib/database";
import { UserService, Service } from "../lib/supabase";
import { toast } from "sonner";
import { processPayment } from "../lib/payments";

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState("services-in-process");
  const { user, loading: authLoading } = useAuth();
  const [services, setServices] = useState<UserService[]>([]);
  const [availableServices, setAvailableServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  // Check URL params for tab
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'apply') {
      setActiveTab('apply');
    }
  }, []);

  useEffect(() => {
    if (user && !authLoading) {
      loadData();
    }
  }, [user, authLoading]);

  const loadData = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data: servicesData } = await getUserServices(user.id);
      if (servicesData) setServices(servicesData);

      const { data: availableData } = await getServices();
      if (availableData) setAvailableServices(availableData);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyForService = async (service: Service) => {
    if (!user) return;
    
    const { data, error } = await createUserService(user.id, service.id);
    
    if (error) {
      toast.error("Failed to apply for service");
      return;
    }

    // Process payment
    const amount = service.price * 100;
    await processPayment({
      amount,
      currency: 'INR',
      description: `Payment for ${service.name}`,
      name: user.email || 'User',
      email: user.email || '',
      onSuccess: async (paymentId: string) => {
        if (data) {
          await updatePaymentStatus(data.id, paymentId, 'paid');
        }
        toast.success("Service application submitted!");
        loadData();
        setActiveTab('services-in-process');
      },
      onFailure: (error: any) => {
        toast.error("Payment failed. Please try again.");
      }
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-green-600 bg-green-100";
      case "in_progress": return "text-blue-600 bg-blue-100";
      case "pending": return "text-yellow-600 bg-yellow-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return CheckCircle;
      case "in_progress": return Clock;
      case "pending": return AlertCircle;
      default: return Clock;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    window.location.href = "/login";
    return null;
  }

  const servicesInProcess = services.filter(s => 
    s.status !== 'completed' && s.status !== 'cancelled'
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <UserNavbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('services-in-process')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'services-in-process'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Services in Process ({servicesInProcess.length})
            </button>
            <button
              onClick={() => setActiveTab('apply')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'apply'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Apply for New Service
            </button>
          </nav>
        </div>

        {/* Services in Process Tab */}
        {activeTab === 'services-in-process' && (
          <div className="space-y-6">
            {servicesInProcess.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <p className="text-gray-500 mb-4">No services in process</p>
                <Button
                  onClick={() => setActiveTab('apply')}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Apply for New Service
                </Button>
              </div>
            ) : (
              <div className="grid gap-6">
                {servicesInProcess.map((service) => {
                  const StatusIcon = getStatusIcon(service.status);
                  return (
                    <div
                      key={service.id}
                      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {(service as any).service?.name || "Service"}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Started on {formatDate(service.created_at)}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            Cost: ₹{((service as any).service?.price || 0).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getStatusColor(service.status)}`}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="text-sm capitalize">{service.status.replace("_", " ")}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="text-gray-900 font-medium">{service.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all"
                            style={{ width: `${service.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Apply for New Service Tab */}
        {activeTab === 'apply' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Available Services
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableServices.map((service) => (
                  <div
                    key={service.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        <IndianRupee className="w-5 h-5 text-gray-700" />
                        <span className="text-2xl font-bold text-gray-900">
                          {service.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {service.category}
                      </span>
                    </div>
                    <Button
                      onClick={() => handleApplyForService(service)}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <PlusCircle className="w-4 h-4 mr-2" />
                      Apply Now
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
