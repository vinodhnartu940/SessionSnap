import React from "react";
import aboutImg from "../assets/about.svg";

export default function About() {
  return (
    <div className="page">
      <h2>About SessionSnap</h2>
      <img src={aboutImg} alt="About" className="page-img" />
      <p>
        SessionSnap is a tool to record, view, and analyze user sessions with
        ease...
      </p>
    </div>
  );
}
