import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src="/sj-logo.png"
            alt="SJ Digital Creatures"
            style={{ height: '28px', width: 'auto', background: '#fff', borderRadius: '8px', padding: '0.2rem 0.4rem' }}
          />
          <span className="footer-brand">SJ Digital Creatures</span>
        </div>
        <div className="footer-links">
          <a href="#mission">Mission</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SJ Digital Creatures. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
