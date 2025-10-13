import SectionTitle from "../SectionTitle/SectionTitle";
import Subtitle from "../Subtitle/Subtitle";
import { MdOutlineEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../../utils/AuthApi";
import { useUser } from "../Context/UserContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await loginUser(form.email, form.password);

      setUserName(user.name);
      setShowModal(true);

      login(user);

      if (user.token) {
        const expireTime = Date.now() + 3600 * 1000; // 1 hora
        sessionStorage.setItem(
          "authToken",
          JSON.stringify({ token: user.token, expireTime })
        );
      }

      setShowModal(false);
      setLoading(false);
      navigate("/bible");
    } catch (err) {
      setError("Usuario o contraseña incorrectos");
      console.error(err);
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="preloader">
        <div className="circle"></div>
      </div>
    );

  return (
    <div className="login">
      <SectionTitle title="Iniciar Sesión" />
      <Subtitle subtitle="Ingresa con tu correo y contraseña para acceder a la comunidad." />

      <form className="login__form" onSubmit={handleSubmit}>
        <div className="login__menu">
          <button
            type="button"
            className="login__menu_signin"
            onClick={() => navigate("/login")}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            className="login__menu_register"
            onClick={() => navigate("/register")}
          >
            Registrarse
          </button>
        </div>

        <div className="login__field login__input-fields">
          <label className="login__label" htmlFor="email">
            Correo Electrónico
          </label>
          <div className="login__input-wrapper">
            <MdOutlineEmail className="login__input-icon" />
            <input
              type="email"
              id="email"
              name="email"
              className="login__input"
              placeholder="ejemplo@correo.com"
              autoComplete="email"
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="login__field login__input-fields">
          <label className="login__label" htmlFor="password">
            Contraseña
          </label>
          <div className="login__input-wrapper">
            <TbLockPassword className="login__input-icon" />
            <input
              type="password"
              id="password"
              name="password"
              className="login__input"
              placeholder="••••••••"
              autoComplete="current-password"
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <Button
          type="submit"
          width={300}
          text="Iniciar Sesión"
          backgroundColor="#f26419"
          textColor="#fff"
        />
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Bienvenido de nuevo, {userName}</h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
