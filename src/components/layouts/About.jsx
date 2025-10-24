import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Image from "../common/Image";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

import iconOne from "/src/assets/iconpic.jpg";
import iconTwo from "/src/assets/iconTwo.jpg";
import iconThree from "/src/assets/iconthree.jpg";
import iconFour from "/src/assets/iconfour.jpg";

const About = () => {
  return (
    <div className="py-[100px] md:py-[140px] bg-white overflow-hidden">
      <Container>
        <Flex className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          {/* ---------- LEFT SECTION ---------- */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-left"
          >
            <h3 className="text-[18px] md:text-[20px] text-[#8A38EE] font-semibold font-pop mb-3">
              About us
            </h3>

            <h2 className="text-[32px] md:text-[48px] text-[#212121] font-semibold font-mont leading-[120%] max-w-[600px]">
              Inclusive Opportunities, Tailored for You.
            </h2>

            {/* Stats */}
            <div className="flex flex-wrap gap-5 mt-[50px]">
              {[
                { num: "86M+", text: "Available Jobs" },
                { num: "546+", text: "Free Course" },
                { num: "5.7M+", text: "Alumni Has Worked" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#F8F8F8] px-8 py-6 rounded-2xl w-[160px] sm:w-[180px] text-center hover:shadow-[0_0_20px_rgba(138,56,238,0.15)] transition-all duration-300"
                >
                  <h3 className="text-[32px] md:text-[40px] text-[#212121] font-semibold font-pop">
                    {item.num.includes("M") ? (
                      <>
                        {item.num.split("M")[0]}
                        <span className="text-[#8A38EE]">M+</span>
                      </>
                    ) : (
                      <>
                        {item.num.replace("+", "")}
                        <span className="text-[#8A38EE]">+</span>
                      </>
                    )}
                  </h3>
                  <p className="text-[15px] text-[#5F5270] font-pop mt-1">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ---------- RIGHT SECTION ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-[500px] text-left"
          >
            <h3 className="text-[20px] md:text-[22px] text-[#212121] font-semibold font-pop">
              Jobs That Embrace Your Uniqueness.
            </h3>
            <p className="text-[16px] md:text-[18px] text-[#5F5270] max-w-[420px] font-pop mt-[18px]">
              Empowering individuals to find workplaces that value diversity and
              uniqueness.
            </p>

            <div className="mt-[60px]">
              <p className="text-[#8A38EE] font-medium font-pop text-[18px] mb-[20px]">
                &gt;100k+{" "}
                <span className="text-[#212121] font-medium">People Join</span>
              </p>

              {/* Avatars + Button */}
              <div className="flex flex-wrap items-center gap-6">
                {/* Avatars */}
                <div className="flex items-center">
                  {[iconOne, iconTwo, iconThree, iconFour].map((icon, i) => (
                    <Image
                      key={i}
                      imgSrc={icon}
                      className={`w-[50px] h-[50px] rounded-full border-4 border-white ${
                        i !== 0 ? "-ml-3" : ""
                      } shadow-sm`}
                    />
                  ))}
                </div>

                {/* Button */}
                <button className="group flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8A38EE] to-[#a873ff] text-white font-medium font-pop text-[15px] shadow-[0_0_15px_rgba(138,56,238,0.3)] hover:shadow-[0_0_25px_rgba(138,56,238,0.6)] transition-all duration-500 ml-25">
                  Tracer Study
                  <Search className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>
        </Flex>
      </Container>
    </div>
  );
};

export default About;
