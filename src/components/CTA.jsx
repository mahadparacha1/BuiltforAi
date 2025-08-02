import React from "react";
import Button from "./Button";
import { f1, f2 } from "../assets";
import TryFree from "./TryFree";

const CTA = () => (
  <section className="w-full flex flex-col items-center justify-between  bg-gray-100 rounded-2xl my-[10px]">
    <div className="w-full flex flex-col md:flex-row items-center gap-10 relative" style={{paddingLeft: 0, paddingRight: 0}}>
      <div><img
        src={f2}
        alt="Robot Left"
        className="w-[500px] h-[400px] md:w-[400px]"
      />
        </div>

      <div className="flex flex-col items-center text-center max-w-[800px]">
        <h2 className="font-Manrope text-[20px] sm:text-5xl font-normal text-black leading-tight">
          Experience the Benefits <br /> of Our AI Chatbots Today!
        </h2>
        <p className="font-Manrope text-gray-500 font-light text-base sm:text-lg mt-5 mb-[15px]">
          Discover how our AI chatbots can streamline your operations, boost
          customer engagement, and drive growth for your business effortlessly.
        </p>
        <TryFree className="mt-[10px]" />
      </div>
      <div>
        {" "}
        <img
          src={f1}
          alt="Robot Right"
          className="w-[400px] h-[400px] md:w-[400px]"
        />
      </div>
    </div>
  </section>
);

export default CTA;
