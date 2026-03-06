import React from "react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import pic from "../../public/AniketLogo.jpg";
import Aniket from "../../public/Aniket.jpg";
import Kurta from "../../public/Kurta.jpg";
import Coat from "../../public/Coat.jpg";
import CoatTwo from "../../public/CoatTwo.jpg";
import CoatThree from "../../public/CoatThree.jpg";
import CoatFour from "../../public/CoatFour.jpg";
import CoatFive from "../../public/CoatFive.jpg";
//import CoatSix from "../../public/CoatSix.jpg";  
import CoatSix from "../../public/Aniket_Photo.jpg"; 
function Home() {
  return (
    <>
      <section
        id="Home"
        className="h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left text-white px-6 overflow-hidden"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex justify-center items-center md:w-1/2 mb-10 md:mb-0"
        >
          <img
            src={CoatSix}
            alt="profile"
            className="w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full object-[center_100%] border-[4px] border-[#dc143c] shadow-[0_0_25px_rgba(220,20,60,0.9),0_0_50px_rgba(128,0,128,0.7),0_0_75px_rgba(220,20,60,0.5)]"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="md:w-1/2 space-y-6"
        >
        <h1 className="text-2xl md:text-4xl font-semibold">
  Hi, My Name is{" "}
  <span
    className="text-[#dc143c] text-4xl md:text-6xl"
    style={{ fontFamily: "Baskerville Old Face" }}
  >
    Aniket
  </span>
</h1>
<h2 className="text-2xl md:text-4xl font-semibold">
  and I am a Passionate
</h2>

          <div
            className="text-[#40e0d0] font-bold text-3xl md:text-5xl"
            style={{ fontFamily: "Baskerville Old Face" }}
          >
            <ReactTyped
              strings={["Software Engineer", "Programmer", "Web Developer"]}
              typeSpeed={40}
              backSpeed={50}
              loop={true}
            />
          </div>

          {/* Social Media */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 1 }}
            className="pt-4"
          >
            <h3
              className="font-bold text-xl md:text-2xl mb-3"
              style={{ fontFamily: "poppins" }}
            >
              Available On:
            </h3>
            <ul className="flex justify-center md:justify-start space-x-6">
              <li>
                <a
                  href="https://www.instagram.com/anni.exe.06?igsh=MmQ0Z2p1ampoZHN3"
                  target="_blank"
                >
                  <FaInstagram className="text-4xl text-pink-500 hover:scale-125 transition cursor-pointer" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/aniket-panchal-751077320/"
                  target="_blank"
                >
                  <FaLinkedin className="text-4xl text-blue-500 hover:scale-125 transition cursor-pointer" />
                </a>
              </li>
              <li>
                <a href="https://github.com/Aniket-thecoder" target="_blank">
                  <FaGithub className="text-4xl hover:scale-125 transition cursor-pointer" />
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </section>

      {/* HR Line at Bottom */}
     <hr className="border-t-2 border-pink-500 w-[90%] mx-auto  mb-6" />
      
    </>
  );
}

export default Home;
