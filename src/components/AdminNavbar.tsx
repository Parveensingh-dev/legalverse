import { useState, useEffect } from "react";
import { LogOut, Users, MessageSquare, FileText, Menu, X, Shield, Phone } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { getAllUserServices } from "../lib/database";
import { UserService } from "../lib/supabase";

export function AdminNavbar() {
  const { user, signOut } = useAuth();
  const [pendingServices, setPendingServices] = useState<UserService[]>([]);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [showChatPanel, setShowChatPanel] = useState(false);

  useEffect(() => {
    loadPendingServices();
  }, []);

  const loadPendingServices = async () => {
    const { data } = await getAllUserServices();
    if (data) {
      const pending = data.filter(s => 
        s.status === 'pending' || s.status === 'in_progress'
      );
      setPendingServices(pending);
    }
  };

  const handleLogout = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <>
      <nav className="bg-gray-900 text-white border-b border-gray-800 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/admin-dashboard" className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-400" />
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded">
                  <span className="text-xl font-bold">Admin Portal</span>
                </div>
              </a>
            </div>

            {/* Navigation Items */}
            <div className="hidden md:flex items-center gap-6">
              {/* Manage User Services */}
              <a
                href="/admin-dashboard?tab=services"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <FileText className="w-5 h-5" />
                <span>User Services</span>
                {pendingServices.length > 0 && (
                  <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {pendingServices.length}
                  </span>
                )}
              </a>

              {/* User Management */}
              <a
                href="/admin-dashboard?tab=users"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Users className="w-5 h-5" />
                <span>Manage Users</span>
              </a>

              {/* Chat Panel */}
              <button
                onClick={() => setShowChatPanel(!showChatPanel)}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors relative"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Chat Panel</span>
                {unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {unreadMessages}
                  </span>
                )}
              </button>

              {/* User Number Display */}
              <div className="flex items-center gap-2 text-gray-300 px-4 border-l border-gray-700">
                <Phone className="w-4 h-4" />
                <span className="text-sm">User: {user?.email || "Admin"}</span>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="p-2 text-gray-300">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Chat Panel Sidebar */}
      {showChatPanel && (
        <div className="fixed right-0 top-16 bottom-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-40">
          <div className="h-full flex flex-col">
            {/* Chat Header */}
            <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
              <h3 className="font-semibold">Customer Chat</h3>
              <button
                onClick={() => setShowChatPanel(false)}
                className="text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-2">
                {pendingServices.map((service) => (
                  <div
                    key={service.id}
                    className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-gray-900">
                          {(service as any).user?.email || "User"}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Service: {(service as any).service?.name || "N/A"}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Status: {service.status}
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm">
                        Chat
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Select a user to chat..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  disabled
                />
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                  Send
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Click on a user above to start chatting and request documents
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Overlay when chat panel is open */}
      {showChatPanel && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setShowChatPanel(false)}
        />
      )}
    </>
  );
}







