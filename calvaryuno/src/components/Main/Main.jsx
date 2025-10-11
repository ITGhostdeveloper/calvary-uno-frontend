import { useEffect } from "react";
import Button from "../Button/Button";
import Subtitle from "../Subtitle/Subtitle";
import { CiHeart } from "react-icons/ci";
import { RiYoutubeLine } from "react-icons/ri";
import { PiChurchDuotone } from "react-icons/pi";
import { LiaBibleSolid } from "react-icons/lia";
import { FaPray } from "react-icons/fa";
import { GiMusicalNotes } from "react-icons/gi";
import { TbPray } from "react-icons/tb";
import { LuMapPin } from "react-icons/lu";
import Title from "../Title/Title";
import SectionTitle from "../SectionTitle/SectionTitle";
import ServicesCard from "../ServicesCard/ServicesCard";
import { useNavigate, useLocation } from "react-router-dom";
import pastorsImage from "../../../images/pastores.jpeg";

function Main() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleJoinClick = () => {
    navigate("/register");
  };

  useEffect(() => {
    if (location.state?.scrollToId) {
      const section = document.getElementById(location.state.scrollToId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.state]);

  return (
    <div className="landing_page">
      <section className="main" id="main">
        <h1 className="main_title">
          Bienvenidos a Calvary en Español{" "}
          <span className="span_title">Una iglesia de Hechos</span>
        </h1>
        <Subtitle
          subtitle="Un lugar donde la Fe se fortalece, la comunidad se une y el amor de Cristo transforma vidas. Somos una iglesia de Hechos. Unete a nuestra familia espiritual."
          color="#fff"
        />
        <div className="button_group">
          <Button
            icon={<CiHeart />}
            text="Únete a nosotros"
            backgroundColor="#f26419"
            textColor="#fff"
            onClick={handleJoinClick}
          />
          <Button
            icon={<RiYoutubeLine />}
            text="Ver Servicios"
            backgroundColor="#fff"
            textColor="#000"
            onClick={() => {
              const section = document.getElementById("services");
              if (section) section.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
        <div className="main_info">
          <Title title="200+" subtitle="Miembros Activos" color="#fff" />
          <Title title="10" subtitle="Años de Ministerio" color="#fff" />
          <Title title="3" subtitle="Programas Semanales" color="#fff" />
        </div>
      </section>

      <section className="services" id="services">
        <SectionTitle title="Nuestros Servicios" />
        <Subtitle
          subtitle="Únete a nosotros cada semana para adorar, aprender y crecer juntos en la fe. ¡Nuestra familia espiritual tiene un lugar especial para ti!"
          color="#000"
        />
        <div className="services_card_container">
          <ServicesCard
            logo={<PiChurchDuotone size={40} />}
            title="Servicio Dominical"
            time="Domingos a las 2:30PM"
            description="Un tiempo de adoración, alabanza y enseñanza de la palabra de Dios."
            showNavLink={true}
          />

          <ServicesCard
            logo={<LiaBibleSolid size={40} />}
            title="Estudio Bíblico Online"
            time="Miércoles a las 8:00 PM"
            description="Profundiza en la Palabra de Dios con nosotros."
            showNavLink={true}
          />
          <ServicesCard
            logo={<FaPray size={35} />}
            title="Oración Online"
            time="Sabados de 5:00 AM - 8:00 AM"
            description="Un momento especial para buscar a Dios en oración."
            showNavLink={true}
          />
        </div>
      </section>

      <section className="events" id="events">
        <video className="events-video" autoPlay muted loop playsInline>
          <source src="/videos/calvary.mp4" type="video/mp4" />
        </video>
        <div className="events-overlay">
          <SectionTitle title="Proximos Eventos" />
          <Subtitle
            subtitle="Mantente al tanto de nuestras actividades y eventos especiales."
            color="#000"
          />
          <div className="event-cards">
            <ServicesCard
              logo={<TbPray size={40} />}
              title="Retiro de Jovenes "
              time="Sábado,13 de Septiembre De 8:00 AM a 8:00 PM"
              description="Un día dedicado a buscar la presencia de Dios en oración, adoracion y alabanza."
            />
            <ServicesCard
              logo={<GiMusicalNotes size={40} />}
              title="Noche de Alabanza"
              time="Viernes, 17 de Octubre De 7:00 PM a 10:00 PM"
              description="Una noche llena de Alabanza y Adoracion . No te la pierdas .Te Esperamos!"
            />
          </div>
        </div>
      </section>

      <section className="about_us" id="about-us">
        <div className="about_us_content">
          <SectionTitle title="Sobre Nosotros" />
          <div className="about_us_text">
            <img src={pastorsImage} alt="imagen pastores" />
            <Subtitle
              subtitle="Durante los últimos 100 años, nuestra iglesia ha sido una comunidad vibrante de creyentes adorando a Jesús, experimentando Su presencia y cumpliendo Su propósito. Creemos que cada seguidor de Jesús fue creado para florecer en comunidad, y te invitamos a que te conectes con nosotros pronto, aquí en Calvary en Español. Sin importar en que etapa de tu vida estés, te animamos a unirte a nosotros mientras avanzamos juntos en nuestro viaje colectivo de fe.
                        Somos Carlos y Natalia Mora, pastores de Calvary en Español y junto a nuestros hijos hijos, Judá y Joel queremos darles la bienvenida a esta hermosa familia.
                        Si te encuentras localizado en la región de Waterloo o en sus alrededores, te animamos a que experimentes el amor de Jesús, la Presencia del Espíritu Santo y un hermoso compartir en familia todos los Domingos a las 2:30 p.m.
                        Si estas leyendo estas palabras es porque el Señor quiere que seas parte de esta iglesia de HECHOS. No te quedes en casa, ven con toda tu familia. Tenemos un lugar especial para los niños.
                  ¡Te esperamos!"
              color="#000"
            />
          </div>
        </div>
      </section>

      <section className="location" id="contact">
        <div className="location__card">
          <ServicesCard
            logo={<LuMapPin size={40} />}
            title="Nuestra Ubicación"
            time="Domingos a las 2:30 PM"
            description="Estamos ubicados en la hermosa ciudad de Cambridge, justo en Hespeler Rd, un lugar accesible y pensado para ti y tu familia. ¡Será un placer recibirte y compartir juntos momentos especiales!"
            address="127 Hespeler Rd, Cambridge, ON N1R 3G9"
            phoneNumber="(519) 123-4567"
            email="calvaryenespañol@ministries.com"
          />
          <div className="location__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1736.3209837886668!2d-80.31923438970269!3d43.378505544099895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c77d5b009a61b%3A0x6c546567b287187d!2s127%20Hespeler%20Rd%2C%20Cambridge%2C%20ON%20N1R%203G9!5e0!3m2!1sen!2sca!4v1754329468976!5m2!1sen!2sca"
              width="600"
              height="458"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Main;
