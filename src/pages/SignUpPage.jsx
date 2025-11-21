import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { HeartPulse } from "lucide-react";

// --- Local UI Component Definitions ---

/**
 * Custom Label component mimicking ShadCN/UI styling.
 * Updated: Changed text color to white for glass morphism contrast.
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
 * Updated: Changed to translucent white background, white border, and white text/placeholder for glass look.
 */
const Input = ({
  id,
  type,
  placeholder,
  value,
  onChange,
  required,
  minLength,
  pattern,
}) => (
  <input
    id={id}
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    required={required}
    minLength={minLength}
    pattern={pattern}
    // Updated Tailwind classes for glass morphism inputs
    className="flex h-10 w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm placeholder:text-white/70 text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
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
    // Corrected 'bg-linear-to-r' to 'bg-gradient-to-r'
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

const SignupPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [loading, setLoading] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault(); // Prevent page reload
    setLoading(true);

    try {
      // Form Validation Logic
      if (!firstName || !lastName || !phone || !city || !email || !password) {
        throw new Error(
          "Please fill out all required details for registration."
        );
      }

      // --- Simulation of a successful sign-up ---
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success(
        "Account created! Welcome to HealthPro! (No backend call made)"
      );

      // Navigate to the login page after successful "registration"
      navigate("/login");
      // -------------------------------------------
    } catch (error) {
      console.error("Auth error:", error);
      // Ensure error is treated as an object for toast.error
      const errorMessage =
        error instanceof Error ? error.message : "Registration failed";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Updated: Main container now includes video background and dark overlay
    <div className="min-h-screen relative flex items-center justify-center px-4">
      {/* 1. Background Video Element (Copied from LoginPage) */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://www.pexels.com/download/video/19096561/"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* 2. Dark Overlay for better text and card contrast (Copied from LoginPage) */}
      <div className="absolute inset-0 bg-gray-900 opacity-60 z-0"></div>

      {/* Signup Card Container */}
      {/* Updated: Applied glass morphism styles (translucent background, heavy blur, light border) */}
      <div className="w-full max-w-xl bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 z-10">
        <div className="text-center mb-6">
          {/* App Logo/Icon */}
          {/* <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl mb-4 shadow-md">
            <HeartPulse className="w-8 h-8 text-white" />
          </div> */}
          {/* Updated: Text color to white */}
          <h1 className="text-3xl font-bold text-white mb-2">Join HealthPro</h1>
          <p className="text-white/80">
            Create an account to get personalized health insights
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-2">
          <div className="grid grid-cols-2 gap-4">
            {/* First Name Input */}
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                type="text"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            {/* Last Name Input */}
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Phone Input */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="9898989898"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              pattern="[0-9]{8,15}"
            />
          </div>
          {/* City Input */}
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              type="text"
              placeholder="Mumbai"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>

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

          {/* Create Account Button */}
          <Button type="submit" disabled={loading} loading={loading}>
            Create Account
          </Button>
        </form>

        {/* Sign In Link */}
        <div className="mt-4 text-center">
          {/* Updated: Link color to a light teal */}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-sm text-teal-400 hover:underline transition-colors"
          >
            Already have an account? Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
