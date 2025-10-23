import React from "react";
import Container from "../common/Container";
import Image from "../common/Image";
import imgiconn from "/src/assets/lesenericoo.png";
import imgiconni from "/src/assets/lesenerico.png";
import lesener from "/src/assets/Imagelisener.png";
import Flex from "../common/Flex";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const Testimonial = () => {
  return (
    <div className="py-[100px] bg-white">
      <Container>
        <Flex className="flex-col lg:flex-row items-center justify-between gap-10">
          {/* ---------- Left Side ---------- */}
          <div className="lg:w-[35%] text-center lg:text-left">
            <h3 className="text-[18px] md:text-[20px] text-[#8A38EE] font-semibold font-pop mb-3">
              Testimonial
            </h3>

            <h2 className="text-[48px] md:text-[48px] text-[#212121] font-mont font-medium w-[303px] leading-tight mb-10 mt-10">
              Listen To What They Say.
            </h2>

            {/* Arrow buttons + profile images */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {/* Left Arrow */}
              <button className="w-[45px] h-[45px] flex items-center justify-center rounded-full border border-[#D6D6D6] text-[#212121] hover:bg-[#212121] hover:text-white transition">
                <ChevronLeft size={20} />
              </button>

              {/* Right Arrow */}
              <button className="w-[45px] h-[45px] flex items-center justify-center rounded-full border border-[#D6D6D6] text-[#212121] hover:bg-[#212121] hover:text-white transition">
                <ChevronRight size={20} />
              </button>

              {/* Profile images */}
              <div className="flex gap-4">
                <div className="w-[88px] h-[88px] rounded-[16px] overflow-hidden cursor-pointer transition-all duration-300">
                  <Image
                    imgSrc={imgiconn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[88px] h-[88px] rounded-[16px] overflow-hidden cursor-pointer transition-all duration-300">
                  <Image
                    imgSrc={imgiconni}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Right Side ---------- */}
          <div className="lg:w-[65%] bg-[#F9F9FB] rounded-[24px] flex flex-col md:flex-row items-center justify-between shadow-sm">
            {/* Left image */}
            <div className="w-full md:w-[40%]">
              <Image
                imgSrc={lesener}
                className="w-full h-full object-cover rounded-l-[24px] md:rounded-[24px_0_0_24px]"
              />
            </div>

            {/* Right text */}
            <div className="w-full md:w-[60%] px-6 md:px-10 py-6 relative">
              <Quote className="text-[#E5E5E7] w-16 h-16 absolute -top-14 right-4" />
              <p className="text-[#555] text-[20px] md:text-[20px] leading-relaxed mb-6">
                I wanted to switch from retail to tech but didn’t know where to
                start. The career resources and AI-driven job matching helped me
                land a junior developer role that fits my goals perfectly.
              </p>

              <h4 className="text-[#212121] font-semibold text-[18px]">
                James R
              </h4>
              <p className="text-[#777] text-[15px]">
                Junior Software Developer
              </p>
            </div>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Testimonial;
