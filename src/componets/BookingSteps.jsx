import React from "react";
import { bookingSteps } from "../assets/data";
import { Star } from "lucide-react";
import Animated from "./Animated";
import user from "../assets/user-2.jpeg";


const BookingSteps = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-x-5 lg:gap-x-20">
      <div className="max-w-100 text-center">
        <Animated delay={0.2}>
          <p className="text-orange-500 font-bold my-2">
            Table Reservation Process
          </p>
        </Animated>
        <Animated delay={0.2}>
          <h2 className="font-urbanist text-4xl md:text-5xl mb-15 w-80 mx-auto">
            Reserve your table in three simple steps
          </h2>
        </Animated>
        <Animated>
          <div className="flex justify-center">
            {[...Array(5)].map((i) => (
              <Star key={i} className="text-orange-500 fill-orange-500" />
            ))}
          </div>
        </Animated>

        <Animated delay={0.2}>
          <div className="w-80 my-5 mx-auto">
            "We had an amazing evening with delicious food, excellent service,
            and a warm atmosphere. We'll definitely visit again."
          </div>
        </Animated>

        <Animated delay={0.2}>
          <div className="flex justify-center items-center gap-3">
            <img
              src={user}
              key={"user-2"}
              alt="guest"
              className="w-10 h-10 rounded-3xl"
            ></img>
            <p>Sofia Martinez</p>
          </div>
        </Animated>
      </div>

      <div className="flex flex-col p-3 justify-center max-w-100">
        {bookingSteps.map((step) => {
          return (
            <Animated key={step.id} y={150} delay={step.id * 0.5}>
              <div className="flex flex-col">
                <div className="flex gap-x-3  my-5">
                  <div className="text-orange-500 p-2">{step.number}</div>
                  <div>
                    <div className="font-urbanist text-2xl">{step.title}</div>
                    <div className="my-3">{step.description}</div>
                  </div>
                </div>
              </div>
            </Animated>
          );
        })}
      </div>
    </div>
  );
};

export default BookingSteps;
