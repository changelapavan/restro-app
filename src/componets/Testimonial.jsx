import React from "react";
import Animated from "./Animated";
import { Star } from "lucide-react";
import { testimonials } from "../assets/data";
const Testimonial = () => {
  return (
    <div className="p-2 lg:px-32">
    <Animated delay={0.2}>
      <div className="text-center">
        <p className="text-orange-500">LOVED BY FOOD LOVERS</p>
        <h2 className="text-4xl font-urbanist">What Our Guests Say</h2>
      </div>
    </Animated>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mx-auto my-10">
        {testimonials.map((testimonial, index) => {
          return (
            <>
            <Animated delay={0.15 * index}>
              <div className="items-center hover:bg-slate-50/50 my-2 mx-1 p-3 rounded-2xl border border-slate-200 font-urbanist" key={index}>
                {/* <Animated> */}
                  <div className="flex justify-start items-center my-4">
                    {[...Array(testimonial.rating)].map((i) => (
                      <Star
                        key={i}
                        className="text-orange-500 fill-orange-500"
                      />
                    ))}
                  </div>
                {/* </Animated> */}

                <p className="my-4">{`"${testimonial.review}"`}</p>
                {/* <Animated delay={0.2 * index}> */}
                  <div className="flex flex-row justify-start items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      key={testimonial.name}
                      alt="guest"
                      className="w-10 h-10 rounded-3xl"
                    ></img>
                    <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p>{testimonial.location}</p>
                    </div>
                  </div>
                {/* </Animated> */}
              </div>
            </Animated>

            </>
          );
        })}
      </div>
    </div>
  );
};

export default Testimonial;
