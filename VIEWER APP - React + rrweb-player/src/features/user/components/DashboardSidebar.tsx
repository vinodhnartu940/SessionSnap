import { useState } from "react";
import {
  Home,
  Play,
  Zap,
  TrendingUp,
  Settings,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { Link, useLocation } from "react-router";

const navigation = [
  { name: "Dashboard", href: "/user/dashboard", icon: Home, badge: null },
  { name: "Sessions", href: "/user/dashboard/sessions", icon: Play, badge: "12" },
  { name: "Heatmaps", href: "/user/dashboard/heatmaps", icon: Zap, badge: null },
  { name: "Funnels", href: "/user/dashboard/funnels", icon: TrendingUp, badge: "3" },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    badge: null,
  },
];

export function DashboardSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`flex flex-col h-screen border-r border-gray-200/60 bg-white/80 backdrop-blur-xl transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Collapse Button */}
      <div className="absolute -right-3 top-6 z-10">
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="h-6 w-6 rounded-full border border-gray-200 bg-white hover:bg-gray-50 shadow-sm transition-all duration-200 hover:shadow-md flex items-center justify-center"
        >
          <ChevronLeft
            className={`h-3 w-3 text-gray-600 transition-transform duration-200 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Logo Section */}
      <div className="p-6 pb-4">
        <Link to="/" className="flex items-center group">
          {!collapsed ? (
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-white font-bold text-sm">SS</span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              </div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                SessionSnap
              </h1>
            </div>
          ) : (
            <div className="relative mx-auto">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-white font-bold text-sm">SS</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-600 via-purple-600 to-teal-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 relative overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm border border-blue-100/50"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  title={collapsed ? item.name : undefined}
                >
                  <div className="flex items-center space-x-3 relative z-10">
                    <item.icon
                      className={`h-5 w-5 transition-colors ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-500 group-hover:text-gray-700"
                      }`}
                    />
                    {!collapsed && (
                      <>
                        <span className="truncate">{item.name}</span>
                        {item.badge && (
                          <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 group-hover:bg-gray-200">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                  {isActive && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-600 rounded-l-full"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto p-4 border-t border-gray-200/60">
        <button
          className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 group"
          title={collapsed ? "Logout" : undefined}
          onClick={() => {
            // Handle logout logic here
          }}
        >
          <LogOut className="h-5 w-5 text-gray-500 group-hover:text-red-500 transition-colors" />
          {!collapsed && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
