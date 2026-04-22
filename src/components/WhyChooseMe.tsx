import { Clock, MessageSquare, DollarSign, Hammer } from 'lucide-react';
import '../styles/WhyChooseMe.css';

const WhyChooseMe = () => {
  const reasons = [
    {
      icon: <Clock size={28} />,
      title: 'Fast Delivery',
      desc: 'I respect your time and meet deadlines reliably.'
    },
    {
      icon: <MessageSquare size={28} />,
      title: 'Clear Communication',
      desc: 'No technical jargon. Just clear, honest updates.'
    },
    {
      icon: <DollarSign size={28} />,
      title: 'Affordable',
      desc: 'Professional results at student-friendly prices.'
    },
    {
      icon: <Hammer size={28} />,
      title: 'Practical Solutions',
      desc: 'Code that works and solves your specific problem.'
    }
  ];

  return (
    <section id="why-me" className="why-me">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Why <span className="gradient-text">Choose Me</span></h2>
          <p className="section-subtitle">A focused approach to your success.</p>
        </div>
        <div className="why-me-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="why-card reveal">
              <div className="why-icon">{reason.icon}</div>
              <h3 className="why-title">{reason.title}</h3>
              <p className="why-desc">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
