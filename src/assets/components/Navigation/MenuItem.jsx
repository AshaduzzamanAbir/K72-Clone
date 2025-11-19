import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { CSSPlugin } from "gsap/CSSPlugin";
import gsap from "gsap/all";

const MenuItem = ({ title, children, className = "", to = "" }) => {
  const menuRef = useRef(null);
  gsap.registerPlugin();

  const handleEnter = () => {
    gsap.to(menuRef.current, {
      height: "100%",
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(menuRef.current, {
      height: "0%",
      duration: 0.4,
      ease: "power3.out",
    });
  };

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative flex flex-col items-center justify-center w-full cursor-pointer border-t-2 ${className}`}
    >
      <h2 className="text-[7vw] tracking-tight leading-[7vw] uppercase">
        {title}
      </h2>

      <div
        ref={menuRef}
        className="absolute h-0 top-0 left-0 overflow-hidden w-full bg-[#D3FD50]"
      >
        {children}
      </div>
    </div>
  );
};

export default MenuItem;
