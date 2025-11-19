import React from "react";
import { Link } from "react-router-dom";

const HeroBottomText = () => {
  return (
    <div className="font-[fonttwo] w-full text-white flex items-center justify-center gap-5 ">
      <Link
        to="/projects"
        className="text-[5rem] px-6 py-2 leading-[5vw] border-3 rounded-full flex flex-col justify-between  uppercase cursor-pointer hover:text-yellow-300 duration-300 pt-4"
      >
        Project
      </Link>
      <Link
        to="/agence"
        className="text-[5rem] px-6 py-2 leading-[5vw] border-3 rounded-full flex flex-col justify-between  uppercase cursor-pointer hover:text-yellow-300 duration-300 pt-4"
      >
        Agence
      </Link>
    </div>
  );
};

export default HeroBottomText;
