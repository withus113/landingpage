import { ExternalLink, Terminal } from 'lucide-react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Hub',
      tech: 'React, Node, MongoDB',
      image: 'linear-gradient(135deg, #3b82f6, #2dd4bf)',
      desc: 'Complete online store with smooth cart functionality.'
    },
    {
      title: 'Student Dashboard',
      tech: 'TypeScript, Tailwind',
      image: 'linear-gradient(135deg, #f59e0b, #ef4444)',
      desc: 'A central tool for tracking assignments and grades.'
    },
    {
      title: 'Bug Tracker Pro',
      tech: 'Vite, CSS Modules',
      image: 'linear-gradient(135deg, #10b981, #3b82f6)',
      desc: 'Simple internal tool for squashing website errors.'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">Real-world examples of my work.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="glass project-card lift-hover reveal">
              <div 
                className="project-image" 
                style={{ background: project.image }}
              >
                <div className="project-overlay">
                  <span className="overlay-text">View Project</span>
                </div>
              </div>
              <div className="project-info">
                <span className="project-tech">{project.tech}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-footer-links">
                  <a href="#" className="p-link"><Terminal size={18} /> GitHub</a>
                  <a href="#" className="p-link"><ExternalLink size={18} /> Live</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
