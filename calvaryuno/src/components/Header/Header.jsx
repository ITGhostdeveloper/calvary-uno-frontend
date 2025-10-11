import HeaderLogo from "../../../images/calvary_logo.png";
import { IoPersonOutline } from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../Context/UserContext";
import Preloader from "../Preloader/Preloader";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout } = useUser();
  const [loading, setLoading] = useState(false);

  const handleAuthButton = async () => {
    setLoading(true);

    if (currentUser) {
      await logout();
      setTimeout(() => {
        setLoading(false);
        navigate("/");
      }, 1500);
    } else {
      setTimeout(() => {
        setLoading(false);
        navigate("/login");
      }, 1000);
    }
  };

  const handleScrollOrNavigate = (id) => {
    if (location.pathname === "/") {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollToId: id } });
    }
  };

  const handleGoToBible = () => {
    navigate("/bible");
  };

  return (
    <>
      {loading && <Preloader />}
      <header className="header">
        <div className="header_container">
          <img className="header_logo" src={HeaderLogo} alt="Calvary Logo" />
          <p className="header_text">Calvary en Español</p>
        </div>

        <nav className="header_nav">
          <ul className="header_nav_list">
            <li>
              <a
                href="/"
                onClick={() =>
                  location.pathname === "/" && handleScrollOrNavigate("main")
                }
              >
                Inicio
              </a>
            </li>
            <li>
              <a onClick={() => handleScrollOrNavigate("services")}>
                Servicios
              </a>
            </li>
            <li>
              <a onClick={() => handleScrollOrNavigate("events")}>Eventos</a>
            </li>
            <li>
              <a onClick={() => handleScrollOrNavigate("about-us")}>
                Sobre Nosotros
              </a>
            </li>
            <li>
              <a onClick={() => handleScrollOrNavigate("contact")}>Contacto</a>
            </li>
            {currentUser && location.pathname === "/" && (
              <li>
                <a onClick={handleGoToBible} className="header_nav_bible">
                  Ir a Biblia
                </a>
              </li>
            )}
          </ul>
        </nav>

        <button className="header_button" onClick={handleAuthButton}>
          <IoPersonOutline style={{ marginRight: "0.5rem" }} />
          {currentUser ? "Cerrar Sesión" : "Iniciar Sesión"}
        </button>
      </header>
    </>
  );
}

export default Header;
