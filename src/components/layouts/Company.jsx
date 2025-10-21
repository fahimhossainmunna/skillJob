import React from "react";
import Image from "../common/Image";
import logoOne from "/src/assets/niscala.png";
import logoTwo from "/src/assets/samtiv.png";
import logoThree from "/src/assets/iea.png";
import logoFour from "/src/assets/unica.png";
import logoFive from "/src/assets/booking.png";
import { motion } from "framer-motion";

const Company = () => {
  const logos = [logoOne, logoTwo, logoThree, logoFour, logoFive];

  return (
    <section className="py-16 sm:py-20 bg-[#fafafa] overflow-hidden">
      {/* Title */}
      <div className="flex justify-center px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#212121] font-medium leading-tight text-center max-w-[680px]">
          Trusted <span className="text-[#8A38EE] font-semibold">1000+</span> company find best jobseeker
        </h2>
      </div>

      {/* Continuous Infinite Scroll */}
      <div className="relative mt-12 sm:mt-16 overflow-hidden">
        <motion.div
          className="flex items-center gap-x-10 sm:gap-x-16 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25, // scroll speed একটু slow, smoother
            ease: "linear",
          }}
        >
          {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 opacity-80 hover:opacity-100 transition-all duration-300"
            >
              <Image
                imgSrc={logo}
                className="w-[90px] sm:w-[120px] md:w-[150px] lg:w-[180px] object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Company;
