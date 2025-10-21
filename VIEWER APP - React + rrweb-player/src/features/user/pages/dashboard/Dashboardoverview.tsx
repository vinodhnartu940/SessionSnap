import React from "react";
import { MetricsSummary } from "../../components/MetricsSummary";

const Dashboardoverview = () => {
  return (
    <div>
      <main className="flex-1 overflow-auto">
        <div className="h-full">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-teal-600/5 border-b border-gray-200/60">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome back, John! 👋
                  </h1>
                  <p className="text-gray-600">
                    Here's what's happening with your sessions today.
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Live tracking active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
            <MetricsSummary />

            <div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200/60">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Sessions
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Track and analyze user interactions
                </p>
              </div>
              {/* <SessionsTable onSessionSelect={setSelectedSession} /> */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboardoverview;
