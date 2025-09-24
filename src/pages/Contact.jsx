import React from 'react';

//Contact Page
export default function Contact() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
      <form className="space-y-4">
        <div>
          <label className="block mb-1">Name</label>
          <input type="text" placeholder="Your Name" className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input type="email" placeholder="you@example.com" className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block mb-1">Message</label>
          <textarea placeholder="Your message" className="w-full border rounded p-2" rows={5}></textarea>
        </div>

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
      </form>
    </div>
  );
}