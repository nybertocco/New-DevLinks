import { useState } from "react";
import "./index.css";
import profile from "../assets/profile.jpg";

import { FaGithub, FaLinkedin, FaAdjust } from "react-icons/fa";

export default function Home() {
  const [theme, setTheme] = useState("dark");

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <main className={theme}>
      <div className="container-profile">
        <div className="profile">
          <img src={profile} alt="Foto de Nycolas Bertocco" />
          <p>@nybertocco</p>
        </div>

        <div className="switch-button">
          <button onClick={toggleTheme}>
            <FaAdjust size={30} />
          </button>
        </div>
      </div>

      <ul className="list-links">
        <li>
          <a
            href="https://github.com/nybertocco?page=2&tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            Acessar meu GitHub
          </a>
        </li>

        <li>
          <a
            href="https://www.linkedin.com/in/nycolasbertocco/"
            target="_blank"
            rel="noreferrer"
          >
            Acessar meu Linkedin
          </a>
        </li>

        <li>
          <a
            href="https://portfolio-nycobertocco.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            Ver meu portfólio
          </a>
        </li>
      </ul>

      <div className="social-links">
        <a
          href="https://github.com/nybertocco?page=2&tab=repositories"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={24} />
        </a>

        <a
          href="https://www.linkedin.com/in/nycolasbertocco/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin size={24} />
        </a>
      </div>
    </main>
  );
}
