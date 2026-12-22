import { useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    theme == "light" ? setTheme("dark") : setTheme("light");
  }

  return (
    <div className={`container ${theme}`} onClick={toggleTheme}>
      <div className="hero">
        Patrick.
        <div className="btn-container">
          <button className="hero-btn">Experience</button>
          <button className="hero-btn">Projects</button>
          <button className="hero-btn">Contact</button>
          <button className="hero-btn">About</button>
        </div>
      </div>

      <div className="sections-container">
        <div className={`experience ${theme}`}>
          <div className="experience-title">Experience</div>

          <div className="exp-item">
            <div className="exp-left-side">
              <div className="exp-header">
                <div className="exp-logo">logo</div>
                <div className="title-box">
                  <div className="title">
                    Software Developer Holy Trinity Catholic Church
                  </div>
                  <div className="date-range">
                    Washington D.C., August 2026 - Present
                  </div>
                </div>
              </div>
            </div>
            <div className="exp-desc">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.{" "}
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-left-side">
              <div className="exp-header">
                <div className="exp-logo">logo</div>
                <div className="title-box">
                  <div className="title">
                    Frontend Developer Computer Science Student Association
                    (COMPSA)
                  </div>
                  <div className="date-range">
                    Kingston ON, August 2025 - April 2026
                  </div>
                </div>
              </div>

              <div className="carousel">
                <div className="carousel-img"></div>
                <div className="carousel-img"></div>
                <div className="carousel-img"></div>
              </div>
            </div>
            <div className="exp-desc">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.{" "}
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-left-side">
              <div className="exp-header">
                <div className="exp-logo">logo</div>
                <div className="title-box">
                  <div className="title">
                    Frontend Developer Queen’s Web Development Club
                  </div>
                  <div className="date-range">
                    Kingston ON, January 2026 - April 2026
                  </div>
                </div>
              </div>

              <div className="carousel">
                <div className="carousel-img"></div>
                <div className="carousel-img"></div>
                <div className="carousel-img"></div>
              </div>
            </div>
            <div className="exp-desc">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.{" "}
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-left-side">
              <div className="exp-header">
                <div className="exp-logo">logo</div>
                <div className="title-box">
                  <div className="title">
                    Teaching Assistant Queen's University
                  </div>
                  <div className="date-range">
                    Kingston ON, September 2024 - April 2026
                  </div>
                </div>
              </div>
            </div>
            <div className="exp-desc">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.{" "}
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-left-side">
              <div className="exp-header">
                <div className="exp-logo">logo</div>
                <div className="title-box">
                  <div className="title">
                    Software Developer Engineering Society Software Development
                    Team
                  </div>
                  <div className="date-range">
                    Kingston ON, Nov 2024 - April 2025
                  </div>
                </div>
              </div>
            </div>
            <div className="exp-desc">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.{" "}
            </div>
          </div>
        </div>
        <div className="projects ${theme}">Projects</div>
        <div className="contact ${theme}">Contact Me</div>
        <div className="about ${theme}">About Me</div>
      </div>
    </div>
  );
}

export default App;
