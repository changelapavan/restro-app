import React from "react";
import { statsData } from "../assets/data";
import Animated from "./Animated";

const Stats = () => {
  return (
    <Animated scale={1}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center mx-25 -translate-y-10 my-25">
        {statsData.map((stat) => {
          return (
            <div key={stat.number}>
              <h1 className="text-6xl">{stat.number}</h1>
              <h3 className="text-2xl my-3">{stat.title}</h3>
              <p className="">{stat.description}</p>
            </div>
          );
        })}
      </div>
    </Animated>
  );
};

export default Stats;
