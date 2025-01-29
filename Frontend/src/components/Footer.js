import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={styles.footerContainer}>
      <div style={styles.contentContainer}>
        <p>© 2024 Skyline Heights. All rights reserved.</p>
        <div style={styles.socialMedia}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={styles.icon}>
            <FaFacebook size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={styles.icon}>
            <FaTwitter size={24} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={styles.icon}>
            <FaInstagram size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={styles.icon}>
            <FaLinkedin size={24} />
          </a>
        </div>
        <div style={styles.links}>
          <a href="/privacy" style={styles.link}>Privacy Policy</a>
          <a href="/terms" style={styles.link}>Terms of Service</a>
          <a href="/contact" style={styles.link}>Contact Us</a>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footerContainer: {
    backgroundColor:'#C96868',
    padding: '20px',
    textAlign: 'center',
    color: '#fff',
  },
  contentContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  socialMedia: {
    margin: '10px 0',
  },
  icon: {
    margin: '0 10px',
    color: '#fff',
    textDecoration: 'none',
  },
  links: {
    marginTop: '10px',
  },
  link: {
    margin: '0 15px',
    color: '#fff',
    textDecoration: 'none',
  },
};

export default Footer;
