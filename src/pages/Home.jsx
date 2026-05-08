import React from "react";
import hero from "../assets/hero.jpg";
import image from "../assets/profile.png";
import aboutimage from "../assets/about.jpg";
import { LuFacebook } from "react-icons/lu";
import { SiExpress, SiIndeed, SiMongodb, SiMongoose } from "react-icons/si";
import { FiLinkedin } from "react-icons/fi";
import { TbExternalLink } from "react-icons/tb";
import { IoCodeSlash, IoBookOutline } from "react-icons/io5";
import {
  FaCss3Alt,
  FaHtml5,
  FaJsSquare,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";

const Home = () => {
  return (
    <>
      <div className="w-full">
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
            <p className="text-[#808792] font-medium tracking-[.05em] w-full lg:w-xl pb-6 md:text-base">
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
              <TbExternalLink size={22} /> VISIT MY ANOTHER ONE
            </button>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <IoCodeSlash size={40} className="text-[#FF014F]" />

              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                Frontend Developer
              </p>

              <p className="text-[#808792] font-medium tracking-[.05em] text-sm md:text-base">
                My core skill set includes working with React.js to build
                dynamic and scalable user interfaces. I have experience in
                developing reusable components, managing application state, and
                optimizing performance to ensure smooth user interactions. I
                follow best practices such as component-based architecture,
                proper state management, and clean code structure to maintain
                high-quality frontend development standards.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <IoCodeSlash size={40} className="text-[#FF014F]" />

              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                Backend Developer
              </p>

              <p className="text-[#808792] font-medium tracking-[.05em] text-sm md:text-base">
                I am a passionate Backend Developer specializing in building
                scalable and efficient web applications using modern JavaScript
                technologies. With a strong foundation in Node.js, Express.js,
                MongoDB, and Mongoose, I focus on creating robust server-side
                architectures that power seamless user experiences. I enjoy
                turning complex business requirements into clean, maintainable,
                and high-performance backend systems.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:max-w-7xl bg-[#1E2024] m-auto mt-4 rounded-2xl shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] p-6">
        <div>
          <p className="text-[#C4CFDE] tracking-[.05em] text-center font-bold text-xl md:text-3xl">
            Education <span className="text-[#FF014F]">Qualification </span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <IoBookOutline size={40} className="text-[#FF014F]" />

              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                B.Sc (Graduation)
              </p>
              <p className="text-[#FF014F]">
                West Bengal State University (2018-2021)
              </p>

              <p className="text-[#808792] font-medium tracking-[.05em] text-sm md:text-base">
                I am a Bachelor of Science (B.Sc) graduate with a strong
                interest in technology and software development. During my
                academic journey, I developed a solid foundation in analytical
                thinking, problem-solving, and logical reasoning, which has
                helped me grow as a developer. My passion for learning and
                curiosity about how systems work led me to explore web
                development, where I discovered my interest in both frontend and
                backend technologies.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <IoBookOutline size={40} className="text-[#FF014F]" />

              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                Higher Secondary Education (Science)
              </p>
              <p className="text-[#FF014F]">Priyanath School (2016-2018)</p>

              <p className="text-[#808792] font-medium tracking-[.05em] text-sm md:text-base">
                I have completed my Higher Secondary Education (Science), where
                I built a strong academic foundation in subjects like Physics,
                Chemistry, and Mathematics. This phase of my education played a
                crucial role in developing my analytical thinking,
                problem-solving abilities, and logical reasoning skills. It also
                sparked my curiosity about technology and how systems work,
                which later motivated me to explore the field of computer
                science and software development.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:max-w-7xl bg-[#1E2024] m-auto mt-4 rounded-2xl shadow-[0_-2px_4px_rgba(255,255,255,0.1),0_2px_4px_#000] p-6">
        <div>
          <p className="text-[#C4CFDE] tracking-[.05em] text-center font-bold text-xl md:text-3xl">
            Development <span className="text-[#FF014F]">Skill </span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#0f172a]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <FaHtml5 size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                HTML
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#00001d]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <FaCss3Alt size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                CSS
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#0f172a]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <FaJsSquare size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                JAVASCRIPT
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#00001d]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <FaReact size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                REACT JS
              </p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#00001d]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <FaNodeJs size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                NODE JS
              </p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#0f172a]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <SiExpress size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                EXPRESS JS
              </p>
            </div>
          </div>

          {/* Card 7 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#00001d]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <SiMongoose size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                MONGOOSE
              </p>
            </div>
          </div>

          {/* Card 8 */}
          <div className="w-full h-auto rounded-2xl border-2 border-[#750023] p-4 md:p-6 shadow-lg hover:shadow-[#FF014F]/40 transition-all duration-300 hover:scale-105 bg-[#0f172a]">
            <div className="flex flex-col items-center justify-between text-center gap-4">
              {/* Icon Box */}
              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-[#1e293b] border border-[#FF014F] shadow-md">
                <SiMongodb size={40} className="text-[#FF014F]" />
              </div>

              {/* Title */}
              <p className="text-[#C4CFDE] font-bold text-xl md:text-2xl">
                MONGO DB
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
