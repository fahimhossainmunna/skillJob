import React from "react";
import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import Container from "../common/Container";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Opportunity = () => {
  const jobs = [
    {
      title: "Data Scientist",
      location: "Jakarta, Indonesia",
      type: ["Full Time", "Onsite", "2–4 Years"],
      time: "2 days ago",
      applicants: "45 Applicants",
      company: "Picave",
      salary: "$2.3K–$5K/m",
    },
    {
      title: "Cybersecurity",
      location: "Surabaya, Indonesia",
      type: ["Full Time", "WFH", "3–4 Years"],
      time: "3 days ago",
      applicants: "145 Applicants",
      company: "Devkala",
      salary: "$2.3K–$5K/m",
    },
    {
      title: "AI Consultant",
      location: "Jakarta, Indonesia",
      type: ["Full Time", "Onsite", "2–4 Years"],
      time: "4 days ago",
      applicants: "245 Applicants",
      company: "Alsix",
      salary: "$3.5K–$8K/m",
    },
    {
      title: "Full Stack Developer",
      location: "Jakarta, Indonesia",
      type: ["Full Time", "Onsite", "2–4 Years"],
      time: "5 days ago",
      applicants: "63 Applicants",
      company: "Devxy.co",
      salary: "$3.9K–$8K/m",
    },
    {
      title: "Cloud Engineer",
      location: "Jakarta, Indonesia",
      type: ["Full Time", "Hybrid", "2–4 Years"],
      time: "6 days ago",
      applicants: "296 Applicants",
      company: "Coudo",
      salary: "$2.6K–$5.2K/m",
    },
    {
      title: "Machine Learning",
      location: "Jakarta, Indonesia",
      type: ["Full Time", "Onsite", "2–4 Years"],
      time: "7 days ago",
      applicants: "521 Applicants",
      company: "Mech.io",
      salary: "$3.4K–$9.2K/m",
    },
  ];

  return (
    <section className="py-[60px] md:py-[80px] bg-white overflow-x-hidden">
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold font-pop leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8A38EE] to-[#B683F5]">
              Latest
            </span>{" "}
            Job Opportunity
          </h2>

          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {[
              "IT & Technology",
              "Marketing",
              "Finance",
              "Healthcare",
              "Education",
              "Creative & Media",
              "Retail",
              "Human Resources",
            ].map((cat, i) => (
              <button
                key={i}
                className="px-5 sm:px-6 py-2 rounded-full font-medium text-[14px] sm:text-[15px] bg-[#f5f5f5] text-[#212121] hover:text-white transition-all duration-500 hover:bg-gradient-to-r hover:from-[#8A38EE] hover:to-[#B683F5]"
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Job Cards with staggered animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group relative rounded-3xl p-6 transition-all duration-500 border border-[#C5A7F8]/40 bg-white hover:bg-gradient-to-r hover:from-[#8A38EE] hover:to-[#B683F5] shadow-sm hover:shadow-lg"
            >
              {/* Bookmark */}
              <Bookmark className="absolute top-6 right-6 w-5 h-5 text-[#F6A623] transition-all duration-500 group-hover:text-white" />

              <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#212121] group-hover:text-white transition-all duration-500">
                {job.title}
              </h3>

              <p className="text-[#5F5270] group-hover:text-gray-200 mt-1 transition-all duration-500 text-[15px]">
                {job.location}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {job.type.map((tag, index) => (
                  <span
                    key={index}
                    className="text-[13px] px-3 py-1 rounded-full border border-[#C5A7F8]/50 text-gray-600 group-hover:border-white/60 group-hover:text-white/90 transition-all duration-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6 text-[14px] text-gray-500 group-hover:text-gray-200 transition-all duration-500">
                <p>
                  {job.time} • {job.applicants}
                </p>
              </div>

              {/* Salary + Apply button */}
              <div className="flex items-baseline justify-between mt-6">
                <button
                  className="px-6 py-2 h-[44px] rounded-full font-medium text-[15px] bg-gradient-to-r from-[#8A38EE] to-[#B683F5] text-white transition-all duration-500 
                  group-hover:bg-white group-hover:text-[#8A38EE] group-hover:shadow-lg"
                >
                  Apply Now
                </button>

                <span className="font-semibold text-[#8A38EE] group-hover:text-white transition-all duration-500 leading-[44px] text-[15px] sm:text-[16px]">
                  {job.salary}
                </span>
              </div>

              <div className="flex items-center mt-6">
                <div className="w-[40px] h-[40px] rounded-full bg-gray-300 shrink-0"></div>
                <div className="ml-3">
                  <p className="font-medium text-[#212121] group-hover:text-white transition-all duration-500">
                    {job.company}
                  </p>
                  <p className="text-[13px] text-gray-500 group-hover:text-gray-200 transition-all duration-500">
                    👥 2.360–5.468
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* See More Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mt-12"
        >
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#8A38EE] to-[#B683F5] text-white font-medium text-[16px] shadow-[0_0_15px_rgba(138,56,238,0.5)] hover:shadow-[0_0_25px_rgba(138,56,238,0.8)] transition-all duration-500">
            See More Jobs ↓
          </button>
        </motion.div>
      </Container>
    </section>
  );
};

export default Opportunity;
