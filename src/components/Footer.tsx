import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src="/logo.jpg"
            alt="Out of the box Solutions"
            style={{ height: '32px', width: '32px', borderRadius: '8px', objectFit: 'cover' }}
          />
          <span className="footer-brand">Out of the box Solutions</span>
        </div>
        <div className="footer-links">
          <a href="#mission">Mission</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Out of the box Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
