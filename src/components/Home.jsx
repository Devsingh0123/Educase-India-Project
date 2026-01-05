import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate =useNavigate()
  
  
  return (
     <div className="flex items-center justify-center bg-[#f7f8f9] p-4">
      <div className="w-full max-w-sm rounded-xl bg-white shadow-sm border border-gray-200 overflow-hidden">
       {/*  Content area */}
        <div className="relative h-80">
           
        </div>

        {/*Lower content */}
        <div className="px-6 pb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to PopX
          </h1>
          <p className="text-gray-400 text-sm mb-6">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          {/* Buttons */}
          <div className="space-y-3">
            <button className="w-full py-3 px-4 rounded-md bg-[#6c5ce7] text-white font-medium hover:bg-[#5b4cdb] transition-colors"
            onClick={()=>navigate("/register")}
            >
              Create Account
            </button>
            <button className="w-full py-3 px-4 rounded-md bg-[#c8bffa] text-[#4a4a6a] font-medium hover:bg-[#b8acea] transition-colors"
            
             onClick={()=>navigate("/login")}
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
