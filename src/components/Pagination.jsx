import React, { useState } from "react";
import { FaChevronLeft } from "react-icons/fa";
import { MdHome } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa6";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { useLocation, useNavigate } from "react-router-dom";

const Pagination = () => {
  let location = useLocation();
  // console.log(location);
  
  const navigate = useNavigate();
  let routes = ["/", "/login", "/register", "/user-account-setting"];

  let userPath = location.pathname
  let pathIndex =routes.indexOf(userPath);
  console.log(pathIndex);
  
  
  // setPage(PathIndex +=1)
  
  
  



  const onNextClick = () => {
    let nextPath = routes[pathIndex +=1]
  
    navigate(nextPath)
  
  };
  const onPreviousClick = () => {

    let prevPath = routes[pathIndex -=1]
    navigate(prevPath)

   
  };

  return (
    <div className="flex items-center justify-center gap-4 text-gray-600">

       <MdHome
        className="text-xl text-gray-400 cursor-pointer hover:text-gray-600"
        onClick={() => navigate("/")}

      />

       <GoChevronLeft
        className="cursor-pointer text-xl text-gray-400 hover:text-gray-600 "
        onClick={onPreviousClick}
      />

      <span className="text-gray-400 text-sm">{pathIndex + 1} of {routes.length}</span>
      <GoChevronRight
        className="cursor-pointer text-xl text-gray-400 hover:text-gray-600"
        onClick={onNextClick}
      />
      
    
    </div>
  );
};

export default Pagination;
