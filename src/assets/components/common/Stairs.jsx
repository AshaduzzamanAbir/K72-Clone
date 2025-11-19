import { React, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { useLocation } from "react-router-dom";

const Stairs = (props) => {
  const currentPath = useLocation().pathname;
  const stairParentRef = useRef(null);
  const pageRef = useRef(null);

  console.log(currentPath);

  useGSAP(
    function () {
      const tl = gsap.timeline();

      tl.to(stairParentRef.current, {
        display: "block",
      });

      tl.from(".stair", {
        height: 0,
        stagger: {
          amount: -0.3,
        },
      });
      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: -0.3,
        },
      });

      tl.to(stairParentRef.current, {
        display: "none",
      });

      tl.to(".stair", {
        y: "0%",
        stagger: {
          amount: -0.3,
        },
      });
      tl.from(pageRef.current, {
        opacity: 0,
      });
    },

    [currentPath]
  );

  // console.log(props.children);
  return (
    <div>
      <div ref={stairParentRef} className=" fixed w-full h-screen z-20 top-0">
        <div className="flex fixed w-full h-screen">
          <div className="stair w-1/5 h-screen bg-black"></div>
          <div className="stair w-1/5 h-screen bg-black"></div>
          <div className="stair w-1/5 h-screen bg-black"></div>
          <div className="stair w-1/5 h-screen bg-black"></div>
          <div className="stair w-1/5 h-screen bg-black"></div>
        </div>
      </div>
      <div ref={pageRef}>{props.children}</div>
    </div>
  );
};

export default Stairs;
