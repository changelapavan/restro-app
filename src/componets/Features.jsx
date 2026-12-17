import React from "react";
import { featuresData } from "../assets/data";
import { div } from "motion/react-client";
import Animated from "./Animated";
import { ChefHat, Leaf, Heart } from "lucide-react";
import chef from "../assets/chef.png";


const iconMap = { ChefHat, Leaf, Heart };

const Features = () => {
  return (
    <div>
      <div className="text-center">
        <Animated delay={0.2}>
          <p className="text-orange-500 uppercase font-bold my-3">
            What Sets Us Apart
          </p>
        </Animated>
        <Animated delay={0.2}>
          <h2 className="text-4xl font-urbanist">
            Crafting memorable <br />
            dining experiences
          </h2>
        </Animated>
      </div>

      <div className="flex flex-col md:flex-row md:gap-5 lg:gap-40 md:p-4 my-15 justify-center mx-auto gap-20">
        <div className="flex flex-col p-3 translate-x-0 max-w-100">
          {featuresData.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <Animated key={feature.id} y={150} delay={feature.id * 0.5}>
                <div className="flex flex-col">
                  <div className="flex gap-x-3  my-5">
                    <div className="text-orange-500 p-2">
                        <Icon />
                    </div>
                    <div>
                      <div className="font-urbanist text-2xl">
                        {feature.title}
                      </div>
                      <div className="my-3">{feature.description}</div>
                    </div>
                  </div>
                </div>
              </Animated>
            );
          })}
        </div>
        <Animated x={50} y={0}>
          <div>
            <img
              src={chef}
              alt="chef"
              className="h-90 w-90 md:h-100 md:w-100 rounded-2xl mx-auto"
            />
          </div>
        </Animated>
      </div>
    </div>
  );
};

export default Features;
