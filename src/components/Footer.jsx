import React from "react";
import "./Footer.css"; // Styling file

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Derrick L Lewis</p>
    </footer>
  );
}

export default Footer;

