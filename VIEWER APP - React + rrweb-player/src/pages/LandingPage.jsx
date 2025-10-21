import React from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Eye,
  Shield,
  MapPin,
  AlertCircle,
  Mail,
  Twitter,
  Github,
  Linkedin,
  CheckCircle,
  Users,
  Zap,
  Clock,
  MousePointer,
} from "lucide-react";

import { Link, useNavigate } from "react-router";

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">
                  SessionSnap
                </span>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                Pricing
              </a>
              <a
                href="#about"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                Contact
              </a>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                onClick={() => navigate("/auth")}
              >
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-32 bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Capture, Replay, and
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    {" "}
                    Understand
                  </span>
                  <br />
                  Every User Session
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Powerful session recording tool to help you improve user
                  experience, debug faster, and grow smarter.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 hover:shadow-xl"
                  to="/auth"
                >
                  Get Started Free
                </Link>
                <button className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:bg-gray-50">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <span>✓ 14-day free trial</span>
                <span>✓ No credit card required</span>
                <span>✓ Cancel anytime</span>
              </div>
            </div>

            {/* Session Recording Mockup */}
            {/* <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="text-xs text-gray-500">
                      Session Recording
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      </div>
                      <div className="text-sm text-gray-600">
                        User clicked "Add to Cart"
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full animate-pulse"
                        style={{ width: "65%" }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <SkipBack className="w-4 h-4 text-gray-400" />
                        <Play className="w-5 h-5 text-blue-600" />
                        <SkipForward className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="text-xs text-gray-500">2:34 / 4:12</div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="text-xs text-purple-600 font-medium">
                      User Journey
                    </div>
                    <div className="text-lg font-bold text-purple-700">
                      8 steps
                    </div>
                  </div>
                  <div className="bg-teal-50 p-3 rounded-lg">
                    <div className="text-xs text-teal-600 font-medium">
                      Session Time
                    </div>
                    <div className="text-lg font-bold text-teal-700">4:12</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full opacity-10 animate-pulse delay-700"></div>
            </div> */}
            {/* Illustration */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                {/* Browser mockup */}
                <div className="bg-gray-100 rounded-t-lg p-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <div className="ml-4 bg-white rounded px-3 py-1 text-xs text-gray-600 flex-1">
                      https://yoursite.com
                    </div>
                  </div>
                </div>

                {/* Session replay visualization */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MousePointer className="text-blue-500" size={20} />
                    <div className="text-sm text-gray-600">
                      User clicked "Sign Up"
                    </div>
                    <div className="text-xs text-gray-400 ml-auto">0:23</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Eye className="text-teal-500" size={20} />
                    <div className="text-sm text-gray-600">
                      Viewed pricing page
                    </div>
                    <div className="text-xs text-gray-400 ml-auto">0:45</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Play className="text-purple-500" size={20} />
                    <div className="text-sm text-gray-600">
                      Session replay active
                    </div>
                    <div className="text-xs text-gray-400 ml-auto">Live</div>
                  </div>

                  {/* Timeline */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">
                        Session Timeline
                      </span>
                      <span className="text-xs text-gray-500">2:34 / 5:12</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-blue-500 text-white rounded-full p-3 shadow-lg animate-bounce">
                <Play size={20} />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-teal-500 text-white rounded-full p-3 shadow-lg animate-pulse">
                <Eye size={20} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to understand your users
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive session recording and analytics to help you optimize
              user experience and boost conversions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <Play className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Full DOM Replay
              </h3>
              <p className="text-gray-600">
                Watch exactly how users interact with your site. Every click,
                scroll, and form input captured in perfect detail.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-200 transition-colors duration-300">
                <MapPin className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                User Journey Mapping
              </h3>
              <p className="text-gray-600">
                Visualize complete user paths through your application to
                identify drop-off points and optimization opportunities.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-200 transition-colors duration-300">
                <AlertCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Error Logging
              </h3>
              <p className="text-gray-600">
                Automatically capture JavaScript errors and console logs to
                debug issues faster and improve user experience.
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors duration-300">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Privacy Controls
              </h3>
              <p className="text-gray-600">
                Built-in privacy features to protect sensitive data. GDPR
                compliant with customizable data retention policies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Why Leading Companies Choose SessionSnap
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Join thousands of product teams who trust SessionSnap to deliver
              exceptional user experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors duration-300">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Lightning Fast Setup
              </h3>
              <p className="text-blue-100">
                Get started in under 5 minutes with our simple JavaScript
                snippet
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Team Collaboration
              </h3>
              <p className="text-blue-100">
                Share insights across your entire team with powerful
                collaboration tools
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors duration-300">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Enterprise Ready
              </h3>
              <p className="text-blue-100">
                SOC 2 compliant with enterprise-grade security and reliability
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors duration-300">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Real-time Insights
              </h3>
              <p className="text-blue-100">
                Get instant notifications when critical user issues occur
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 hover:shadow-xl"
              to={"/auth"}
            >
              Start Your Free Trial Today
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold">SessionSnap</span>
              </div>
              <p className="text-gray-400">
                Empowering teams to understand user behavior and optimize
                digital experiences.
              </p>
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>hello@sessionsnap.com</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    GDPR
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2025 SessionSnap. All rights reserved.
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
