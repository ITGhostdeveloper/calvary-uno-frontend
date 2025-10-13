import SectionTitle from "../SectionTitle/SectionTitle";
import Subtitle from "../Subtitle/Subtitle";
import { IoMdPerson } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { IoIosPeople } from "react-icons/io";
import { TbLockPassword } from "react-icons/tb";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../../utils/AuthApi.js"; 

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    telefono: "",
    ministry: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    try {
      const displayName = `${form.firstName} ${form.lastName}`;
      await registerUser(form.email, form.password, displayName);

      setShowModal(true);
      setTimeout(() => {
        setShowModal(false);
        setLoading(false);
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error(err);
      setError("Error al registrarse. Intenta de nuevo.");
      setLoading(false);
    }
  };

  if (loading) return <div className="circle-preloader"></div>;

  return (
    <div className="register">
      <SectionTitle title="Únete a Nuestra Comunidad" />
      <Subtitle subtitle="Conecta con tu familia espiritual, al registrarte aceptas formar parte de nuestra comunidad cristiana y participar activamente en la vida de la iglesia." />

      <form className="register__form" onSubmit={handleSubmit}>
        <div className="register__menu">
          <button
            type="button"
            className="register__menu_signin"
            onClick={() => navigate("/login")}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            className="register__menu_register"
            onClick={() => navigate("/register")}
          >
            Registrarse
          </button>
        </div>

        <div className="register__row">
          <div className="register__field">
            <label className="register__label" htmlFor="first-name">
              Nombre
            </label>
            <div className="register__input-wrapper">
              <IoMdPerson className="register__input-icon" />
              <input
                type="text"
                id="first-name"
                name="firstName"
                className="register__input"
                placeholder="Nombre"
                autoComplete="given-name"
                required
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="register__field">
            <label className="register__label" htmlFor="last-name">
              Apellido
            </label>
            <div className="register__input-wrapper">
              <IoMdPerson className="register__input-icon" />
              <input
                type="text"
                id="last-name"
                name="lastName"
                className="register__input"
                placeholder="Apellido"
                autoComplete="family-name"
                required
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="register__field register__input-fields">
          <label className="register__label" htmlFor="email">
            Correo Electrónico
          </label>
          <div className="register__input-wrapper">
            <MdOutlineEmail className="register__input-icon" />
            <input
              type="email"
              id="email"
              name="email"
              className="register__input"
              placeholder="ejemplo@correo.com"
              autoComplete="email"
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="register__field register__input-fields">
          <label className="register__label" htmlFor="telefono">
            Teléfono
          </label>
          <div className="register__input-wrapper">
            <IoPhonePortraitOutline className="register__input-icon" />
            <input
              type="tel"
              id="telefono"
              name="telefono"
              className="register__input"
              placeholder="(519)-123-4567"
              autoComplete="tel"
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="register__field register__input-fields">
          <label className="register__label" htmlFor="ministry">
            Ministerio de interés
          </label>
          <div className="register__input-wrapper">
            <IoIosPeople size={25} className="register__input-icon" />
            <select
              id="ministry"
              name="ministry"
              className="register__input register__select"
              required
              onChange={handleChange}
            >
              <option value="">Selecciona un ministerio</option>
              <option value="adoracion">Adoración</option>
              <option value="bienvenida">Bienvenida</option>
              <option value="niños">Niños</option>
              <option value="juventud">Juventud</option>
              <option value="multimedia">Multimedia</option>
              <option value="oracion">Oración</option>
            </select>
          </div>
        </div>

        <div className="register__field register__input-fields">
          <label className="register__label" htmlFor="password">
            Contraseña
          </label>
          <div className="register__input-wrapper">
            <TbLockPassword className="register__input-icon" />
            <input
              type="password"
              id="password"
              name="password"
              className="register__input"
              placeholder="••••••••"
              autoComplete="new-password"
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="register__field register__input-fields">
          <label className="register__label" htmlFor="confirmation">
            Confirmar Contraseña
          </label>
          <div className="register__input-wrapper">
            <TbLockPassword className="register__input-icon" />
            <input
              type="password"
              id="confirmation"
              name="confirmPassword"
              className="register__input"
              placeholder="••••••••"
              autoComplete="new-password"
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <Button
          type="submit"
          width={300}
          text="Crear cuenta"
          backgroundColor="#f26419"
          textColor="#fff"
        />
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>¡Muchas gracias por registrarte!</h2>
            <p>Ahora puedes iniciar sesión</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;
