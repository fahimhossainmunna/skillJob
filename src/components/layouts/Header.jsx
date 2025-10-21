import React from "react";
import { motion } from "framer-motion";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Image from "../common/Image";
import logo from "/src/assets/logoTitle.png";
import groupOne from "/src/assets/GroupOne.png";
import play from "/src/assets/play.png";
import person from "/src/assets/skilss.jpg";
import victor from "/src/assets/Vector.png";
import callrobo from "/src/assets/FeatureCard.png";
import iconOne from "/src/assets/iconpic.jpg";
import icontwo from "/src/assets/iconTwo.jpg";
import iconthree from "/src/assets/iconthree.jpg";
import iconfour from "/src/assets/iconfour.jpg";
import rightIcon from "/src/assets/righticon.jpg";

const Header = () => {
  return (
    <>
      <div className="py-5 relative overflow-hidden">
        <Container>
          <Flex className="items-center justify-between relative z-50 flex-wrap gap-y-5">
            {/* Logo */}
            <div>
              <Image imgSrc={logo} />
            </div>

            {/* Nav Menu */}
            <ul className="hidden md:flex items-center gap-x-6 text-[16px] font-pop">
              {["Home", "Find Job", "Find Talent", "Blog", "Contact"].map(
                (item, i) => (
                  <li
                    key={i}
                    className="relative group cursor-pointer text-[#5F5270] font-medium transition-all duration-300"
                  >
                    {item}
                    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gradient-to-r from-[#8A38EE] to-[#a873ff] transition-all duration-300 group-hover:w-full"></span>
                  </li>
                )
              )}
            </ul>

            {/* Buttons */}
            <div className="text-[16px] font-pop flex items-center gap-x-4 z-50">
              

              <button className="relative group overflow-hidden px-[25px] py-[10px] rounded-full font-semibold text-white bg-gradient-to-r from-[#8A38EE] to-[#a873ff] shadow-md hover:shadow-[0_0_25px_rgba(138,56,238,0.6)] transition-all duration-500">
                <span className="absolute inset-0 bg-gradient-to-r from-[#a873ff] to-[#8A38EE] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10">Join Now</span>
              </button>
              <button className="relative group overflow-hidden px-[25px] py-[10px] rounded-full font-semibold text-white bg-gradient-to-r from-[#8A38EE] to-[#a873ff] shadow-md hover:shadow-[0_0_25px_rgba(138,56,238,0.6)] transition-all duration-500">
                <span className="absolute inset-0 bg-gradient-to-r from-[#a873ff] to-[#8A38EE] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10">Hire Now</span>
              </button>
            </div>
          </Flex>
        </Container>

        {/* Purple Grid Background */}
        <div className="absolute top-2 right-5 z-10">
          <Image imgSrc={groupOne} className="w-[550px] h-[740px]" />
        </div>

        <Container>
          <Flex className="items-center justify-between flex-wrap gap-y-10">
            {/* Left Content */}
            <motion.div
              className="relative z-50"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="flex items-center gap-x-5 mt-[80px]">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                >
                  <Image imgSrc={play} />
                </motion.div>
                <h3 className="text-[16px] text-[#212121] font-pop">
                  Inclusive workplaces for all.
                </h3>
              </div>

              {/* Job Finder Title with animation */}
              <motion.h2
                className="text-[64px] md:text-[48px] sm:text-[36px] w-[676px] max-w-full leading-[120%] pt-[40px] text-[#212121] font-mont font-semibold"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8A38EE] to-[#a873ff]">
                  Job Finder
                </span>{" "}
                with Diversity Focus.
              </motion.h2>

              <motion.p
                className="text-[20px] text-[#5F5270] font-pop w-[450px] max-w-full pt-[30px]"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                Find jobs at companies focused on diversity and inclusion that
                match your values.
              </motion.p>

              {/* Premium Search Box */}
             <motion.div
  className="max-w-[700px] mt-[80px]"
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 0.9 }}
>
  <div className="flex items-center bg-white shadow-lg hover:shadow-[0_0_30px_rgba(138,56,238,0.2)] rounded-full w-[520px] max-w-full px-3 py-3 border border-[#eee] transition-all duration-500">
    <button className="bg-gradient-to-r from-[#8A38EE] to-[#a873ff] text-white text-[16px] font-pop px-5 py-2 rounded-full shadow-sm hover:shadow-[0_0_20px_rgba(138,56,238,0.3)] transition-all duration-300">
      Find Your Job
    </button>
    <input
      type="text"
      placeholder="ex. graphic designer   |"
      className="flex-1 border-none outline-none px-3 text-[#5F5270] font-pop bg-transparent"
    />
    <select className="text-[#8A38EE] font-pop outline-none bg-transparent">
      <option>Country</option>
      <option>Bangladesh</option>
      <option>USA</option>
      <option>Canada</option>
    </select>
  </div>
</motion.div>

            </motion.div>

            {/* Right Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <Image
                imgSrc={person}
                className="w-[553px] h-[681px] relative z-56 rounded-2xl"
              />
              <div className="absolute top-2 -left-30 z-75">
                <Image imgSrc={victor} className={"w-[305px] h-[672px]"} />
              </div>
              <div className="absolute bottom-42 -left-7 z-76">
                <Image imgSrc={callrobo} />
              </div>
              <div className="absolute z-65 top-40 left-10">
                <motion.div
                  className="p-[20px] bg-[#ffffff] w-[148px] rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(138,56,238,0.3)]"
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-center text-[16px] text-[#5F5270] font-medium font-pop w-[108px] leading-[120%]">
                    <span className="text-[#8A38EE]">Free</span> Create Resume{" "}
                  </h3>
                  <div className="text-center mt-3">
                    <button className="py-[3px] px-[12px] bg-gradient-to-r from-[#8A38EE] to-[#a873ff] rounded-3xl text-white text-[16px] font-semibold font-pop">
                      Create
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </Flex>
        </Container>

        {/* Stats Section */}
        <Container>
          <Flex className="flex-wrap gap-y-10 justify-between mt-[100px]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-3"
            >
              <p className="text-[#8A38EE] font-medium font-pop text-[20px]">
                &gt;100k+{" "}
                <span className="text-[#212121]"> People Join</span>
              </p>
              <div className="flex items-center relative my-[10px]">
                <Image
                  imgSrc={iconOne}
                  className={"w-[63px] h-[63px] rounded-full border-4 border-white"}
                />
                <Image
                  imgSrc={icontwo}
                  className={
                    "w-[63px] h-[63px] rounded-full border-4 border-white  absolute left-10"
                  }
                />
                <Image
                  imgSrc={iconthree}
                  className={
                    "w-[63px] h-[63px] rounded-full border-4 border-white  absolute left-20"
                  }
                />
                <Image
                  imgSrc={iconfour}
                  className={
                    "w-[63px] h-[63px] rounded-full border-4 border-white absolute left-30"
                  }
                />
              </div>
              <div className="flex items-center gap-x-5">
                <h3 className="text-[24px] text-[#212121] font-medium font-pop">
                  5.0
                </h3>
                <div className="flex text-yellow-400 text-3xl ml-2">
                  ★★★★★
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-x-10"
            >
              <div className="bg-[#F5F5F5] p-[30px] rounded-2xl shadow hover:shadow-[0_0_20px_rgba(138,56,238,0.2)] transition-all duration-500">
                <h3 className="text-[40px] text-[#212121] font-medium font-pop">
                  86<span className="text-[#8A38EE]">M+</span>
                </h3>
                <h3 className="text-[16px] text-[#5F5270] font-pop">
                  Available Jobs
                </h3>
              </div>

              <div className="">
                <h3 className="text-[20px] text-[#212121] font-medium font-pop w-[198px]">
                  Where Inclusivity Meets Opportunity.
                </h3>
                <h3 className="border-b border-b-[#8A38EE] text-[16px] text-[#8A38EE] font-medium font-pop">
                  &gt;Browse your expertise
                </h3>
              </div>

              <Image
                imgSrc={rightIcon}
                className={"w-[192px] h-[144px] rounded-2xl shadow-md"}
              />
            </motion.div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
