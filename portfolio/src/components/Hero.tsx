import './Hero.css';

const Hero = () => {
  return (
    <section id="about-me" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hi, my name is</p>
          <h1 className="hero-name">Rahul Kabburi.</h1>
          <h2 className="hero-title">I build things for the web.</h2>
          <p className="hero-description">
            I’m a software engineer specializing in full-stack development (MERN) and cloud-native architectures. I focus on designing high-performance backend systems, distributed workflows, and user-centric applications that are both reliable and accessible.
          </p>
          <p className="hero-description">
            Currently, I’m deepening my expertise in cloud engineering, DevOps, and system design—building solutions that scale efficiently and align with real-world production demands.
          </p>
          <div className="hero-cta">
            <a href="https://github.com/rahul-kabburi?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn-primary">Check out my projects!</a>
            <a href="https://drive.google.com/file/d/1pHS3xK6tPIC8D_vohXhxlh7fPzhbs8mQ/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-outline">Resume</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
