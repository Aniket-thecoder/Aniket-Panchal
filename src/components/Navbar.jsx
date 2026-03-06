import React, { useState } from 'react';
import pic from "../../public/AniketLogo.jpg";
import { TiThMenu } from "react-icons/ti";
import { RxCross1 } from "react-icons/rx";
import { Link } from 'react-scroll';
import { motion } from "framer-motion";

function Navbar() {
  const [menu, setMenu] = useState(false);

  return (
    <>
      {/* Navbar */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full shadow-md h-16 sticky top-0 z-50 bg-[#1f1f1f]"
      >
        <div className="flex justify-between items-center h-16 px-6 md:px-12">
          {/* Logo + Name */}
          <div className="flex space-x-2">
            <img src={pic} className="h-12 w-12 rounded-full" alt="" />
            <h1 className="font-semibold text-xl cursor-pointer text-[#d3d3d3]">
              Aniket Panchal
              <p className="text-sm">Portfolio</p>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div>
            <ul className="hidden md:flex space-x-8">
              <li className="hover:scale-110 hover:text-[#ec3874] duration-200 cursor-pointer">
                <Link to="Home" smooth={true} duration={500} offset={-70}>
                  Home
                </Link>
              </li>
              <li className="hover:scale-110 hover:text-[#ec3874] duration-200 cursor-pointer">
                <Link to="About" smooth={true} duration={500} offset={-70}>
                  About
                </Link>
              </li>
              <li className="hover:scale-110 hover:text-[#ec3874] duration-200 cursor-pointer">
                <Link to="Projects" smooth={true} duration={500} offset={-70}>
                  Projects
                </Link>
              </li>
              <li className="hover:scale-110 hover:text-[#ec3874] duration-200 cursor-pointer">
                <Link to="Skills" smooth={true} duration={500} offset={-70}>
                  Skills
                </Link>
              </li>
              <li className="hover:scale-110 hover:text-[#ec3874] duration-200 cursor-pointer">
                <Link to="Contact" smooth={true} duration={500} offset={-70}>
                  Contact
                </Link>
              </li>
            </ul>

            {/* Mobile Menu Button */}
            <div onClick={() => setMenu(!menu)} className="md:hidden text-white">
              {menu ? <RxCross1 size={24} /> : <TiThMenu size={24} />}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white"
          >
            <ul className="md:hidden flex flex-col h-screen items-center text-black justify-center space-y-4 text-xl">
              <li className="hover:scale-105 duration-200 font-semibold cursor-pointer">
                <Link to="Home" smooth={true} duration={500} offset={-70} onClick={() => setMenu(false)}>
                  Home
                </Link>
              </li>
              <li className="hover:scale-105 duration-200 font-semibold cursor-pointer">
                <Link to="About" smooth={true} duration={500} offset={-70} onClick={() => setMenu(false)}>
                  About
                </Link>
              </li>
              <li className="hover:scale-105 duration-200 font-semibold cursor-pointer">
                <Link to="Projects" smooth={true} duration={500} offset={-70} onClick={() => setMenu(false)}>
                  Projects
                </Link>
              </li>
              <li className="hover:scale-105 duration-200 font-semibold cursor-pointer">
                <Link to="Skills" smooth={true} duration={500} offset={-70} onClick={() => setMenu(false)}>
                  Skills
                </Link>
              </li>
              <li className="hover:scale-105 duration-200 font-semibold cursor-pointer">
                <Link to="Contact" smooth={true} duration={500} offset={-70} onClick={() => setMenu(false)}>
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </motion.div>
    </>
  );
}

export default Navbar;
