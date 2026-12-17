import React from "react";
import { quickLinks, sitemapLinks, socialLinks } from "../assets/data";
import { Mail, Phone } from "lucide-react";
import Animated from "./Animated";
import logo from "../assets/logo.svg";


const Footer = () => {
  return (
    <div className="flex flex-col md:flex-row p-4 justify-center gap-10 text-zinc-600 mt-20">

      <Animated delay={0.2}>
        <div>
          <img src={logo} alt="logo" />
          <p className="my-3">
            Serving freshly prepared dishes with authentic <br /> flavors,
            premium ingredients and exceptional <br /> hospitality every day.
          </p>
          <div className="flex gap-2">
            {socialLinks.map((link) => {
              return (
                <>
                  <a
                    href={link.href}
                    className="w-7 h-7 border border-slate-300 rounded-2xl flex  justify-center items-center"
                  >
                    {link.icon}
                  </a>
                </>
              );
            })}
          </div>
        </div>
      </Animated>

      <Animated delay={0.2}>
        <div className="flex gap-3 gap-x-25  lg:gap-x-35 md:mx-20 lg:mx-25">
          <div>
            <p className="font-semibold w-20">Quick Links</p>
            {quickLinks.map((link) => {
              return (
                <div className="gap-3 my-2" key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col">
            <h2 className="font-semibold"> Get in Touch </h2>
            <div className="flex gap-2 my-2">
              <Mail className="w-5 h-5" />
              <h2>hello@example.com</h2>
            </div>

            <div className="flex gap-2">
              <Phone className="w-5 h-5" />
              <h2>90909 09090</h2>
            </div>
          </div>
        </div>
      </Animated>

      <Animated delay={0.2}>
        <div>
          <h2 className="font-semibold">Site Map</h2>
          {sitemapLinks.map((link) => {
            return (
              <div className="my-2" key={link.name}>
                <a href={link.href}>{link.name}</a>
              </div>
            );
          })}
        </div>
      </Animated>
    </div>
  );
};

export default Footer;
