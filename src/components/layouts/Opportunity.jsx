import React from "react";
import { Bookmark } from "lucide-react";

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
    <div className="py-[80px] bg-white">
      <div className="max-w-[1420px] mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-semibold font-pop">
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
                className="px-6 py-2 rounded-full font-medium text-[15px] bg-[#f5f5f5] text-[#212121] hover:text-white transition-all duration-500 hover:bg-gradient-to-r hover:from-[#8A38EE] hover:to-[#B683F5]"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="group relative rounded-3xl p-6 transition-all duration-500 border border-[#C5A7F8] bg-white hover:bg-gradient-to-r hover:from-[#8A38EE] hover:to-[#B683F5]"
            >
              {/* Bookmark */}
              <Bookmark className="absolute top-6 right-6 w-5 h-5 text-[#F6A623] transition-all duration-500 group-hover:text-white" />

              <h3 className="text-[22px] font-semibold text-[#212121] group-hover:text-white transition-all duration-500">
                {job.title}
              </h3>

              <p className="text-[#5F5270] group-hover:text-gray-200 mt-1 transition-all duration-500">
                {job.location}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {job.type.map((tag, index) => (
                  <span
                    key={index}
                    className="text-[13px] px-3 py-1 rounded-full border border-[#C5A7F8] text-gray-600 group-hover:border-white/50 group-hover:text-white/90 transition-all duration-500"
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

              {/* Fixed Salary Alignment */}
              <div className="flex items-baseline justify-between mt-6">
                <button
                  className="px-6 py-2 h-[44px] rounded-full font-medium text-[15px] bg-gradient-to-r from-[#8A38EE] to-[#B683F5] text-white transition-all duration-500 
                  group-hover:bg-white group-hover:text-[#8A38EE] group-hover:shadow-lg"
                >
                  Apply Now
                </button>

                <span className="font-semibold text-[#8A38EE] group-hover:text-white transition-all duration-500 leading-[44px]">
                  {job.salary}
                </span>
              </div>

              <div className="flex items-center mt-6">
                <div className="w-[40px] h-[40px] rounded-full bg-gray-300"></div>
                <div className="ml-3">
                  <p className="font-medium text-[#212121] group-hover:text-white transition-all duration-500">
                    {job.company}
                  </p>
                  <p className="text-[13px] text-gray-500 group-hover:text-gray-200 transition-all duration-500">
                    👥 2.360–5.468
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#8A38EE] to-[#B683F5] text-white font-medium text-[16px] shadow-[0_0_15px_rgba(138,56,238,0.5)] hover:shadow-[0_0_25px_rgba(138,56,238,0.8)] transition-all duration-500">
            See More Jobs ↓
          </button>
        </div>
      </div>
    </div>
  );
};

export default Opportunity;
