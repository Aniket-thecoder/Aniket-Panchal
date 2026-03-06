import React from "react";

// Skills Data
const skills = {
"Languages </>": [
{ name: "Java", img: "/java.png" },
{ name: "Python", img: "/Python.jpg" },
{ name: "HTML", img: "/HTML.png" },
{ name: "CSS", img: "/css.png" },
{ name: "JavaScript", img: "/javaScript.jpg" },
],
"Frameworks ⚛️": [
{ name: "React", img: "/React.png" },
{ name: "Tailwind", img: "/Tailwind.png" },
{ name: "Express.js", img: "/EX.png" },
{ name: "Node.js", img: "/nodejs.png" },
],
"Database 🗄️": [
{ name: "MySQL", img: "/mysql.jpg" },
{ name: "Mongoose", img: "/mongodb.jpg" },
],
"Tools 🛠️": [
{ name: "VS Code", img: "/VS.png" },
{ name: "Excel", img: "/Excel.png" },
{ name: "PowerPoint", img: "/PW.jpg" },
{ name: "Git", img: "/Git.png" },
{ name: "GitHub", img: "/GitHub.png" },
{ name: "Canva", img: "/Canva.png" },
{ name: "Figma", img: "/Figma.png" },
{ name: "Post Man", img: "/PostMan.png" },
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
