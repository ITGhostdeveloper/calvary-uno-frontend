import HeaderLogo from "../../../images/calvary_logo.png";
import { IoPersonOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../Context/UserContext";

function Header() {
  const navigate = useNavigate();
  const { currentUser, logout } = useUser();
  const [loading, setLoading] = useState(false);

  const handleAuthButton = async () => {
    setLoading(true);

    if (currentUser) {
      await logout();
      setLoading(false);
      navigate("/");
    } else {
      setLoading(false);
      navigate("/login");
    }
  };

  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) return <div className="circle-preloader"></div>;

  return (
    <header className="header">
      <div className="header_container">
        <img className="header_logo" src={HeaderLogo} alt="Calvary Logo" />
        <p className="header_text">Calvary en Español</p>
      </div>

      <nav className="header_nav">
        <ul className="header_nav_list">
          <li>
            <a href="/">Inicio</a>
          </li>
          <li>
            <a href="#" onClick={() => handleScrollTo("services")}>
              Servicios
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleScrollTo("events")}>
              Eventos
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleScrollTo("about-us")}>
              Sobre Nosotros
            </a>
          </li>
          <li>
            <a href="#" onClick={() => handleScrollTo("contact")}>
              Contacto
            </a>
          </li>
        </ul>
      </nav>

      <button className="header_button" onClick={handleAuthButton}>
        <IoPersonOutline style={{ marginRight: "0.5rem" }} />
        {currentUser ? "Cerrar Sesión" : "Iniciar Sesión"}
      </button>
    </header>
  );
}

export default Header;
