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

const SignupPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [loading, setLoading] = useState(false);

  // Removed useEffect for Supabase session checking and auto-redirect.

  const handleAuth = async (e) => {
    e.preventDefault(); // Prevent page reload
    setLoading(true);

    try {
      // Form Validation Logic
      if (!firstName || !lastName || !phone || !city) {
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      {/* Signup Card Container (Updated styling to match Login Page) */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          {/* App Logo/Icon (Updated styling to match Login Page) */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-r from-teal-500 to-blue-600 rounded-2xl mb-4 shadow-md">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Join HealthPro
          </h1>
          <p className="text-gray-500">
            Create an account to get personalized health insights
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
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
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-sm text-blue-600 hover:underline transition-colors"
          >
            Already have an account? Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
