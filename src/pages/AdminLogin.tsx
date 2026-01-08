import { useState, useEffect } from "react";
import { Mail, Lock, Shield, Building, FileText, Scale } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { toast } from "sonner";

export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, isAdmin, user } = useAuth();

  const floatingIcons = [
    { Icon: Shield, position: "top-10 left-10", delay: "0s" },
    { Icon: Building, position: "top-20 right-20", delay: "0.5s" },
    { Icon: FileText, position: "bottom-20 left-20", delay: "1s" },
    { Icon: Scale, position: "bottom-16 right-16", delay: "1.5s" },
  ];

  // Check admin status after login
  useEffect(() => {
    if (user && !loading) {
      checkAdminAndRedirect();
    }
  }, [user, isAdmin, loading]);

  const checkAdminAndRedirect = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single();

      if (!error && data?.role === 'admin') {
        toast.success("Admin login successful!");
        window.location.href = "/admin-dashboard";
      } else if (data?.role !== 'admin') {
        toast.error("Access denied. Admin credentials required.");
        await supabase.auth.signOut();
        setLoading(false);
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    const { error } = await signIn(email, password);
    
    if (error) {
      setLoading(false);
      toast.error(error.message || "Login failed");
      return;
    }

    // The useEffect will handle the admin check and redirect
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden flex items-center justify-center">
      {/* Floating Icons Background */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map(({ Icon, position, delay }, index) => (
          <div
            key={index}
            className={`absolute ${position} opacity-5 animate-float`}
            style={{ animationDelay: delay }}
          >
            <Icon className="w-24 h-24 text-blue-400" />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg flex items-center gap-2">
              <Shield className="w-6 h-6" />
              <span className="text-2xl font-bold">Admin Portal</span>
            </div>
          </div>
          <h1 className="text-white mb-2 text-3xl font-bold">Lawyer/Worker Login</h1>
          <p className="text-gray-300">Access admin dashboard and manage user documents</p>
        </div>

        {/* Login Card */}
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700 p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter admin email"
                  className="pl-10 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-blue-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="pl-10 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-blue-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-600 bg-gray-700" />
                <span className="text-sm text-gray-300">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-400 hover:text-blue-300 hover:underline">
                Forgot Password?
              </a>
            </div>

            <Button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login as Admin"}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <p className="text-sm text-gray-400 text-center">
              Not an admin?{" "}
              <a href="/login" className="text-blue-400 hover:text-blue-300 hover:underline">
                User Login
              </a>
            </p>
          </div>

          <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
            <p className="text-xs text-yellow-300 text-center">
              ⚠️ This portal is restricted to authorized lawyers and staff only
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            By accessing this portal, you agree to maintain confidentiality and follow all security protocols
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

