import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Register = () => {
   const [isAgency, setIsAgency] = useState(true);

    const navigate =useNavigate()
  return (
    <form className="flex items-center justify-center bg-[#f7f8f9] p-4">
      <div className="w-full max-w-sm rounded-xl bg-white shadow-sm border border-gray-200 overflow-hidden flex flex-col min-h-[600px]">
        {/* Content area */}
        <div className="px-6 pt-8 flex-1">
          
          <div className="flex items-start gap-2 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">
              Create your
              <br />
              PopX account
            </h1>
           
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* Full Name Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Full Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue="Dev Singh"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Phone Number Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Phone number<span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                defaultValue="6200481457"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Email Address Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Email address<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                defaultValue="iamdevsingh123@gmail.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Password Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                defaultValue="Educase India"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Company Name Field */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-[#6c5ce7] font-medium">
                Company name
              </label>
              <input
                type="text"
                defaultValue="Educase India"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:border-[#6c5ce7]"
              />
            </div>

            {/* Are you an Agency? */}
            <div>
              <p className="text-sm text-gray-700 mb-3">
                Are you an Agency?<span className="text-red-500">*</span>
              </p>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isAgency ? "border-[#6c5ce7]" : "border-gray-300"
                    }`}
                    onClick={() => setIsAgency(true)}
                  >
                    {isAgency && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#6c5ce7]"></div>
                    )}
                  </div>
                  <span className="text-sm text-gray-700">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      !isAgency ? "border-[#6c5ce7]" : "border-gray-300"
                    }`}
                    onClick={() => setIsAgency(false)}
                  >
                    {!isAgency && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#6c5ce7]"></div>
                    )}
                  </div>
                  <span className="text-sm text-gray-700">No</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Create Account Button - Fixed at bottom */}
        <div className="px-6 pb-6 mt-auto">
          <button className="w-full py-3 px-4 rounded-md bg-[#6c5ce7] text-white font-medium hover:bg-[#5b4cdb] transition-colors"
          onClick={()=>navigate("/user-account-setting")}
          >
            Create Account
          </button>
        </div>
      </div>
    </form>
  )
}

export default Register
