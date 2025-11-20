import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Component that forces the window to scroll to the top (0,0)
 * whenever the React Router path changes.
 */
function ScrollToTop() {
  // Get the current location object from React Router
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll the window to the top (x=0, y=0)
    window.scrollTo(0, 0);

    // The effect runs every time 'pathname' (the route) changes
  }, [pathname]);

  // This component doesn't render any UI
  return null;
}

export default ScrollToTop;
