import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { HeartPulse } from "lucide-react";

// --- Local UI Component Definitions ---

/**
 * Custom Label component mimicking ShadCN/UI styling.
 * ENHANCEMENT: Changed text color to white for glass morphism contrast.
 */
const Label = ({ htmlFor, children }) => (
  <label
    htmlFor={htmlFor}
    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white"
  >
    {children}
  </label>
);

/**
 * Custom Input component mimicking ShadCN/UI styling.
 * ENHANCEMENT: Changed background to translucent white and adjusted border/ring colors for a softer, glass-like look.
 */
const Input = ({
  id,
  type,
  placeholder,
  value,
  onChange,
  required,
  minLength,
}) => (
  <input
    id={id}
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    required={required}
    minLength={minLength}
    // Updated Tailwind classes for glass morphism inputs
    className="flex h-10 w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm placeholder:text-white/70 text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
  />
);

/**
 * Custom Button component mimicking the 'hero' gradient variant and 'lg' size styling.
 * (No change needed here, the gradient contrast is good)
 */
const Button = ({ type, onClick, disabled, children, loading }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    // Combined Tailwind classes to replicate the 'hero' gradient style
    className="w-full inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors 
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 
            h-11 px-8 
            bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg 
            hover:from-teal-600 hover:to-blue-700 hover:shadow-xl focus-visible:ring-blue-600"
  >
    {loading ? "Processing..." : children}
  </button>
);

// -----------------------------------------------------------

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Function to handle form submission and authentication simulation
  const handleAuth = async (e) => {
    e.preventDefault(); // Prevent default browser form submission (page reload)
    setLoading(true);

    try {
      // Client-side validation
      if (!email || !password) {
        throw new Error("Please enter both email and password.");
      }

      // --- Simulation of a successful sign-in ---
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("Welcome back! (No backend call made)");

      // Redirect user to dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Sign in failed";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Main container is now relative to hold the absolute video, and min-h-screen ensures it fills the view
    <div className="min-h-screen relative flex items-center justify-center px-4">
      {/* 1. Background Video Element */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://www.pexels.com/download/video/19096561/"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* 2. Dark Overlay for better text and card contrast */}
      {/* Retained: Crucial for making the background video less distracting */}
      <div className="absolute inset-0 bg-gray-900 opacity-60 z-0"></div>

      {/* Login Card Container - requires z-10 to sit above the video and overlay */}
      {/* ENHANCEMENT: Increased backdrop-blur and changed card background and border */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 z-10">
        <div className="text-center mb-8">
          {/* App Logo/Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl mb-4 shadow-md">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          {/* Title and Subtitle */}
          {/* ENHANCEMENT: Changed text colors to white/light-gray for contrast */}
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/80">
            Sign in to access your health dashboard
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {/* Email Input */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {/* Sign In Button */}
          <Button type="submit" disabled={loading} loading={loading}>
            Sign In
          </Button>
        </form>

        {/* Signup Link */}
        <div className="mt-6 text-center">
          {/* ENHANCEMENT: Changed text color to a lighter variant */}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="text-sm text-teal-400 hover:underline transition-colors"
          >
            Don't have an account? Sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
