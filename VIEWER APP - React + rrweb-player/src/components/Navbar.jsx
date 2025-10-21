import React from "react";
import Logo from "../assets/logo.svg";

const Navbar = () => {
  return (
    <header
      style={{
        background: "#1e293b",
        color: "white",
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={Logo}
          alt="SessionSnap logo"
          style={{ width: 36, height: 36, marginRight: 12 }}
        />
        <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>SessionSnap</h1>
      </div>
      <nav>
        <a
          href="#"
          style={{ color: "white", marginLeft: 20, textDecoration: "none" }}
        >
          Home
        </a>
        <a
          href="#"
          style={{ color: "white", marginLeft: 20, textDecoration: "none" }}
        >
          Docs
        </a>
        <a
          href="#"
          style={{ color: "white", marginLeft: 20, textDecoration: "none" }}
        >
          About
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
