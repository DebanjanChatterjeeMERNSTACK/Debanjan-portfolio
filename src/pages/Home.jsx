import React from "react";
import hero from "../assets/hero.jpg";
import image from "../assets/profile.png";
import aboutimage from "../assets/about.jpg";
import { LuFacebook } from "react-icons/lu";
import { SiIndeed } from "react-icons/si";
import { FiLinkedin } from "react-icons/fi";
import { TbExternalLink } from "react-icons/tb";

const Home = () => {
  return (
    <>
      <div className=" w-full ">
        <img src={hero} className="w-full h-48 md:h-60 object-cover" />

        <div className="relative z-10  lg:max-w-7xl h-auto bg-[#1E2024] mt-[-40px] m-auto rounded-2xl p-4 shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] md:p-6 ">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Image */}
            <div className="flex items-center justify-center w-full md:w-60">
              <img
                src={image}
                className="w-32 h-32 md:w-40 md:h-40 object-cover border-4 border-[#161414] rounded-xl"
              />
            </div>

            {/* Name + Social */}
            <div className=" md:border-r md:pr-6 text-center md:text-left">
              <h4 className="text-[#C4CFDE] font-bold text-2xl md:text-4xl pb-2 ">
                Debanjan Chatterjee
              </h4>

              <p className="text-[#808792] text-lg md:text-2xl font-medium">
                I am a <span className="text-[#FF014F]">MERN</span> Stack
                Developer
              </p>

              <div className="flex gap-4 justify-center md:justify-start py-4">
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#808792] bg-gradient-to-br from-[#212428] to-[#16181c] shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] cursor-pointer">
                  <FiLinkedin size={22} />
                </div>

                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#808792] bg-gradient-to-br from-[#212428] to-[#16181c] shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] cursor-pointer">
                  <SiIndeed size={22} />
                </div>

                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-sm text-[#808792] bg-gradient-to-br from-[#212428] to-[#16181c] shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] cursor-pointer">
                  <LuFacebook size={22} />
                </div>
               
              </div>
               <button class="bg-gradient-to-br from-[#212428] to-[#16181c] shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] text-[#FF014F] font-medium py-2 px-4 rounded tracking-[.05em] cursor-pointer">
                  DOWNLOAD MY CV
                </button>
            </div>

            {/* Contact Info */}
            <div className="text-center md:text-left ">
              <p className="text-[#808792] text-sm">EMAIL</p>
              <p className="text-[#b6bcc4] pb-3 break-all">
                debanjanthechatterjee@gmail.com
              </p>

              <p className="text-[#808792] text-sm">PHONE NUMBER</p>
              <p className="text-[#b6bcc4] pb-3">+91 6291133845</p>

              <p className="text-[#808792] text-sm">LOCATION</p>
              <p className="text-[#b6bcc4]">
                Malancha, Takiroad, Barasat, Kolkata-700125
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:max-w-7xl bg-[#1E2024] m-auto mt-4 rounded-2xl shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-xl flex items-center justify-center">
            <img
              src={aboutimage}
              className="h-64 sm:h-80 lg:h-[500px] rounded-2xl  border-2 border-[#000000]"
            />
          </div>
          <div className="text-center lg:text-left">
            <p className="text-[#FF014F] font-medium tracking-[.20em] py-4">
              VISIT MY PORTFOLIO & HIRE ME
            </p>
            <p className="text-[#C4CFDE] font-bold text-4xl  pb-4">About Me</p>
            <p className="text-[#808792] font-medium tracking-[.05em] w-full lg:w-xl pb-6">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum in
              eos saepe ipsa cupiditate accusantium voluptatibus quidem nam,
              reprehenderit, et necessitatibus adipisci.Lorem ipsum dolor sit
              amet, consectetur adipisicing elit. Eum in eos saepe ipsa
              cupiditate accusantium voluptatibus quidem nam, reprehenderit, et
              necessitatibus adipisci. Lorem ipsum dolor sit amet, consectetur
              adipisicing elit. Eum in eos saepe ipsa cupiditate accusantium
              voluptatibus quidem nam, reprehenderit, et necessitatibus
              adipisci.Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Eum in eos saepe ipsa cupiditate accusantium voluptatibus quidem
              nam, reprehenderit, et necessitatibus adipisci.
            </p>
            <button class="bg-gradient-to-br from-[#212428] to-[#16181c] shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] text-[#FF014F] font-medium py-2 px-4 rounded tracking-[.05em] cursor-pointer flex gap-1.5">
             <TbExternalLink size={22}/> VISIT MY ANOTHER ONE
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
