import Link from "next/link"

function Login() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="loginpag flex">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">

          {/* Left side */}
          <div className="p-10">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-xl font-semibold text-teal-600">NovaCRM</h1>
              <p className="text-sm text-gray-500">
                Already have an account?{" "}
                <Link href="/login" className="text-teal-600 font-medium">
                  Login
                </Link>
              </p>
            </div>

            <h2 className="text-3xl font-bold mb-2 text-gray-800 text-center">Welcome to NovaCRM!</h2>
            <p className="text-gray-500 mb-6 text-center">
              Best tool for business management
            </p>

            <button className="w-full border rounded-lg py-2 flex items-center justify-center gap-2 mb-6 hover:bg-gray-50">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5"
                alt="Google"
              />
              <span className="text-sm font-medium text-gray-800">Sign up with Google</span>
            </button>

            <div className="flex items-center mb-6">
              <hr className="flex-grow border-gray-200" />
              <span className="px-4 text-sm text-gray-400">OR</span>
              <hr className="flex-grow border-gray-200" />
            </div>

            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-800">Full Name</label>
                <input
                  type="text"
                  placeholder="Nanyonga Rahmah"
                  className="w-full mt-1 px-4 py-2 border rounded-lg text-gray-800 focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-800">Email</label>
                <input
                  type="email"
                  placeholder="ugaka1204@gmail.com"
                  className="w-full mt-1 px-4 py-2 border text-gray-800 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-800">Password</label>
                <input
                  type="password"
                  placeholder="password"
                  className="w-full mt-1 px-4 py-2 border text-gray-800 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-800">Confirm Password</label>
                <input
                  type="password"
                  placeholder="password"
                  className="w-full mt-1 px-4 py-2 border text-gray-800 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700">
                Sign Up
              </button>
            </form>

            <p className="text-xs text-gray-400 mt-4 text-center">
              By clicking on sign up, you agree to NovaCRM’s{" "}
              <Link href="/terms" className="underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
            </p>
          </div>

          {/* Right side */}
          <div className="relative hidden md:block">
            <img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
              className="w-full h-full object-cover"
              alt="User"
            />

            <div className="absolute bottom-6 left-6 right-6 bg-black/60 text-white p-5 rounded-xl">
              <p className="text-sm mb-3">
                “With NovaCRM, your customer relationship can be enjoyable as
                your product. When it's this easy, customers keep coming back.”
              </p>

              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">Natukunda Cathy</p>
                  <p className="text-xs text-gray-300">
                    Tech Lead, WindSol
                  </p>
                </div>
                <div className="flex text-yellow-400">★★★★★</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login
