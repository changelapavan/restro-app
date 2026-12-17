import React from "react";
import { dishes } from "../assets/data";
import { div } from "motion/react-client";
import Animated from "./Animated";

const Dish = () => {
  return (
    <div>
    <Animated>
      <div className="text-center">
        <p className="text-orange-500 uppercase font-bold">
          Chef's Signature Selection
        </p>
        <h2 className="font-urbanist text-4xl">
          Discover our signature dishes
        </h2>
      </div>
    </Animated>

      <div className="grid grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto my-15">
        {dishes.map((dish) => {
          return (
            <Animated y={80} delay={dish.id * 0.1}>
            <div key={dish.id} className=" text-center p-4">
              <img
                src={dish.img}
                alt="dish"
                className="w-30 h-30 mx-auto transform transition-transform duration-700 hover:rotate-360"
              />
              <p className="my-3">{dish.title}</p>
              <p>{dish.price}</p>
            </div>
            </Animated>
          );
        })}
      </div>
    </div>
  );
};

export default Dish;
