import React from "react";
import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <div>
      <div className="bg-[var(--secondary-color)] min-h-screen flex items-center justify-center p-6 overflow-x-hidden">
        <div className="w-full max-w-md text-center flex flex-col items-center">
          <h1 className="text-8xl font-bold text-[var(--primary-color)] tracking-tight">
            404
          </h1>
          <p className="mt-4 text-xl font-medium text-[var(--text-primary)]">
            Oops! Page Not Found
          </p>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            It looks like the page you were searching for doesn't exist or has
            been moved.
          </p>

          <div className="mt-8 w-full">
            <label className="relative flex items-center w-full">
              <div className="absolute left-0 flex items-center pl-3 text-[var(--text-secondary)]">
                <svg
                  fill="currentColor"
                  height="20px"
                  width="20px"
                  viewBox="0 0 256 256"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input
                type="text"
                placeholder="What are you looking for?"
                className="form-input w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-color)] focus:ring-1 focus:ring-[var(--accent-color)] transition-colors duration-200"
              />
            </label>
          </div>

          <div className="mt-6 flex w-full flex-col items-center space-y-3 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            <Link to="/" className="flex w-full sm:w-auto items-center justify-center rounded-lg bg-[black] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-opacity-80 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2">
              <span className="truncate">Go Back Home</span>
            </Link>
          </div>

          <p className="mt-8 text-sm text-[var(--text-secondary)]">
            Need help?{" "}
            <a
              href="#"
              className="font-medium text-[var(--accent-color)] hover:text-[var(--primary-color)] hover:underline transition-colors duration-200"
            >
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
