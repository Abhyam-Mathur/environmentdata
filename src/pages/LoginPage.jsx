import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { HeartPulse } from "lucide-react";

// --- Local UI Component Definitions ---

/**
 * Custom Label component mimicking ShadCN/UI styling.
 */
const Label = ({ htmlFor, children }) => (
  <label
    htmlFor={htmlFor}
    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-700"
  >
    {children}
  </label>
);

/**
 * Custom Input component mimicking ShadCN/UI styling.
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
    // Tailwind classes mimicking the Input component style
    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
  />
);

/**
 * Custom Button component mimicking the 'hero' gradient variant and 'lg' size styling.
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
               bg-linear-to-r from-teal-500 to-blue-600 text-white shadow-lg 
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      {/* Login Card Container */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          {/* App Logo/Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-r from-teal-500 to-blue-600 rounded-2xl mb-4 shadow-md">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          {/* Title and Subtitle */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-500">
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
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="text-sm text-blue-600 hover:underline transition-colors"
          >
            Don't have an account? Sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
