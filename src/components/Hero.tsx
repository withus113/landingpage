import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero reveal">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            I Build & Fix <span className="gradient-text">Websites</span> Fast
          </h1>
          <p className="hero-subtitle">
            Clean, reliable solutions for students and small businesses. 
            From bugs to full websites.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary">Contact Me</a>
            <a href="#projects" className="btn btn-outline">View Projects</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blob gradient-bg"></div>
          <div className="glass hero-mockup">
            <div className="mockup-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="mockup-content">
              <div className="code-line"><span className="code-blue">const</span> <span className="code-yellow">solution</span> = () =&gt; &#123;</div>
              <div className="code-line indent"><span className="code-purple">return</span> <span className="code-green">'Fast & Reliable'</span>;</div>
              <div className="code-line">&#125;;</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
