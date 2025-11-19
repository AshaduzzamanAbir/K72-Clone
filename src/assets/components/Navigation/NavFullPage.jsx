import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap/all";
import MenuItem from "./MenuItem";
import { Link, useNavigate } from "react-router-dom";

const NavFullPage = () => {
  const croseButton = useRef(null);
  const fullPageMenu = useRef(null);
  const navigate = useNavigate();

  gsap.registerPlugin();

  return (
    <div
      ref={fullPageMenu}
      className="hidden text-black bg-white font-[fonttwo] mt-40 z-9999"
    >
      <Link onClick={() => navigate(-1)}>
        <div className="w-32 h-32 bg-black absolute top-3 right-5 group">
          <div
            ref={croseButton}
            className="flex items-center cursor-pointer justify-center "
          >
            <div className="h-35 w-[3px] rotate-45 bg-white group-hover:bg-[#D3FD50]"></div>
            <div className="h-35 w-[3px] -rotate-45 bg-white group-hover:bg-[#D3FD50]"></div>
          </div>
        </div>
      </Link>
      <MenuItem title="Projects" to="/projects">
        <div className="moveX w-full h-full mt-2 flex items-center gap-12">
          {/* content */}
          <div className="moveX w-full h-full mt-2 flex items-center justify-between gap-12 flex-nowrap z-999">
            {" "}
            <h2 className="text-[7vw] tracking-tighter whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 tracking-tight shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda"
              alt=""
            />{" "}
            <h2 className="text-[7vw] tracking-tight whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b"
              alt=""
            />{" "}
          </div>
          {/* content */}
        </div>
      </MenuItem>

      <MenuItem title="Agence">
        <div className="moveX w-full h-full mt-2 flex items-center gap-12">
          {/* content */}

          <div className="moveX w-full h-full mt-2 flex items-center justify-between gap-12 flex-nowrap z-999">
            {" "}
            <h2 className="text-[7vw] tracking-tighter whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 tracking-tight shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda"
              alt=""
            />{" "}
            <h2 className="text-[7vw] tracking-tight whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b"
              alt=""
            />{" "}
          </div>
          {/* content */}
        </div>
      </MenuItem>

      <MenuItem title="Contact">
        <div className="moveX w-full h-full mt-2 flex items-center gap-12">
          {/* content */}
          <div className="moveX w-full h-full mt-2 flex items-center justify-between gap-12 flex-nowrap z-999">
            {" "}
            <h2 className="text-[7vw] tracking-tighter whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 tracking-tight shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda"
              alt=""
            />{" "}
            <h2 className="text-[7vw] tracking-tight whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b"
              alt=""
            />{" "}
          </div>
          {/* content */}
        </div>
      </MenuItem>

      <MenuItem title="Blogue " className="border-b-2">
        <div className="moveX  w-full h-full mt-2 flex items-center gap-12">
          {/* content */}
          <div className="moveX  w-full h-full mt-2 flex items-center justify-between gap-12 flex-nowrap z-999">
            {" "}
            <h2 className="text-[7vw] tracking-tighter whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 tracking-tight shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda"
              alt=""
            />{" "}
            <h2 className="text-[7vw] tracking-tight whitespace-nowrap leading-[7vw] uppercase ">
              {" "}
              pout tour voir{" "}
            </h2>{" "}
            <img
              className="w-60 h-20 -mt-4 shrink-0 rounded-full object-cover"
              src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b"
              alt=""
            />{" "}
          </div>
          {/* content */}
        </div>
      </MenuItem>
    </div>
  );
};

export default NavFullPage;
