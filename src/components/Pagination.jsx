import React, { useState } from "react";
import { FaChevronLeft, FaHome } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router-dom";

const Pagination = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const routes = ["/", "/login", "/register", "/user-account-setting"];

  const onNextClick = () => {
    let idx = routes.indexOf(location.pathname);
    let path = routes.length - 1 === idx ? routes[0] : routes[idx + 1];
    let pageNo = routes.length - 1 === idx ? 1 : idx + 1 + 1;
    navigate(path);
    setPage(pageNo);
  };
  const onPreviousClick = () => {
    let idx = routes.indexOf(location.pathname);
    let pageNo = idx === 0 ? routes.length : idx + 1 - 1;
    let path = idx === 0 ? routes[routes.length - 1] : routes[idx - 1];
    navigate(path);
    setPage(pageNo);
  };

  return (
    <div className="flex items-center gap-4 text-gray-600">

       <FaHome
        className="text-lg cursor-pointer"
        onClick={() => navigate("/")}

      />

       <FaChevronLeft
        className="cursor-pointer"
        onClick={onPreviousClick}
      />

      <span>{page} of {routes.length}</span>
      <FaChevronRight
        className="cursor-pointer"
        onClick={onNextClick}
      />
      
      {/* <div className="flex items-center gap-2 ">
        <button onClick={onPreviousClick} className="px-2 py-1 bg-amber-300 rounded-md">
          {"<"}
        </button>
        <span>{page} of {routes.length}</span>
        <button onClick={onNextClick} className="px-2 py-1 bg-gray-700 rounded-md">
          {">"}
        </button>
      </div> */}
    </div>
  );
};

export default Pagination;
