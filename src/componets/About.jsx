import React from "react";
import about from "../assets/about.png";
import iconL from "../assets/iconL.png";
import iconR from "../assets/iconR.png";
import Animated from "./Animated";
import { p } from "motion/react-client";
const About = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row md:justify-center p-2.5 gap-15 my-40">
        <div>
          <Animated scale={0.8} y={0}>
            <img
              src={about}
              alt="about-image"
              className="w-90 h-60 md:w-75 md:h-75 lg:w-110 lg:h-80 rounded-3xl mx-auto"
            />
          </Animated>
        </div>

        <div className='text-center'>
          <Animated className="flex items-center justify-center">
            <img src={iconL} alt="" />
            <span> CRAFTED WITH PASSION</span>
            <img src={iconR} alt="" />
          </Animated>

          <Animated>
            <h1 className="font-urbanist text-4xl lg:text-5xl my-4 text-center">
              Experience dining <br />
              beyond expectations
            </h1>
          </Animated>

          <Animated delay={0.2}>
            <p>
              We combine fresh local ingredients, creative recipes and <br />{" "}
              elegant presentation to deliver a memorable experience <br /> with
              every visit.
            </p>
          </Animated>

          <Animated>
            <div className="bg-orange-500 flex rounded-2xl text-white max-w-50 my-4 mx-auto  items-center p-2 gap-2">
              <div>
                <img src={about} alt="about" className="w-12 h-12 rounded-xl" />
              </div>

              <div>
                <p>Bistro Royale, NY</p>
                <a href="#">View on Map</a>
              </div>
            </div>
          </Animated>
        </div>
      </div>
    </>
  );
};

export default About;
