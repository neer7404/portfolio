import React from "react";
import myPic from "../assets/about.jpg";

//this is about me page
export default function About() {
  return (
    <div className=" mt-30 max-w-xl mx-auto p-6 border-black border-2 border-dotted">
      <div className="flex w-full h-full justify-center">
        <h1 className="text-6xl font-bold mb-4 flex">About Me</h1>
      </div>

      <div className=" mt-10 flex w-full h-full justify-center">
        <img src={myPic} className="w-75 h-95 rounded-xl " alt="me coding" />
      </div>

      {/* content */}
      <p className="mb-4 text-l mt-10">
        Hello! My name is Nirmal . I am learning web development and building my
        portfolio with React and Tailwind CSS.
      </p>
      <p className="mb-4 text-l">
        I enjoy creating simple and interactive web pages, learning new
        technologies, and improving my coding skills.
      </p>
      <p>
        This portfolio showcases my projects, skills, and ways to get in touch
        with me.
      </p>
    </div>
  );
}
