import React from 'react'
import myPhoto from "/my_photo.jpg"
import { CiCamera } from "react-icons/ci";
import { FiCamera } from "react-icons/fi";


const UserAccount = () => {
  return (
    <div className=" flex flex-col items-center justify-between bg-gray-100 py-6">
      
      <div className="w-[320px] bg-white border border-gray-200 rounded-sm shadow-sm">
        
        {/* HEADER */}
        <div className="px-4 py-3 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800">
            Account Settings
          </h2>
        </div>

        {/* PROFILE */}
        <div className="px-4 py-4 flex gap-3 items-start">
          <div className="relative">
            <img
              src={myPhoto}
              alt="profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#6c5ce7] rounded-full flex items-center justify-center">
    <FiCamera className="text-white fill-[#eae5e5a1] stroke-white text-[9px]" />
  </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-800">
             Dev Singh
            </h3>
            <p className="text-xs text-gray-500">
              iamdevsingh123@gmail.com
            </p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="px-4 pb-4 text-xs text-gray-600 leading-relaxed border-b border-dashed border-gray-300">
          I'm a passionate learner who's always willing to learn and work across technologies and domains. I love to explore new technologies to solve real-world problem.
        </div>

        {/* EMPTY SPACE (same as image) */}
        <div className="h-[280px]"></div>

     
        <div className="border-t border-dashed border-gray-300"></div>
      </div>

     
    </div>
  );
};

export default UserAccount;





