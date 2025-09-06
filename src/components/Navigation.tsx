import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Plus, School } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-glass-border shadow-glass">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-30 animate-pulse"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative p-2 bg-gradient-primary rounded-xl group-hover:shadow-glow transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3">
              {/* Glowing border effect */}
              <div className="absolute inset-0 bg-gradient-primary rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <GraduationCap className="h-6 w-6 text-primary-foreground relative z-10" />
            </div>
            <div className="relative">
              <span className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block">
                EduManage
              </span>
              {/* Animated underline */}
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500"></div>
            </div>
          </Link>

          <div className="flex items-center space-x-2">
            <Link to="/">
              <Button 
                variant={location.pathname === "/" ? "default" : "ghost"}
                className={`flex items-center space-x-2 relative overflow-hidden transition-all duration-300 ${
                  location.pathname === "/" 
                    ? "btn-modern text-primary-foreground shadow-glow" 
                    : "glass hover:glass-bg hover:scale-105"
                }`}
              >
                <School className="h-4 w-4 z-10 relative" />
                <span className="z-10 relative">View Schools</span>
              </Button>
            </Link>
            
            <Link to="/add-school">
              <Button 
                variant={location.pathname === "/add-school" ? "default" : "ghost"}
                className={`flex items-center space-x-2 relative overflow-hidden transition-all duration-300 ${
                  location.pathname === "/add-school" 
                    ? "btn-modern text-primary-foreground shadow-glow" 
                    : "glass hover:glass-bg hover:scale-105"
                }`}
              >
                <Plus className="h-4 w-4 z-10 relative" />
                <span className="z-10 relative">Add School</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-primary opacity-50"></div>
    </nav>
  );
};

export default Navigation;