import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  const handleReturnHome = () => {
    navigate('/');
  };

  const handleReturnHomeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleReturnHome();
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-gray-100"
      role="main"
      aria-labelledby="not-found-title"
      aria-describedby="not-found-description"
    >
      <div className="text-center">
        <h1 id="not-found-title" className="text-4xl font-bold mb-4">404</h1>
        <p id="not-found-description" className="text-xl text-gray-600 mb-4">
          Oops! Page not found
        </p>
        <p className="text-sm text-gray-500 mb-6">
          The page "{location.pathname}" doesn't exist.
        </p>
        <Button 
          onClick={handleReturnHome}
          onKeyDown={handleReturnHomeKeyDown}
          className="inline-flex items-center gap-2"
          aria-label="Return to home page"
          tabIndex={0}
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          Return to Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
