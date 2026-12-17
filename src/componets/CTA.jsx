import React from "react";
import Animated from "./Animated";

const CTA = () => {
  const imageClass =
    "w-25 h-25 md:w-30 md:h-30 lg:w-35 lg:h-35 hover:scale-110";
  return (
    <div className="bg-orange-500 w-full h-115 text-white px-4 lg:px-48">
        <Animated>
      <div className="flex w-full justify-between p-3">
        <img src="src/assets/dish1.png" alt="dish-1" className={imageClass} />
        <img src="src/assets/dish2.png" alt="dish-2" className={imageClass} />
      </div>
        </Animated>

      <div className="text-center lg:-mb-20">
        <Animated>
        <h2 className="font-semibold text-2xl md:text-4xl">
          Every Meal Is Made <br /> To Be Remembered
        </h2>
        </Animated>

        <Animated delay={0.2} y={20}>
        <p className="my-3 md:text-lg">
          Join us for fresh ingredients, signature recipes and an <br />
          unforgettable dining experience.
        </p>
        </Animated>

        <Animated delay={0.2}>
        <a
          href="#booking-process"
          className="bg-white text-black hover:bg-slate-300 p-3 rounded-2xl inline-block my-2 md:text-lg"
        >
          Book your Table
        </a>
        </Animated>
      </div>

      <Animated>
      <div className="flex w-full justify-between p-3 lg:justify-around md:-mt-15 lg:gap-x-80 lg:-mt-25">
        <img src="src/assets/dish3.png" alt="dish-3" className={imageClass} />
        <img src="src/assets/dish4.png" alt="dish-4" className={imageClass} />
      </div>
      </Animated>

    </div>
  );
};

export default CTA;
