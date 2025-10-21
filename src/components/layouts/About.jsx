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
    <div className="py-[120px]">
      <Container>
        {/* ✅ main flex with nice center alignment */}
        <Flex className="flex flex-col lg:flex-row justify-center items-center gap-20">
          {/* ---------- LEFT SECTION ---------- */}
          <div className="flex flex-col items-start text-left">
            <h3 className="text-[20px] text-[#8A38EE] font-semibold font-pop">
              About us
            </h3>
            <h2 className="text-[36px] md:text-[48px] text-[#212121] font-medium font-mont leading-[120%] max-w-[616px]">
              Inclusive Opportunities, Tailored for You.
            </h2>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-[50px]">
              {[
                { num: "86M+", text: "Available Jobs" },
                { num: "546+", text: "Free Course" },
                { num: "5.7M+", text: "Alumni Has Worked" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#F5F5F5] p-[30px] rounded-2xl shadow w-[180px] sm:w-[192px] flex flex-col items-center justify-center text-center hover:shadow-[0_0_20px_rgba(138,56,238,0.2)] transition-all duration-500"
                >
                  <h3 className="text-[36px] md:text-[40px] text-[#212121] font-medium font-pop">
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
                  <p className="text-[16px] text-[#5F5270] font-pop">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ---------- RIGHT SECTION ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-[520px] text-left lg:ml-[120px]"
          >
            <h3 className="text-[22px] text-[#212121] font-semibold font-pop mt-2">
              Jobs That Embrace Your Uniqueness.
            </h3>
            <p className="text-[18px] text-[#5F5270] max-w-[430px] font-pop mt-[20px]">
              Empowering individuals to find workplaces that value diversity and
              uniqueness.
            </p>

            <div className="mt-[80px]">
              <p className="text-[#8A38EE] font-medium font-pop text-[20px] mb-[25px]">
                &gt;100k+ <span className="text-[#212121]">People Join</span>
              </p>

              {/* Avatars + Button */}
              <div className="flex items-center gap-6">
                {/* Avatars */}
                <div className="flex items-center">
                  {[iconOne, iconTwo, iconThree, iconFour].map((icon, i) => (
                    <Image
                      key={i}
                      imgSrc={icon}
                      className={`w-[55px] h-[55px] rounded-full border-4 border-white ${
                        i !== 0 ? "-ml-4" : ""
                      }`}
                    />
                  ))}
                </div>

                {/* Button */}
                <button className="group flex items-center ml-30 gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8A38EE] to-[#a873ff] text-white font-medium font-pop text-[16px] shadow-[0_0_12px_rgba(138,56,238,0.4)] hover:bg-white hover:text-[#8A38EE] hover:shadow-[0_0_25px_rgba(138,56,238,0.7)] transition-all duration-500 border border-transparent hover:border-[#8A38EE]">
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
