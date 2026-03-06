import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import pic from "../../public/AniketLogo.jpg"
import { Link } from 'react-scroll';
import Aniket from "../../public/Aniket.jpg";

export default function About() {
  return (
    <section id="About">

    <h1 
  className="text-5xl text-center font-bold text-[#95dd95] mt-4 mb-1" 
  style={{ fontFamily: "Baskerville Old Face" }}
>
  About Me🔮
</h1>
    <div className="min-h-screen text-white flex flex-col md:flex-row items-center justify-center gap-16 px-6 relative overflow-hidden mt-[-60px]">
      
      {/* Left Card */}
      <div className="relative bg-gray-900/80 p-8 rounded-2xl shadow-lg w-80 text-center z-10">
        {/* Profile Image */}
        <img
          src={Aniket} // apni photo ka link daalna
          alt="profile"
          className="w-24 h-24 rounded-full mx-auto -mt-16 border-4 border-pink-800 shadow-lg"
        />
        <h2 className="text-2xl font-bold mt-4 text-purple-400">Aniket Panchal</h2>
        <p className="text-sm text-gray-300 mt-1">Software Engineer & Web Developer</p>

        {/* Skills */}
        <div className="flex justify-center gap-4 mt-3 text-gray-400 text-sm">
          <span>React</span>
          <span>JAVA</span>
          <span>Python</span>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-3">
          <a
            href="https://github.com/Aniket-thecoder"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-lg hover:bg-gray-700"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/aniket-panchal-751077320"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-lg hover:bg-gray-700"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>

        {/* Contact Me Button */}
        <button className="mt-5 bg-pink-500 px-5 py-2 rounded-lg font-semibold hover:bg-pink-600">
          <Link to="Contact" smooth={true} duration={500} offset={-70}>Contact</Link>
        </button>
      </div>

      {/* Right About Section */}
      <div className="max-w-lg space-y-4 z-10">
        
        <ul className="space-y-3 text-[#09e7d0] text-lg">
          <li>🚀 Third-Year Computer Science Student | Passionate About Technology & Problem-Solving</li>
          <li>📚 Pursuing a Bachelor of Computer Applications (BCA) </li>
          <li>💻 Currently learning DSA in JAVA, MERN Stack, and exploring AI/ML</li>
          <li>⚡ Driven to create innovative solutions, contribute to impactful projects, and grow through collaboration</li>
          <li>🤝 Open to connecting with peers, mentors, and professionals to share ideas, learn, and build a meaningful career in tech</li>
        </ul>
      </div>
    </div>
    <hr className="border-t-2 border-pink-500 w-[90%] mx-auto my-10 mt-[-60px]" />
    </section>
    
  );
}
