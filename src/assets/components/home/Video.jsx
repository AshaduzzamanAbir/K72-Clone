import React, { useState, useEffect } from "react";

const Video = () => {
  return (
    <div className="w-full h-full">
      <video
        loop
        autoPlay
        muted
        width={100}
        height={100}
        className="w-full h-full object-cover"
        src="../../../public/video.mp4"
      ></video>
    </div>
  );
};

export default Video;
