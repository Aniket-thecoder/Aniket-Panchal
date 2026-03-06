import React from "react";
import java from '../../public/java.png'
import HTML from '../../public/HTML.png'
import css from '../../public/css.png'
import javaScript from '../../public/javaScript.jpg'
import Python from '../../public/Python.jpg'
import Tailwind from '../../public/Tailwind.png'
import nodejs from '../../public/nodejs.png'
import EX from '../../public/EX.png'
import mysql from '../../public/mysql.jpg'
import mongodb from '../../public/mongodb.jpg'
import react from '../../public/React.png'
import VS from '../../public/VS.png'
import Excel from '../../public/Excel.png'
import PW from '../../public/PW.jpg'
import Git from '../../public/Git.png'
import GitHub from '../../public/GitHub.png'
import Canva from '../../public/Canva.png'
import Figma from '../../public/Figma.png'
import PostMan from '../../public/PostMan.png'
// Skills डेटा
const skills = {
  "Languages </>": [
    { name: "Java", img: java },
    { name: "Python", img: Python },
    { name: "HTML", img: HTML },
    { name: "CSS", img: css },
    { name: "JavaScript", img: javaScript },
  ],
  "Frameworks ⚛️": [
    { name: "React", img: react },
    { name: "Tailwind", img: Tailwind },
    { name: "Express.js", img: EX },
    { name: "Node.js", img: nodejs },
  ],
  "Database 🗄️": [
    { name: "MySQL", img: mysql },
    { name: "Mongoose", img: mongodb },
  ],
  "Tools 🛠️": [
    { name: "VS Code", img: VS },
    { name: "Excel", img: Excel },
    { name: "PowerPoint", img: PW },
    { name: "Git", img: Git },
    { name: "GitHub", img: GitHub },
    { name: "Canva", img: Canva },
    { name: "Figma", img: Figma },
    { name: "Post Man", img: PostMan },
  ],
};

export default function Skills() {
  return ( 
    <section id="Skills" className="py-10 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h1 
  className="text-5xl text-center font-bold text-[#7fffd4]  mb-10" 
  style={{ fontFamily: "Baskerville Old Face" }}
>
  ⚡Skills
</h1>
        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-gray-800/20 rounded-2xl p-6 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-purple-500/40 hover:border hover:border-purple-500"
            >
              <h3 className="text-2xl font-semibold mb-6 border-b border-purple-800 pb-2">
                {category}
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
                {items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center text-center transition-transform duration-300 hover:scale-110"
                  >
                    <img
                      src={skill.img}
                      alt={skill.name}
                      className="w-16 h-16 rounded-full border border-gray-700 shadow-md p-2 bg-white"
                    />
                    <span className="mt-2 text-sm">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <br/>
      <br/>
      <hr className="border-t-2 border-pink-500 w-[90%] mx-auto my-6" />
    </section>
  );
}
