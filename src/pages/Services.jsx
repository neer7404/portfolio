import React from "react";

//Services Page
export default function Services() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Services</h1>
      {/* my services  */}
      <div className="space-y-4">
        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-1">Web Development</h2>
          <p className="text-sm">
            Building responsive websites using HTML, CSS, JavaScript, and React.
          </p>
        </div>

        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-1">UI/UX Design</h2>
          <p className="text-sm">
            Creating simple and user-friendly interfaces for websites and apps.
          </p>
        </div>

        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-1">Game Development </h2>
          <p className="text-sm">I create fun games</p>
        </div>

        <div className="border rounded p-4 shadow">
          <h2 className="font-semibold mb-1">Learning & Tutorials</h2>
          <p className="text-sm">
            Guides and tutorials for beginners in web development and React.
          </p>
        </div>
      </div>
    </div>
  );
}
