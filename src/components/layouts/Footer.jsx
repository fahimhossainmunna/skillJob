import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import {
  Facebook,
  Instagram,
  Youtube,
  Send,
  Phone,
  Globe,
} from "lucide-react";
import { FaGoogle, FaWhatsapp, FaTelegram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#ffffff] to-[#f8f6ff] border-t border-gray-200 py-12">
      <Container>
        <Flex className="flex-wrap justify-between gap-12">
          {/* Left Section */}
          <div className="space-y-6">
            <h2 className="text-5xl font-bold">
              <span className="text-violet-600">Skill</span>
              <span className="text-gray-900">Job</span>
            </h2>

            <div>
              <h4 className="text-[26px] font-bold text-gray-700 mb-2 uppercase tracking-wide">
                Navigation
              </h4>
              <ul className="space-y-1 text-gray-600 text-[16px] font-pop">
                <li className="hover:text-violet-600 transition duration-300 cursor-pointer">
                  Home
                </li>
                <li className="hover:text-violet-600 transition duration-300 cursor-pointer">
                  About
                </li>
                <li className="hover:text-violet-600 transition duration-300 cursor-pointer">
                  Blog
                </li>
                <li className="hover:text-violet-600 transition duration-300 cursor-pointer">
                  Service
                </li>
              </ul>
            </div>
          </div>

          {/* Middle Section (Find Talent + Contact Side by Side) */}
          <div className="flex flex-col md:flex-row gap-12">
            <div>
              <h4 className="text-[26px] font-bold text-gray-700 mb-2 uppercase tracking-wide">
                Find Talent / Find Job
              </h4>
              <ul className="space-y-1 text-gray-600 text-[16px] font-pop">
                <li className="hover:text-violet-600 transition cursor-pointer">
                  Find Talent
                </li>
                <li className="hover:text-violet-600 transition cursor-pointer">
                  Find Job
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[26px] font-bold text-gray-700 mb-2 uppercase tracking-wide">
                Contact Us
              </h4>
              <ul className="text-gray-600 text-sm space-y-1">
                <li className="flex items-center gap-2 hover:text-violet-600 transition">
                  <Phone size={15} /> +1 (234) 567-890
                </li>
                <li className="flex items-center gap-2 hover:text-violet-600 transition">
                  <Phone size={15} /> +1 (234) 567-891
                </li>
                <li className="flex items-center gap-2 hover:text-violet-600 transition">
                  <Globe size={15} /> Website@yourwebsite.com
                </li>
              </ul>
            </div>
          </div>

          {/* Right Section (Follow + Chat) */}
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                Follow us
              </h4>
              <Flex className="gap-3">
                {[Facebook, FaGoogle, Instagram, Youtube].map((Icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-violet-500 text-gray-700 hover:bg-violet-600 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer"
                  >
                    <Icon size={18} />
                  </div>
                ))}
              </Flex>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                Let’s Chat
              </h4>
              <Flex className="gap-3">
                {[FaWhatsapp, Send, FaTelegram].map((Icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-violet-500 text-gray-700 hover:bg-violet-600 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer"
                  >
                    <Icon size={18} />
                  </div>
                ))}
              </Flex>
            </div>
          </div>
        </Flex>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-200 mt-10 pt-6 text-sm text-gray-500">
          <p>© 2025 SkillJob. All rights reserved.</p>
          <div className="flex gap-4 text-violet-600 font-semibold mt-2 md:mt-0">
            <span className="cursor-pointer hover:underline">En</span>
            <span className="cursor-pointer hover:underline">Es</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
