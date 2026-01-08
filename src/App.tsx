import { useState } from "react";
import { Toaster } from "sonner";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { ServiceDetail } from "./pages/ServiceDetail";
import { UserDashboard } from "./pages/UserDashboard";
import { AdminDashboard } from "./pages/AdminDashboard";

type Page = "home" | "login" | "signup" | "service-detail" | "user-dashboard" | "admin-dashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  // Simple routing logic
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "login":
        return <Login />;
      case "signup":
        return <Signup />;
      case "service-detail":
        return <ServiceDetail />;
      case "user-dashboard":
        return <UserDashboard />;
      case "admin-dashboard":
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  // Update navigation to handle our simple routing
  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Intercept anchor clicks for navigation
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const anchor = target.closest("a");
    
    if (anchor && anchor.href) {
      const url = new URL(anchor.href);
      const path = url.pathname;
      
      if (path === "/" || path === "") {
        e.preventDefault();
        handleNavigation("home");
      } else if (path === "/login") {
        e.preventDefault();
        handleNavigation("login");
      } else if (path === "/signup") {
        e.preventDefault();
        handleNavigation("signup");
      } else if (path.startsWith("/service/")) {
        e.preventDefault();
        handleNavigation("service-detail");
      } else if (path === "/user-dashboard") {
        e.preventDefault();
        handleNavigation("user-dashboard");
      } else if (path === "/admin-dashboard") {
        e.preventDefault();
        handleNavigation("admin-dashboard");
      }
    }
  };

  const showNavbar = !["login", "signup", "user-dashboard", "admin-dashboard"].includes(currentPage);
  const showFooter = !["login", "signup", "user-dashboard", "admin-dashboard"].includes(currentPage);

  return (
    <div onClick={handleClick}>
      <Toaster position="top-right" richColors />
      {showNavbar && <Navbar />}
      {renderPage()}
      {showFooter && <Footer />}

      {/* Navigation Helper - Demo Purposes */}
      <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50">
        <div className="text-sm mb-2 text-gray-900">Demo Navigation:</div>
        <div className="space-y-1">
          <button
            onClick={() => handleNavigation("home")}
            className="block w-full text-left text-sm px-3 py-1.5 rounded hover:bg-blue-50 text-blue-600"
          >
            Home
          </button>
          <button
            onClick={() => handleNavigation("login")}
            className="block w-full text-left text-sm px-3 py-1.5 rounded hover:bg-blue-50 text-blue-600"
          >
            Login
          </button>
          <button
            onClick={() => handleNavigation("signup")}
            className="block w-full text-left text-sm px-3 py-1.5 rounded hover:bg-blue-50 text-blue-600"
          >
            Signup
          </button>
          <button
            onClick={() => handleNavigation("service-detail")}
            className="block w-full text-left text-sm px-3 py-1.5 rounded hover:bg-blue-50 text-blue-600"
          >
            Service Detail
          </button>
          <button
            onClick={() => handleNavigation("user-dashboard")}
            className="block w-full text-left text-sm px-3 py-1.5 rounded hover:bg-blue-50 text-blue-600"
          >
            User Dashboard
          </button>
          <button
            onClick={() => handleNavigation("admin-dashboard")}
            className="block w-full text-left text-sm px-3 py-1.5 rounded hover:bg-blue-50 text-blue-600"
          >
            Admin Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
