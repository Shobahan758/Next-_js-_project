import React from "react";

const SignUp = () => {
  return (
    <div className="bg-white min-h-screen flex items-center justify-center">

      <div className="w-full max-w-6xl border rounded-md overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT: Login Form */}
        <div className="px-12 py-14">
          <h1 className="text-3xl font-semibold text-gray-800 mb-1">
            Welcome to NovaCRM!
          </h1>
          <p className="text-gray-500 mb-8">
            Best tool for business management
          </p>

          {/* Google Sign In */}
          <button className="w-full border border-gray-300 rounded-lg py-3 flex items-center justify-center gap-2 mb-6 hover:bg-gray-50">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5 h-5"
              alt="Google"
            />
            <span className="text-sm font-medium text-gray-700">
              Sign in with Google
            </span>
          </button>

          {/* OR */}
          <div className="flex items-center mb-6">
            <hr className="flex-grow border-gray-200" />
            <span className="px-4 text-sm text-gray-400">OR</span>
            <hr className="flex-grow border-gray-200" />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              defaultValue="ugaka1204@gmail.com"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
                👁️
              </span>
            </div>
          </div>

          {/* Forgot */}
          <div className="text-right mb-6">
            <a href="#" className="text-sm text-gray-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Sign In */}
          <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition">
            Sign In
          </button>
        </div>

        {/* RIGHT: Image */}
        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            className="w-full h-full object-cover"
            alt="Teamwork"
          />
        </div>

      </div>

    </div>
  );
};

export default SignUp;
