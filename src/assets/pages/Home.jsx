import React from "react";
import Video from "../components/home/Video";
import HeroText from "../components/home/HeroText";
import HeroBottomText from "../components/home/HeroBottomText";
import HeroTextCenter from "../components/home/HeroTextCenter";

const Home = () => {
  return (
    <div>
      <div className="h-screen w-screen fixed ">
        <Video />
      </div>
      <div className="relative h-screen w-screen flex flex-col justify-end items-center pb-2">
        <HeroText />
        <HeroTextCenter />
        <HeroBottomText />
      </div>
    </div>
  );
};

export default Home;
