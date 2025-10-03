import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import React from 'react';
import me from "../assets/me.jpeg";

export default function Intro() {
  return (
    <section className="flex items-center text-gray-500 text-sm space-x-6 p-6 max-w-3xl mx-auto">
      {/* Profile Image */}
      <img
        src={me} // replace with your profile image path
        alt="Profile"
        className="w-22 h-22 rounded-full object-cover shadow-md"
      />

      {/* Intro Text */}
      <div>
        <h1 className="text-md font-bold text-gray-900  pb-2">Saksham Sharma</h1>
        <p className=" text-gray-500 pb-2">
          Building{" "}
          <a
            href="https://www.loopwork.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-gray-900 hover: text-gray-900 font-medium"
          >
            Loop Subscriptions
          </a>{" "}
          in Gurugram.
        </p>
        <p className=" text-gray-500 pb-2">
          Previous: Built <span className="font-medium"> <a
            href="https://www.forgecommerce.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-gray-900 hover: text-gray-900 "
          >Forge Commerce</a></span>, Intern @ <span className="font-medium">    <a
            href="https://oabco.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-gray-900 hover: text-gray-900 "
          >Dawa.AI</a></span>,{" "}
           B.Tech CSE at {" "}
          <span className="font-medium">    <a
            href="https://www.juit.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-gray-900 hover: text-gray-900 "
          >JUIT</a></span>.
        </p>
        <p className=" text-gray-500 pb-2">
          I code in my free time and play {" "}   <a
            href="https://en.wikipedia.org/wiki/GeoGuessr"
            className="underline text-gray-900 hover: text-gray-900 "
          >
            GeoGuessr
          </a>{" "}
           and write on{" "}
          <a
            href="https://x.com/sakshamsahore_"
            className="underline text-gray-900 hover: text-gray-900 "
          >
            X
          </a>.
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-4 text-gray-600 pb-2pb">
          <a href="https://www.linkedin.com/in/saksham-2811/" className="hover:text-black">
            <FaLinkedin size={22} />
          </a>
          <a href="https://www.x.com/sakshamsahore_" className="hover:text-black">
            <FaTwitter size={22} />
          </a>
          <a href="https://github.com/sakshamsahore2811/" className="hover:text-black">
            <FaGithub size={22} />
          </a>
          <a href="mailto:sakshamsahore@gmail.com" className="hover:text-black">
            <HiOutlineMail size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
