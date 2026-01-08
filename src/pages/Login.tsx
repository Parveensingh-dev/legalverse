import { useState } from "react";
import { Mail, Phone, Lock, FileText, Scale, Briefcase, Building } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { toast } from "sonner";

export function Login() {
  const [loginMethod, setLoginMethod] = useState<"otp" | "password">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signInWithOAuth, signInWithOTP } = useAuth();


  const floatingIcons = [
    { Icon: FileText, position: "top-10 left-10", delay: "0s" },
    { Icon: Scale, position: "top-20 right-20", delay: "0.5s" },
    { Icon: Briefcase, position: "bottom-20 left-20", delay: "1s" },
    { Icon: Building, position: "bottom-16 right-16", delay: "1.5s" },
  ];

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);
    const { error } = await signInWithOTP(email);
    setLoading(false);

    if (error) {
      toast.error(error.message || "Failed to send OTP");
    } else {
      setOtpSent(true);
      toast.success("OTP sent to your email!");
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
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

    // Wait for auth state to update, then check role and redirect
    setTimeout(async () => {
      try {
        const { data: { user: currentUser }, error: userError } = await supabase.auth.getUser();
        
        if (userError || !currentUser) {
          console.error('Error getting user:', userError);
          setLoading(false);
          return;
        }

        // Check user role in database
        const { data: userData, error: roleError } = await supabase
          .from('users')
          .select('role')
          .eq('id', currentUser.id)
          .single();

        if (roleError) {
          console.error('Error fetching user role:', roleError);
          
          // If user doesn't exist in users table, create it
          if (roleError.code === 'PGRST116') {
            const { error: insertError } = await supabase.from('users').insert({
              id: currentUser.id,
              email: currentUser.email || '',
              role: 'user',
            });
            
            if (insertError) {
              console.error('Error creating user profile:', insertError);
            }
            
            toast.success("Login successful!");
            setLoading(false);
            window.location.href = "/user-dashboard";
            return;
          }
          
          // Other error - default to user dashboard
          console.error('Role check failed:', roleError);
          toast.success("Login successful!");
          setLoading(false);
          window.location.href = "/user-dashboard";
          return;
        }

        console.log('User role:', userData?.role);

        // Redirect based on role
        if (userData && userData.role === 'admin') {
          toast.success("Admin login successful!");
          setLoading(false);
          window.location.href = "/admin-dashboard";
        } else {
          toast.success("Login successful!");
          setLoading(false);
          window.location.href = "/user-dashboard";
        }
      } catch (err) {
        console.error('Error during login redirect:', err);
        toast.success("Login successful!");
        setLoading(false);
        window.location.href = "/user-dashboard";
      }
    }, 1500);
  };

  const handleOAuthLogin = async (provider: "google" | "facebook") => {
    setLoading(true);
    await signInWithOAuth(provider);
    // OAuth redirects, so we don't need to handle success here
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center">
      {/* Floating Icons Background */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map(({ Icon, position, delay }, index) => (
          <div
            key={index}
            className={`absolute ${position} opacity-5 animate-float`}
            style={{ animationDelay: delay }}
          >
            <Icon className="w-24 h-24 text-blue-600" />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <a href="/" className="inline-block mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg">
              <span className="text-2xl">LegalServices</span>
            </div>
          </a>
          <h1 className="text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Login to access your account</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          {loginMethod === "otp" ? (
            <form onSubmit={handleOTPSubmit} className="space-y-6">
              {!otpSent ? (
                <>
                  <div>
                    <label htmlFor="email-phone" className="block text-sm text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="email-phone"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Get OTP"}
                  </Button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setLoginMethod("password")}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Login with Password
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-4">
                      OTP sent to {email}. Please check your email.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setOtpSent(false);
                        setEmail("");
                      }}
                      className="text-sm"
                    >
                      Change Email
                    </Button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <form onSubmit={handlePasswordLogin} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setLoginMethod("otp")}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Login with OTP
                </button>
              </div>
            </form>
          )}

          {/* OAuth Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleOAuthLogin("google")}
                disabled={loading}
                className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="ml-2 text-sm">Google</span>
              </button>

              <button
                onClick={() => handleOAuthLogin("facebook")}
                disabled={loading}
                className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="ml-2 text-sm">Facebook</span>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a href="/signup" className="text-blue-600 hover:underline">
                Sign Up
              </a>
            </p>
          </div>

        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            By continuing, you agree to our{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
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
