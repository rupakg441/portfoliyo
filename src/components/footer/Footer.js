import React, { useContext } from "react";
import "./Footer.scss";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Footer() {
  const { isDark } = useContext(StyleContext);
  return (
    <Fade bottom duration={1000} distance="5px">
      <footer className={isDark ? "footer dark-footer" : "footer"}>
        <div className="footer-inner">
          <div>
            <strong>Rupak Giri</strong>
            <p>Full-Stack Software Engineer · AI / LLM · Agentic AI</p>
            <p>India · Open to International Relocation · Remote</p>
          </div>
          <nav aria-label="Footer navigation">
            {[
              ["Home", "home"], ["About", "about"], ["Projects", "projects"],
              ["Experience", "experience"], ["Skills", "skills"], ["AI", "ai"],
              ["Resume", "resume"], ["Contact", "contact"]
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
        </div>
        <p className="copyright">© 2026 Rupak Giri. All rights reserved.</p>
      </footer>
    </Fade>
  );
}
