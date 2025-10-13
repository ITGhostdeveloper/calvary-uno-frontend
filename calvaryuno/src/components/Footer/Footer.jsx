import calvarylogo from "../../../images/calvary_logo.png";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaSpotify } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_content">
        <div className="footer_content__logo">
          <img className="header_logo" src={calvarylogo} alt="Calvary Logo" />
          <h2 className="footer_content__logo-title">Calvary en Español</h2>
        </div>
        <div className="footer_content__links">
          <div className="footer_content__section">
            <h2 className="footer_content__section-title">Servicios</h2>
            <ul className="footer_content__links-list">
              <li className="footer_content__links-item">
                <a href="#services">Servicio Dominical</a>
              </li>
              <li className="footer_content__links-item">
                <a href="#about">Estudio Biblico</a>
              </li>
              <li className="footer_content__links-item">
                <a href="#contact">Oracion Online</a>
              </li>
            </ul>
          </div>
          <div className="footer_content__section">
            <h2 className="footer_content__section-title">Ministerios</h2>
            <ul className="footer_content__links-list">
              <li className="footer_content__links-item">
                <a href="#jovenes">Ministerio Juvenil</a>
              </li>
              <li className="footer_content__links-item">
                <a href="#saetas">Ministerio Infantil</a>
              </li>
              <li className="footer_content__links-item">
                <a href="#mujeres">Ministerio de Mujeres </a>
              </li>
              <li className="footer_content__links-item">
                <a href="#hombres">Ministerio de Hombres</a>
              </li>
            </ul>
          </div>
          <div className="footer_content__section">
            <h2 className="footer_content__section-title">Redes Sociales</h2>
            <ul className="footer_content__links-list">
              <li className="footer_content__links-item">
                <FaFacebook className="footer_content__icon-facebook" />
                <a
                  href="https://www.facebook.com/calvaryenespañol"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  Facebook
                </a>
              </li>
              <li className="footer_content__links-item">
                <FaInstagram className="footer_content__icon-instagram" />
                <a
                  href="https://www.instagram.com/calvaryenespañol/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  Instagram
                </a>
              </li>
              <li className="footer_content__links-item">
                <FaYoutube className="footer_content__icon-youtube" />
                <a
                  href="https://www.youtube.com/@calvaryenespañol"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  YouTube
                </a>
              </li>
              <li className="footer_content__links-item">
                <FaSpotify className="footer_content__icon-spotify" />
                <a
                  href="https://open.spotify.com/tu_enlace_real"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  Spotify
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer_content__bottom">
        <div className="footer_content__bottom-wrapper">
          <div className="footer_content__copyright">
            &copy; {new Date().getFullYear()} Calvary en Español.
          </div>
          <div className="footer_content__credits">
            Diseñado por Andres Hurtado.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
