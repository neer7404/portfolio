import React from "react";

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
            A simple React project to demonstrate a feature.
          </p>
          <a href="#" className="text-blue-500 underline">
            View Project
          </a>
        </div>
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">Project 2</h2>
          <p className="text-sm mb-2">
            Another project showing HTML, CSS, and React skills.
          </p>
          <a href="#" className="text-blue-500 underline">
            View Project
          </a>
        </div>
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">Project 3</h2>
          <p className="text-sm mb-2">
            A project with interactive elements and user input.
          </p>
          <a href="#" className="text-blue-500 underline">
            View Project
          </a>
        </div>
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-2">Project 4</h2>
          <p className="text-sm mb-2">
            Showcase of basic React components and layout.
          </p>
          <a href="#" className="text-blue-500 underline">
            View Project
          </a>
        </div>
      </div>
    </div>
  );
}
