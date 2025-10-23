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
import iconTwo from "/src/assets/iconTwo.jpg";
import iconThree from "/src/assets/iconthree.jpg";
import iconFour from "/src/assets/iconfour.jpg";
import rightIcon from "/src/assets/righticon.jpg";

const Header = () => {
  return (
    <>
      <div className="py-3 md:py-4 relative overflow-hidden">
        {/* Navbar Section */}
        <Container>
          <Flex className="items-center justify-between relative z-50 flex-wrap gap-y-5">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Image imgSrc={logo} className="w-[150px] sm:w-[180px]" />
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
            <div className="text-[16px] font-pop flex items-center gap-x-3 z-50 flex-wrap">
              <button className="relative group overflow-hidden px-[20px] py-[8px] rounded-full font-semibold text-white bg-gradient-to-r from-[#8A38EE] to-[#a873ff] shadow-md hover:shadow-[0_0_25px_rgba(138,56,238,0.6)] transition-all duration-500">
                <span className="absolute inset-0 bg-gradient-to-r from-[#a873ff] to-[#8A38EE] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10">Join Now</span>
              </button>

              <button className="relative group overflow-hidden px-[20px] py-[8px] rounded-full font-semibold text-white bg-gradient-to-r from-[#8A38EE] to-[#a873ff] shadow-md hover:shadow-[0_0_25px_rgba(138,56,238,0.6)] transition-all duration-500">
                <span className="absolute inset-0 bg-gradient-to-r from-[#a873ff] to-[#8A38EE] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10">Hire Now</span>
              </button>
            </div>
          </Flex>
        </Container>

        {/* Purple Grid Background */}
        <div className="absolute top-2 right-0 z-10 hidden md:block">
          <Image imgSrc={groupOne} className="w-[400px] lg:w-[550px] h-auto" />
        </div>

        {/* Hero Section */}
        <Container>
          <Flex className="items-center justify-between flex-col-reverse lg:flex-row">
            {/* Left Content */}
            <motion.div
              className="relative z-50 text-center lg:text-left"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="flex items-center justify-center lg:justify-start gap-x-3 ">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "linear",
                  }}
                >
                  <Image imgSrc={play} className="w-[40px] sm:w-[50px]" />
                </motion.div>

                <h3 className="text-[16px] sm:text-[18px] text-[#212121] font-pop">
                  Inclusive workplaces for all.
                </h3>
              </div>

              {/* Job Finder Title */}
              <motion.h2
                className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[64px] leading-[120%] pt-[25px] text-[#212121] font-mont font-semibold max-w-[680px] mx-auto lg:mx-0"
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
                className="text-[16px] sm:text-[18px] text-[#5F5270] font-pop pt-[20px] max-w-[450px] mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                Find jobs at companies focused on diversity and inclusion that
                match your values.
              </motion.p>

              {/* Search Box */}
              <motion.div
                className="max-w-[550px] mt-[30px] mx-auto lg:mx-0"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
              >
                <div className="flex flex-col sm:flex-row items-center bg-white shadow-lg hover:shadow-[0_0_30px_rgba(138,56,238,0.2)] rounded-full w-full px-3 py-3 border border-[#eee] transition-all duration-500">
                  <button className="bg-gradient-to-r from-[#8A38EE] to-[#a873ff] text-white text-[16px] font-pop px-5 py-2 rounded-full mb-3 sm:mb-0 shadow-sm hover:shadow-[0_0_20px_rgba(138,56,238,0.3)] transition-all duration-300">
                    Find Your Job
                  </button>
                  <input
                    type="text"
                    placeholder="ex. graphic designer |"
                    className="flex-1 border-none outline-none px-3 text-[#5F5270] font-pop bg-transparent w-full"
                  />
                  <select className="text-[#8A38EE] font-pop outline-none bg-transparent mt-2 sm:mt-0">
                    <option>Country</option>
                    <option>Bangladesh</option>
                    <option>USA</option>
                    <option>Canada</option>
                  </select>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Image Section */}
            <motion.div
              className="relative mx-auto lg:mx-0"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <Image
                imgSrc={person}
                className="w-[300px] sm:w-[420px] lg:w-[553px] h-auto relative z-56 rounded-2xl"
              />

              <div className="absolute top-2 -left-10 md:-left-20 z-60">
                <Image
                  imgSrc={victor}
                  className="w-[200px] sm:w-[250px] md:w-[305px] h-auto"
                />
              </div>

              {/* ছোট Robot Image */}
              <div className="absolute bottom-36 -left-6 sm:bottom-46 sm:-left-5 z-70">
                <Image
                  imgSrc={callrobo}
                  className="w-[110px] sm:w-[140px] md:w-[160px] lg:w-[170px] h-auto"
                />
              </div>

              <div className="absolute z-56 top-44 left-14 sm:left-20">
                <motion.div
                  className="p-[15px] sm:p-[20px] bg-[#ffffff] w-[120px] sm:w-[148px] rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(138,56,238,0.3)]"
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-center text-[14px] sm:text-[16px] text-[#5F5270] font-medium font-pop">
                    <span className="text-[#8A38EE]">Free</span> Create Resume
                  </h3>
                  <div className="text-center mt-2">
                    <button className="py-[3px] px-[10px] sm:px-[12px] bg-gradient-to-r from-[#8A38EE] to-[#a873ff] rounded-3xl text-white text-[14px] sm:text-[16px] font-semibold font-pop">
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
          <Flex className="flex-wrap gap-y-10 justify-between mt-[60px] lg:mt-[100px]">
            {/* Left Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-3 text-center sm:text-left mx-auto sm:mx-0"
            >
              <p className="text-[#8A38EE] font-medium font-pop text-[18px] sm:text-[20px]">
                &gt;100k+
                <span className="text-[#212121]"> People Join</span>
              </p>

              {/* ✅ FIXED SECTION */}
             <div className="flex flex-wrap items-center gap-6">
                             {/* Avatars */}
                             <div className="flex items-center">
                               {[iconOne, iconTwo, iconThree, iconFour].map((icon, i) => (
                                 <Image
                                   key={i}
                                   imgSrc={icon}
                                   className={`w-[64px] h-[64px] rounded-full border-4 border-white ${
                                     i !== 0 ? "-ml-3" : ""
                                   }`}
                                 />
                               ))}
                             </div>
                             </div>


              <div className="flex justify-center sm:justify-start items-center gap-x-5">
                <h3 className="text-[22px] sm:text-[24px] text-[#212121] font-medium font-pop">
                  5.0
                </h3>
                <div className="flex text-yellow-400 text-xl sm:text-3xl ml-2">
                  ★★★★★
                </div>
              </div>
            </motion.div>

            {/* Right Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-y-8 sm:gap-x-10 mx-auto sm:mx-0"
            >
              <div className="bg-[#F5F5F5] p-[20px] sm:p-[30px] rounded-2xl shadow hover:shadow-[0_0_20px_rgba(138,56,238,0.2)] transition-all duration-500 text-center sm:text-left">
                <h3 className="text-[32px] sm:text-[40px] text-[#212121] font-medium font-pop">
                  86<span className="text-[#8A38EE]">M+</span>
                </h3>
                <h3 className="text-[16px] text-[#5F5270] font-pop">
                  Available Jobs
                </h3>
              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-[18px] sm:text-[20px] text-[#212121] font-medium font-pop w-full sm:w-[198px] mx-auto sm:mx-0">
                  Where Inclusivity Meets Opportunity.
                </h3>
                <h3 className="border-b border-b-[#8A38EE] text-[14px] sm:text-[16px] text-[#8A38EE] font-medium font-pop">
                  &gt;Browse your expertise
                </h3>
              </div>

              <Image
                imgSrc={rightIcon}
                className="w-[150px] sm:w-[192px] h-auto rounded-2xl shadow-md"
              />
            </motion.div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
