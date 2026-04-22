import { Globe, Bug, Rocket, GraduationCap } from 'lucide-react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      icon: <Globe size={32} />,
      title: 'Website Development',
      desc: 'High-performance, modern websites built from scratch.'
    },
    {
      icon: <Bug size={32} />,
      title: 'Bug Fixing',
      desc: 'Identifying and squashing stubborn code errors fast.'
    },
    {
      icon: <Rocket size={32} />,
      title: 'Feature Implementation',
      desc: 'Adding powerful new functionalities to your existing apps.'
    },
    {
      icon: <GraduationCap size={32} />,
      title: 'Coding Guidance',
      desc: 'Practical 1-on-1 help for students and beginners.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">My <span className="gradient-text">Services</span></h2>
          <p className="section-subtitle">Practical solutions tailored for your growth.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="glass service-card lift-hover reveal">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
