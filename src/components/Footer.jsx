import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <span className="footer-line"></span>
                <p className="footer-message">
                    Wishing you a wonderful celebration
                </p>
                <p className="footer-copyright">
                    © {currentYear} • Made with ♥ for someone special
                </p>
            </div>

            {/* Developer tag at corner */}
            <a
                href="https://venky8086.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="developer-tag"
            >
                Developed by Developer
            </a>
        </footer>
    );
};

export default Footer;
