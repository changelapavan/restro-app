import React from "react";
import { timingData } from "../assets/data";
import { div } from "motion/react-client";
import Animated from "./Animated";

const Timing = () => {
  return (
    <div className="flex justify-center">

      <div className="relative bg-[url(src/assets/restro-timing.png)] w-90 md:w-160 lg:w-250 bg-cover bg-no-repeat bg-center rounded-3xl my-15">
       <Animated delay={0.2}>
        <div className=" bg-white p-4 w-75 md:w-85 lg:150 my-10 mx-auto md:mx-10 md:text-xl rounded-2xl">
          <h2 className="font-urbanist font-bold">Opening Time:</h2>
          <div>
            {timingData.map((time, index) => {
              return (
                <Animated delay={index * 0.15}>
                <div className="flex gap-10 my-4 md:my-8">
                  <p className="w-30">{time.day}</p>
                  <p>{time.hours}</p>
                </div>
                </Animated>
              );
            })}
          </div>
        <Animated delay={0.2}>
          <a
            href="#booking-process"
            className="block text-center bg-orange-500 text-white p-3 rounded-2xl"
          >
            Book a table
          </a>
        </Animated>
        </div>
       </Animated>
      </div>
    </div>
  );
};

export default Timing;
