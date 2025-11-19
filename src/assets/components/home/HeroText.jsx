import React from "react";
import Video from "./Video";

const HeroText = () => {
  return (
    <div className="absolute top-0 left-0 mt-4 text-white flex flex-col w-full justify-center items-center">
      <div className="text-[8rem] font-[fontone] leading-[8vw]  flex justify-center uppercase ">
        L'étincelle
      </div>
      <div className="text-[8rem] font-[fontone]  justify-center uppercase leading-[8vw] flex items-center ">
        qui
        <div className="w-[14vw] h-[12vh]  rounded-full overflow-hidden">
          <Video width="full" height="full" className="border" />
        </div>{" "}
        génère
      </div>
      <div className="text-[8rem] font-[fontone] flex justify-center uppercase leading-[8vw] ">
        la créativité
      </div>
    </div>
  );
};

export default HeroText;
