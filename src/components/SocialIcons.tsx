import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaRobot,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

interface SocialIconsProps {
  isChatbotOpen: boolean;
  setIsChatbotOpen: (isOpen: boolean) => void;
}

const SocialIcons = ({ isChatbotOpen, setIsChatbotOpen }: SocialIconsProps) => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);

      updatePosition();

      return () => {
        elem.removeEventListener("mousemove", onMouseMove);
      };
    });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/ruchirkaushal"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/ruchir-m-kaushal/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://www.instagram.com/rvchiir/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </span>
        <span 
          onClick={() => setIsChatbotOpen(!isChatbotOpen)} 
          style={{ cursor: 'pointer' }}
          title={isChatbotOpen ? "Close AI Chat" : "Talk to Ruchir's AI"}
        >
          <a
            onClick={(e) => {
              e.preventDefault();
              setIsChatbotOpen(!isChatbotOpen);
            }}
            style={{ 
              color: isChatbotOpen ? '#6366f1' : 'inherit',
              transition: 'all 0.3s ease'
            }}
          >
            <FaRobot style={{ filter: isChatbotOpen ? 'drop-shadow(0 0 8px #6366f1)' : 'none' }} />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/Ruchir_M_Kaushal.pdf"
        target="_blank"
        rel="noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
