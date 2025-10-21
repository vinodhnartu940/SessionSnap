import { Search, LogOut, Settings, Bell } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function DashboardTopBar({ user }) {
  // Simple dropdown open/close logic
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClick);
    } else {
      document.removeEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/60 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="search"
              placeholder="Search sessions, users, pages..."
              className="w-full pl-12 pr-4 h-11 bg-gray-50/80 border border-gray-200/60 rounded-xl 
                       focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-50 
                       transition-all duration-200 placeholder:text-gray-500
                       hover:bg-gray-50 hover:border-gray-300 outline-none"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <kbd className="hidden sm:inline-flex h-6 select-none items-center gap-1 rounded border border-gray-200 bg-gray-100 px-2 font-mono text-xs text-gray-600">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        {/* User/Notifications */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative h-9 w-9 rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center">
            <Bell className="h-4 w-4 text-gray-600" />
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-red-500 text-white text-xs font-bold shadow">
              3
            </span>
          </button>

          {/* User Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              className="h-9 w-9 rounded-full hover:ring-2 hover:ring-blue-100 transition-all border-1 border-gray-200 flex items-center justify-center"
              aria-haspopup="true"
              aria-expanded={open}
            >
              {/* Avatar fallback only */}
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                <UserAvatar fullName={user.firstName}></UserAvatar>
              </div>
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-64 rounded-lg bg-white border border-gray-200 shadow-lg z-20 p-2 animate-fadeIn">
                {/* User Info */}
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50/50">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg border-1 border-white shadow-sm">
                    <UserAvatar fullName={user.fullName}></UserAvatar>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {user.fullName}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {user.email}
                    </p>
                    <span className="mt-1 text-xs inline-block px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      Pro Plan
                    </span>
                  </div>
                </div>
                <hr className="my-2" />
                <button
                  className="w-full flex items-center rounded-md p-3 text-gray-700 hover:bg-gray-50 text-sm transition cursor-pointer"
                  onClick={() => {
                    /* navigate to settings or open modal */
                  }}
                >
                  <Settings className="mr-3 h-4 w-4 text-gray-500" />
                  Account Settings
                </button>
                <hr className="my-1" />
                <button
                  className="w-full flex items-center rounded-md p-3 text-red-600 hover:bg-red-50 text-sm transition cursor-pointer"
                  onClick={() => {
                    /* sign out logic */
                  }}
                >
                  <LogOut className="mr-3 h-4 w-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function UserAvatar({ fullName }) {
  const getInitials = (name) => {
    const parts = name?.trim()?.split(" ");
    const first = parts?.[0] ? parts[0][0].toUpperCase() : "";
    const last = parts?.[1] ? parts[1][0].toUpperCase() : "";
    return `${first}${last}`;
  };

  return <div>{getInitials(fullName)}</div>;
}
