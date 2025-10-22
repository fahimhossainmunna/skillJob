import React from "react";
import { motion } from "framer-motion";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Image from "../common/Image";
import imgOne from "/src/assets/ImageOne.png";
import imgTwo from "/src/assets/imagetwo.png";
import imgThree from "/src/assets/imagethree.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const Future = () => {
  return (
    <div className="py-[100px] overflow-hidden">
      <Container>
        {/* Title */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-[32px] sm:text-[40px] lg:text-[48px] text-[#212121] font-medium font-mont leading-[120%] max-w-[630px]">
            <span className="text-[#8A38EE]">Discover</span> Insights and Tips
            for Your Future.
          </h3>
        </motion.div>

        {/* Animated Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-[250px_1fr_1.5fr] gap-8"
        >
          {/* Left Section */}
          <motion.div variants={fadeUp} className="flex flex-col gap-6 items-center lg:items-start">
            <div className="overflow-hidden rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(138,56,238,0.3)]">
              <Image
                imgSrc={imgOne}
                className="rounded-2xl w-[190px] lg:w-full h-[345px] object-cover"
              />
            </div>

            <div className="bg-[#F5F5F5] rounded-3xl p-[24px] flex flex-col items-center shadow-sm w-[200px] lg:w-full transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(138,56,238,0.2)]">
              <h3 className="text-[36px] lg:text-[40px] text-[#212121] font-medium font-pop leading-none">
                86<span className="text-[#8A38EE]">M+</span>
              </h3>
              <p className="text-[16px] text-[#5F5270] font-pop mt-1 mb-5 text-center">
                Available Jobs
              </p>
              <div className="p-[18px] bg-white rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(138,56,238,0.3)] transition-all duration-300 hover:scale-105">
                <p className="text-center text-[16px] text-[#5F5270] font-medium font-pop leading-[120%]">
                  <span className="text-[#8A38EE]">Free</span> Create Resume
                </p>
                <div className="text-center mt-3">
                  <button className="py-[4px] px-[16px] bg-gradient-to-r from-[#8A38EE] to-[#a873ff] rounded-3xl text-white text-[16px] font-semibold font-pop hover:scale-105 transition-all duration-300">
                    Create
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Middle Section */}
          <motion.div
            variants={fadeUp}
            className="relative w-full h-[520px] sm:h-[550px] md:h-[580px] lg:h-[600px] rounded-3xl overflow-hidden group transition-all duration-700 hover:shadow-[0_0_30px_rgba(138,56,238,0.3)]"
          >
            <Image
              imgSrc={imgTwo}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8A38EE]/90 via-[#8A38EE]/30 to-transparent rounded-3xl flex flex-col justify-end p-8 transition-all duration-500 group-hover:from-[#8A38EE]/80">
              <span className="text-[14px] text-white bg-[#B683F5]/70 rounded-2xl px-3 py-[2px] w-fit mb-3">
                Tips
              </span>
              <h3 className="text-[24px] sm:text-[26px] md:text-[28px] text-white font-semibold font-pop leading-[130%] mb-2 max-w-[320px]">
                Mastering the Art of the Cover Letter
              </h3>
              <p className="text-white text-[16px] font-pop underline underline-offset-4 group-hover:translate-y-1 transition-transform duration-300">
                Learn more ↓
              </p>
            </div>
          </motion.div>

          {/* Right Section */}
          <motion.div variants={fadeUp} className="flex flex-col justify-between gap-6">
            {/* Resume Box */}
            <div className="pt-[30px] pb-[20px] px-[30px] lg:px-[35px] bg-[#F5F5F5] rounded-2xl w-full transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(138,56,238,0.2)]">
              <div className="flex justify-between items-start">
                <h3 className="text-[22px] sm:text-[24px] lg:text-[28px] text-[#212121] font-semibold font-pop leading-[120%] max-w-[385px]">
                  How to Build a Resume That Stands Out
                </h3>
                <span className="bg-[#5F5270]/20 text-[#5F5270] text-[14px] px-3 py-[3px] rounded-2xl font-medium">
                  Tips
                </span>
              </div>
              <p className="text-[16px] sm:text-[18px] text-[#5F5270] font-pop mt-10 mb-4 leading-[150%] max-w-[440px]">
                Get tips for a strong resume: design, format, and highlight key
                achievements.
              </p>
              <p className="text-[#8A38EE] text-[16px] font-semibold font-pop cursor-pointer mt-15 hover:underline transition-all duration-300">
                Learn more ↓
              </p>
            </div>

            {/* Insight Box + Image */}
            <div className="flex flex-col sm:flex-row items-stretch gap-5">
              <motion.div
                variants={fadeUp}
                className="relative bg-gradient-to-t from-[#8A38EE] to-[#B683F5] py-[40px] px-[50px] rounded-3xl flex-1 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(182,131,245,0.3)]"
              >
                <span className="absolute top-[20px] left-[25px] bg-[#B683F5] text-white text-[14px] px-3 py-[2px] rounded-2xl font-pop">
                  Insight
                </span>
                <h3 className="mt-10 text-[24px] sm:text-[26px] lg:text-[28px] text-white font-semibold font-pop leading-[130%] max-w-[270px]">
                  How to Network Like a Pro in the Digital Age
                </h3>
                <p className="text-white text-[16px] font-pop underline underline-offset-4 mt-3 hover:translate-x-1 transition-transform duration-300">
                  Learn more ↓
                </p>
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="overflow-hidden rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(138,56,238,0.3)]"
              >
                <Image
                  imgSrc={imgThree}
                  className="rounded-2xl w-full sm:w-[160px] object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
};

export default Future;
