import { useState, useEffect } from "react";
import { Search, CheckCircle, XCircle, MessageSquare, Phone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { AdminNavbar } from "../components/AdminNavbar";
import { useAuth } from "../contexts/AuthContext";
import { getAllUsers, getAllUserServices, getAllDocuments, updateDocumentStatus, updateUserServiceStatus } from "../lib/database";
import { UserService, Document } from "../lib/supabase";
import { toast } from "sonner";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("services");
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [services, setServices] = useState<UserService[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [chatMessage, setChatMessage] = useState("");

  // Check URL params for tab
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'users') {
      setActiveTab('users');
    } else if (params.get('tab') === 'services') {
      setActiveTab('services');
    }
  }, []);

  useEffect(() => {
    if (user && !authLoading) {
      if (!isAdmin) {
        toast.error("Access denied. Admin only.");
        window.location.href = "/user-dashboard";
        return;
      }
      loadData();
    }
  }, [user, authLoading, isAdmin]);

  const loadData = async () => {
    setLoading(true);
    try {
      const { data: usersData } = await getAllUsers();
      if (usersData) setUsers(usersData);

      const { data: servicesData } = await getAllUserServices();
      if (servicesData) setServices(servicesData);

      const { data: docsData } = await getAllDocuments();
      if (docsData) setDocuments(docsData);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentApproval = async (docId: string, status: "approved" | "rejected") => {
    const { error } = await updateDocumentStatus(docId, status);
    if (error) {
      toast.error("Failed to update document status");
    } else {
      toast.success(`Document ${status}`);
      loadData();
    }
  };

  const handleServiceStatusUpdate = async (serviceId: string, status: UserService['status'], progress?: number) => {
    const { error } = await updateUserServiceStatus(serviceId, status, progress);
    if (error) {
      toast.error("Failed to update service status");
    } else {
      toast.success("Service status updated");
      loadData();
    }
  };

  const handleSendMessage = async () => {
    if (!selectedUser || !chatMessage.trim()) {
      toast.error("Please select a user and enter a message");
      return;
    }
    // Here you would implement actual chat functionality
    toast.success(`Message sent to ${selectedUser.email}`);
    setChatMessage("");
  };

  const handleRequestDocument = async (userId: string, serviceId: string) => {
    // Request document from user
    toast.success("Document request sent to user");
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

  if (!user || !isAdmin) {
    return null;
  }

  const filteredUsers = users.filter(u =>
    u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingServices = services.filter(s => 
    s.status === 'pending' || s.status === 'in_progress'
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('services')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'services'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              User Services ({pendingServices.length})
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Manage Users ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'documents'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Document Approvals ({documents.length})
            </button>
          </nav>
        </div>

        {/* User Services Tab */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">User Requested Services</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">User</th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Progress</th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {services.map((service) => (
                      <tr key={service.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {(service as any).user?.email || "N/A"}
                          </div>
                          <div className="text-xs text-gray-500">
                            {(service as any).user?.phone || "No phone"}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {(service as any).service?.name || "Service"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            service.status === "completed" ? "bg-green-100 text-green-600" :
                            service.status === "in_progress" ? "bg-blue-100 text-blue-600" :
                            "bg-yellow-100 text-yellow-600"
                          }`}>
                            {service.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {service.progress}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {formatDate(service.created_at)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => {
                                setSelectedUser((service as any).user);
                                handleRequestDocument(service.user_id, service.id);
                              }}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              Request Docs
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleServiceStatusUpdate(service.id, 'in_progress', 50)}
                            >
                              Update
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <h2 className="text-xl font-semibold text-gray-900">All Users</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search users..."
                    className="pl-10 w-full sm:w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Phone</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {u.full_name || "N/A"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{u.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{u.phone || "N/A"}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          u.role === "admin" ? "bg-purple-100 text-purple-600" : "bg-gray-100 text-gray-600"
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Button
                          size="sm"
                          onClick={() => setSelectedUser(u)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Chat
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{doc.name}</h3>
                    <p className="text-sm text-gray-600">
                      User: {(doc.user as any)?.email || "N/A"}
                    </p>
                    <p className="text-sm text-gray-500">
                      Service: {(doc.user_service as any)?.service?.name || "General"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Uploaded: {formatDate(doc.created_at)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleDocumentApproval(doc.id, "approved")}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 border-red-600 hover:bg-red-50"
                      onClick={() => handleDocumentApproval(doc.id, "rejected")}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
