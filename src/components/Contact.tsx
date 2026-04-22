import { Mail, Send, Camera } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Get in <span className="gradient-text">Touch</span></h2>
          <p className="section-subtitle">Have a project in mind? Reach out via email or Instagram.</p>
        </div>
        
        <div className="contact-container">
          <div className="contact-info reveal">
            <div className="contact-item">
              <div className="contact-icon"><Mail /></div>
              <div>
                <h3>Email Me</h3>
                <p>your.pov101@gmail.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><Camera /></div>
              <div>
                <h3>Instagram</h3>
                <p>@your_handle</p>
              </div>
            </div>
          </div>

          <form className="glass contact-form reveal">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows={5} placeholder="How can I help you?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
