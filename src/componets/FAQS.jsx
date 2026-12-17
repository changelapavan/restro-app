import React, { useState } from "react";
import { faqs } from "../assets/data";
import Animated from "./Animated";

const FAQS = () => {
  const [index, setIndex] = useState(null);
  function handleClick(id) {
    console.log("sjkdhhj");
    setIndex(index === id ? null : id);
  }
  return (
    <div>
      <div className="text-center">
        <Animated delay={0.2}>
          <p className="text-orange-500">FAQS</p>
        </Animated>
        <Animated delay={0.2}>
          <h2 className="font-urbanist uppercase text-lg font-bold">
            Frequently Asked Questions
          </h2>
        </Animated>
      </div>

      <div className="my-10">
        {faqs.map((faq, i) => {
          return (
            <>
              <Animated y={150} delay={i * 0.15}>
                <div
                  className="flex justify-between items-start border border-slate-200 hover:bg-slate-50/50 p-3 w-[95%] sm:p-4 md:p-5 max-w-200 mx-auto my-3 cursor-pointer rounded-xl"
                  onClick={() => handleClick(faq.id)}
                >
                  <div className="">
                    <p
                      key={faq.id}
                      className="text-sm sm:text-base md:text-lg font-medium"
                    >
                      {faq.question}
                      {index === faq.id ? (
                        <p className="text-xs sm:text-sm md:text-base text-slate-600">
                          {faq.answer}
                        </p>
                      ) : (
                        ""
                      )}
                    </p>
                  </div>
                  <p className="bg-black/5 w-7 h-7 p-2 rounded-full text-lg flex justify-center items-center">
                    {index === faq.id ? "-" : "+"}{" "}
                  </p>
                </div>
              </Animated>
            </>
          );
        })}
      </div>
    </div>
  );
};

export default FAQS;
