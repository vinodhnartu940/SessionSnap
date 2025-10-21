import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { login, signup } from "../api/authApi";
import { AuthContext } from "../context/AuthContext";

const signupSchema = z
  .object({
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    agreeToTerms: z
      .boolean()
      .refine(
        (val) => val === true,
        "You must agree to the terms and conditions"
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

const Auth = () => {
  const { setAccessToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  const signupForm = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  });

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSignupSubmit = (data) => {
    const user = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      agreedToTerms: data.agreeToTerms,
    };
    signup(user).then((res) => {
      console.log(res);
    });
  };

  const onLoginSubmit = async (logindata) => {
    try {
      const res = await login(logindata);
      const data = await res.data;
      setAccessToken(data.accessToken);
      navigate("/user");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              SessionSnap
            </h1>
            <p className="text-gray-600 mt-2">
              Welcome back! Please sign in to your account
            </p>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 mb-8 border rounded-lg overflow-hidden">
            <button
              onClick={() => setActiveTab("login")}
              className={`py-2 font-medium ${
                activeTab === "login"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-white text-gray-600"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`py-2 font-medium ${
                activeTab === "signup"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-white text-gray-600"
              }`}
            >
              Sign Up
            </button>
          </div>

          {activeTab === "login" && (
            <form
              onSubmit={loginForm.handleSubmit(onLoginSubmit)}
              className="space-y-6"
            >
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  {...loginForm.register("email")}
                  className="w-full border rounded-lg p-2"
                />
                <p className="text-sm text-red-500 mt-1">
                  {loginForm.formState.errors.email?.message}
                </p>
              </div>

              <div>
                <label className="block mb-1 font-medium">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    {...loginForm.register("password")}
                    className="w-full border rounded-lg p-2"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <p className="text-sm text-red-500 mt-1">
                  {loginForm.formState.errors.password?.message}
                </p>
              </div>

              <div className="text-sm">
                <Link
                  className="text-blue-600 hover:text-blue-500"
                  to={"/forgot-password"}
                >
                  Forgot your password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-3 rounded-xl font-semibold"
              >
                Sign In
              </button>
            </form>
          )}

          {activeTab === "signup" && (
            <form
              onSubmit={signupForm.handleSubmit(onSignupSubmit)}
              className="space-y-6"
            >
              <div>
                <label className="block mb-1 font-medium">Full Name</label>
                <input
                  placeholder="Enter your full name"
                  {...signupForm.register("fullName")}
                  className="w-full border rounded-lg p-2"
                />
                <p className="text-sm text-red-500 mt-1">
                  {signupForm.formState.errors.fullName?.message}
                </p>
              </div>

              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  {...signupForm.register("email")}
                  className="w-full border rounded-lg p-2"
                />
                <p className="text-sm text-red-500 mt-1">
                  {signupForm.formState.errors.email?.message}
                </p>
              </div>

              <div>
                <label className="block mb-1 font-medium">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    {...signupForm.register("password")}
                    className="w-full border rounded-lg p-2"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <p className="text-sm text-red-500 mt-1">
                  {signupForm.formState.errors.password?.message}
                </p>
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    {...signupForm.register("confirmPassword")}
                    className="w-full border rounded-lg p-2"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
                <p className="text-sm text-red-500 mt-1">
                  {signupForm.formState.errors.confirmPassword?.message}
                </p>
              </div>

              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  {...signupForm.register("agreeToTerms")}
                  className="mt-1"
                />
                <label className="text-sm">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-500 underline"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-500 underline"
                  >
                    Privacy Policy
                  </a>
                </label>
              </div>
              <p className="text-sm text-red-500 mt-1">
                {signupForm.formState.errors.agreeToTerms?.message}
              </p>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-3 rounded-xl font-semibold"
              >
                Create Account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
