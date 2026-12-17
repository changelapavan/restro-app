import React from "react";
import Animated from "./Animated";
import { img } from "motion/react-client";
import { Star } from "lucide-react";
import user1 from "/src/assets/user-1.jpeg";
import user2 from "/src/assets/user-2.jpeg";
import user3 from "/src/assets/user-3.jpeg";
import user4 from "/src/assets/user-4.jpeg";


const avatar = [user1, user2, user3, user4,]
console.log(user1)

const HeroSection = () => {
  return (

    <>
      <div className="bg-[url(assets/heroBanner.png)] w-full  min-h-screen bg-cover bg-center">

        <div className="flex flex-col translate-y-65 text-center">
            <Animated y={-20} delay={0.2} className="text-orange-500">
                <p>WHERE FLAVOUR MEET ELEGANCE</p>
            </Animated>

            <Animated>
                <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl text-black font-urbanist my-3">Crafted for unforgettable <br /> dining moments</h1>
            </Animated>

            <Animated delay={0.2}>
                <p className="text-md font-urbanist">Experince Carefully curated menus, fresh local ingredients and <br />impeccable service in a space made for every celebration.</p>
            </Animated>

            <Animated>
                    <a href="#booking-process" className="bg-orange-500 p-3 rounded-3xl text-white hover:bg-orange-600 transition duration-300 inline-block my-9">Book a table</a>
            </Animated>

            <Animated>
                <div className="flex gap-0.5 justify-center">
                    <div className="flex">{avatar.map((src, i) => (
                        <img src={src} key={i} alt="guest" className="w-9 h-9 rounded-3xl"></img>
                    ))}</div>

                    <div>
                        <div className="flex">
                                 {[...Array(5)].map((i) => (
                            <Star key={i} className="text-orange-500 fill-orange-500"/>
                        ))}
                        </div>
                       
                        
                        
                        <div>
                            <p>4.8 / 5 rating - 10,000 reviews</p>
                        </div>
                    </div>
                </div>
            </Animated>
        </div>

                

        </div>  
    </>
  );
};

export default HeroSection;
