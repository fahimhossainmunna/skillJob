import React from "react";
import { ArrowUp, ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "../common/Image";
import jobb from "/src/assets/jobb.jpg";
import Container from "../common/Container";

const HowDoes = () => {
  const stats = [
    { label: "Available Jobs", color: "bg-blue-500", percent: 75 },
    { label: "Match rate", color: "bg-yellow-400", percent: 93 },
    { label: "Success apply", color: "bg-red-500", percent: 98 },
  ];

  const steps = [
    {
      title: "Get Matched with the Right Jobs",
      desc: "Our AI connects you with job opportunities that match your skills.",
    },
    {
      title: "Explore Verified Listings",
      desc: "Explore verified job postings from trusted employers.",
    },
    {
      title: "Access Career Resources",
      desc: "Prepare for success with interview tips and resume tools.",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        {/* ✅ দুই পাশ পাশাপাশি (responsive) */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-16">
          
          {/* ✅ Left Card */}
          <div className="rounded-2xl shadow-md border border-gray-100 p-6 sm:p-8 w-full lg:w-[624px] flex flex-col justify-between bg-white">
            
            {/* Image */}
            <div className="w-full h-[260px] sm:h-[320px] md:h-[400px] lg:h-[480px] rounded-2xl overflow-hidden mb-6">
              <Image
                imgSrc={jobb}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Progress Bars */}
            <div className="space-y-4">
              {stats.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm sm:text-base font-medium text-gray-700 mb-1">
                    <span>{item.label}</span>
                    <span>{item.percent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`${item.color} h-2.5 rounded-full`}
                      style={{ width: `${item.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ Right Content */}
          <div className="w-full lg:w-[624px]">
            <h2 className="text-3xl sm:text-4xl font-semibold mb-8 sm:mb-10 leading-snug text-center lg:text-left">
              How Does You Work <br className="hidden sm:block" /> To Find Job?
            </h2>

            <div className="space-y-5 sm:space-y-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="p-4 sm:p-5 rounded-2xl border border-gray-200 hover:shadow-md transition-all flex items-start justify-between"
                >
                  <div className="pr-4">
                    <h4 className="text-base sm:text-lg font-semibold mb-1">{step.title}</h4>
                    <p className="text-gray-500 text-sm sm:text-[15px] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="text-[#8A38EE] border border-[#8A38EE]/30 rounded-full p-2 hover:bg-[#8A38EE] hover:text-white transition-all">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              ))}
            </div>

            {/* Up Down Buttons */}
            <div className="flex gap-3 mt-8 justify-center lg:justify-start">
              <div className="p-3 rounded-full border border-[#8A38EE]/30 text-[#8A38EE] hover:bg-[#8A38EE] hover:text-white transition-all">
                <ArrowUp size={20} />
              </div>
              <div className="p-3 rounded-full border border-[#8A38EE]/30 text-[#8A38EE] hover:bg-[#8A38EE] hover:text-white transition-all">
                <ArrowDown size={20} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HowDoes;
