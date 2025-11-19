import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import React, { useRef } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const menubar = useRef(null);
  gsap.registerPlugin();

  console.log(menubar);

  useGSAP(function (params) {
    gsap.to(menubar, {
      height: 16,
    });
  });

  return (
    <div className="flex fixed items-start justify-between w-full top-0 px-2 z-4 ">
      <div className="w-34 p-4">
        <svg
          className="w-full h-full"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 103 44"
        >
          <path d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z" />
        </svg>
      </div>
      <Link to="/navfullpage">
        <div
          onMouseEnter={() => {
            menubar.current.style.height = "100%";
          }}
          onMouseLeave={() => {
            menubar.current.style.height = "0";
          }}
          className="menubar bg-black w-58 h-16 flex justify-end relative cursor-pointer "
        >
          <div
            ref={menubar}
            className="menubarChild w-full h-0 bg-[#D3FD50] absolute top-0 duration-200 left-0 z-4"
          ></div>
          <div className="w-15  text-end px-2 z-7">
            <svg
              className="w-full h-full "
              fill="white"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 50 50"
            >
              <path d="M 0 9 L 0 11 L 50 11 L 50 9 Z M 20 24 L 20 26 L 50 26 L 50 24"></path>
            </svg>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Navbar;
