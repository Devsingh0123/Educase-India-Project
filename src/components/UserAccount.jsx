import React from 'react'


const UserAccount = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-gray-100 py-6">
      
      {/* CARD */}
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
              src="https://i.pravatar.cc/100"
              alt="profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-purple-600 border-2 border-white rounded-full"></span>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Marry Doe
            </h3>
            <p className="text-xs text-gray-500">
              Marry@gmail.com
            </p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="px-4 pb-4 text-xs text-gray-600 leading-relaxed border-b border-dashed border-gray-300">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </div>

        {/* EMPTY SPACE (same as image) */}
        <div className="h-[280px]"></div>

        {/* BOTTOM DASH */}
        <div className="border-t border-dashed border-gray-300"></div>
      </div>

     
    </div>
  );
};

export default UserAccount;





