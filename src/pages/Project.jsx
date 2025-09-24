import React from "react";
import slideShow from '../assets/slideshow.png'
import bugSmasher from '../assets/bugsmasher.png'
import myPortfolio from '../assets/portfolio.png'


//this is my projects page
export default function Projects() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* my projects */}
      <h1 className="text-2xl font-bold mb-6">My Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">Project 1</h2>
          <p className="text-sm mb-2">
            A simple bug smasher game.
          </p>
          <a href="https://github.com/neer7404/bug-smasher.git" target="_blank" className="text-blue-500 underline">
            View Project
          </a>
          <img src={bugSmasher} className="mt-4" alt=" bug smasher pic" />
        </div>
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">Project 2</h2>
          <p className="text-sm mb-2">
           Portfolio App with React and tailwindCSS.
          </p>
          <a href="https://github.com/neer7404/portfolio.git" target="_blank" className="text-blue-500 underline">
            View Project
          </a>
          <img src={myPortfolio} alt="my portfolio pic" />
        </div>
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">Project 3</h2>
          <p className="text-sm mb-2">
            A Slideshow of Images
          </p>
          <a href="https://github.com/neer7404/bug-smasher.git" target="_blank" className="text-blue-500 underline">
            View Project
          </a>
          <img src={slideShow} className="mt-3" alt="slideshow project pic" />
        </div>
      </div>
    </div>
  );
}
