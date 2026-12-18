function Footer() {
  return (
    <footer className="footer-container" id="contact">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="contact-info">
            <h3>Entre em Contato</h3>
            <p className="footer-subtitle">
              Aberto a oportunidades, projetos e colaborações.
            </p>
            <div className="footer-contact-links">
              <a href="mailto:evy1339@gmail.com" className="footer-link">
                evy1339@gmail.com
              </a>
            </div>
          </div>

          <div className="social-media">
            <h3>Links</h3>
            <div className="footer-actions">
              <a
                href="https://www.linkedin.com/in/everton-mancio/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-pill"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Evy8882"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-pill"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Desenvolvido por{" "}
            <a
              href="https://github.com/Evy8882"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Everton Mancio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;