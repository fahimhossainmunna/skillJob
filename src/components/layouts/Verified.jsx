import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import { Search } from "lucide-react";
import Image from "../common/Image";
import jobverify from "/src/assets/verifyed.jpg";

import iconOne from "/src/assets/iconpic.jpg";
import iconTwo from "/src/assets/iconTwo.jpg";
import iconThree from "/src/assets/iconthree.jpg";
import iconFour from "/src/assets/iconfour.jpg";

const Verified = () => {
  return (
    <div className="py-[80px] bg-[#F5F5F5]">
      <Container>
        <Flex className="flex-col lg:flex-row items-center justify-between gap-10">
          {/* ---------- Left Text Section ---------- */}
          <div className="lg:w-[40%] text-center lg:text-left">
            <h3 className="text-[18px] md:text-[20px] text-[#8A38EE] font-semibold font-pop mb-2">
              Looking for a job?
            </h3>

            <h2 className="text-[36px] md:text-[48px] text-[#212121] w-[380px] font-mont font-semibold leading-tight mb-10">
              Browse Verified Job Listings Now!
            </h2>

            <button className="group flex items-center justify-center lg:justify-start gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8A38EE] to-[#a873ff] text-white font-medium font-pop text-[15px] shadow-[0_0_15px_rgba(138,56,238,0.3)] hover:shadow-[0_0_25px_rgba(138,56,238,0.6)] transition-all duration-500">
              Find Your Job
              <Search className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* ---------- Right Image & Stats Section ---------- */}
          <div className="lg:w-[60%]">
            {/* Main Image */}
            <div className="relative mb-8">
              <Image
                imgSrc={jobverify}
                className="w-full h-auto rounded-[20px] object-cover"
              />
            </div>

            {/* Stats Section */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
              {/* Left side: text above icons */}
              <div className="flex flex-col items-center md:items-start gap-3">
                <p className="text-[#8A38EE] font-medium font-pop text-[20px] text-center md:text-left">
                  &gt;100k+{" "}
                  <span className="text-[#212121] font-medium">People Join</span>
                </p>

                {/* Overlapping user icons */}
                <div className="flex items-center">
                  {[iconOne, iconTwo, iconThree, iconFour].map((icon, i) => (
                    <Image
                      key={i}
                      imgSrc={icon}
                      className={`w-[79px] h-[79px] rounded-full border-4 border-white ${
                        i !== 0 ? "-ml-3" : ""
                      } shadow-sm object-cover`}
                    />
                  ))}
                </div>
              </div>

              {/* Right side stats */}
              <div className="flex items-center justify-center md:justify-end gap-10">
                <div className="text-center">
                  <h3 className="text-[40px] font-medium font-pop text-[#8A38EE]"><span className="text-[#212121]">86</span>M+</h3>
                  <p className="text-[#555] text-[14px] font-pop">
                    Available Jobs
                  </p>
                </div>

                <div className="text-center">
                  <h3 className="text-[40px] font-medium font-pop text-[#8A38EE]"><span className="text-[#212121]">5,7</span>M+</h3>
                  <p className="text-[#555] text-[14px] font-pop">
                    Alumni Has Worked
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Verified;
