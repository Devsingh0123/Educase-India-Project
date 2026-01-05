import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate =useNavigate()
  return (
    <form className="flex items-center justify-center bg-[#f7f8f9] p-4">
      <div className="w-full max-w-sm rounded-xl bg-white shadow-sm border border-gray-200 overflow-hidden min-h-[500px]">
        {/* Content area */}
        <div className="px-6 pt-8">
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">
            Signin to your
            <br />
            PopX account
          </h1>
          <p className="text-gray-400 text-sm mt-2 mb-6">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          {/* Form */}
          <div className="space-y-5">
            {/* Email Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Password Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Login Button */}
            <button className="w-full py-3 px-4 rounded-md bg-[#cbcbcb] text-white font-medium cursor-pointer"
            onClick={()=>navigate("/user-account-setting")}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default Login