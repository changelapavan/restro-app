import React from "react";
import Navbar from "./componets/Navbar";
import HeroSection from "./componets/HeroSection";
import About from "./componets/About";
import Stats from "./componets/Stats";
import Dish from "./componets/Dish";
import Features from "./componets/Features";
import BookingSteps from "./componets/BookingSteps";
import Timing from "./componets/Timing";
import Testimonial from "./componets/Testimonial";
import FAQS from "./componets/FAQS";
import CTA from "./componets/CTA";
import Footer from "./componets/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <section id="about">
        <About />
      </section>

      <Stats />

      <section id="dishes">
        <Dish />
      </section>
      <Features />
      <BookingSteps />
      <section id="timing">
        <Timing />
      </section>
      <Testimonial />
      <section id="faq">
        <FAQS />
      </section>
      <CTA />
      <Footer />
    </>
  );
};

export default App;
