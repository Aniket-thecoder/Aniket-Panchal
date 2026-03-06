import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link } from "react-scroll";

function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-gray-300 py-6 px-6 md:px-20">
      <div className="grid md:grid-cols-3 gap-10">

        {/* Contact Me */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Contact Me</h2>
          <p className="flex items-center gap-2">
            <FaEnvelope /> aniketbca.official@gmail.com
          </p>
          <p className="flex items-center gap-2 mt-2">
            <FaPhone /> +91 9821929923
          </p>
          <a href="https://drive.google.com/file/d/10iyEucDLcSBNTBg3s2SYDBuQmte3QcUU/view?usp=sharing" target="_blank" download>
  <button className="mt-4 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white">
    Download Resume 
  </button>
</a>
        </div>

        {/* Connect With Me */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Connect With Me</h2>
          <ul className="space-y-3">
             <li>
              <a href="https://github.com/Aniket-thecoder" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-purple-400 cursor-pointer">
              <FaGithub /> GitHub </a> </li>

            <li>
    <a href="https://www.linkedin.com/in/aniket-panchal-751077320" target="_blank" rel="noopener noreferrer"className="flex items-center gap-2 hover:text-purple-400 cursor-pointer">
      <FaLinkedin /> LinkedIn </a> </li>
  
  <li>
    <a href="https://www.instagram.com/anni.exe.06/" target="_blank" rel="noopener noreferrer"className="flex items-center gap-2 hover:text-purple-400 cursor-pointer">
      <FaInstagram /> Instagram </a> </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-3">
  <li>
    <Link 
      to="Home" 
      smooth={true} 
      duration={500} 
      offset={-70} 
      className="hover:text-purple-400 cursor-pointer"
    >
      Home
    </Link>
  </li>
  <li>
    <Link 
      to="About" 
      smooth={true} 
      duration={500} 
      offset={-70} 
      className="hover:text-purple-400 cursor-pointer"
    >
      About
    </Link>
  </li>
  <li>
    <Link 
      to="Projects" 
      smooth={true} 
      duration={500} 
      offset={-70} 
      className="hover:text-purple-400 cursor-pointer"
    >
      Projects
    </Link>
  </li>
  <li>
    <Link 
      to="Skills" 
      smooth={true} 
      duration={500} 
      offset={-70} 
      className="hover:text-purple-400 cursor-pointer"
    >
      Skills
    </Link>
  </li>
</ul>
        </div>
      </div>

      <hr className="border-t-2 border-purple-500 w-[90%] mx-auto my-6" />

      {/* Bottom Line */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        © 2025 Aniket Panchal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;


