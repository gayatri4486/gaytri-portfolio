
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Gaytri Patil</span>
        </h1>

        <h2>Masters of Computer Applications Student | Web Developer</h2>

        <p className="description">
          I enjoy creating modern, responsive and user-friendly
          websites. I love learning new technologies and building
          creative digital experiences.
        </p>

        <div className="home-buttons">
          <Link to="/projects" className="primary-btn">
            Explore My Work
          </Link>

          <Link to="/contact" className="secondary-btn">
            Contact Me
          </Link>
        </div>

        <div className="social-links">
          <a href="https://github.com/gayatri4486" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span> | </span>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="home-image">
     <div className="profile-frame">
    <img src="/gayatri.jpeg" alt="Gayatri Patil" />
  </div>
  </div>
    </section>
  );
}

export default Home;
