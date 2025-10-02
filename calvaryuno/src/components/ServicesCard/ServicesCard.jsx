import Card from "../Card/Card";
import CardTitle from "../CardTitle/CardTitle";
import NavLink from "../NavLink/NavLink";


function ServicesCard({
  logo,
  title,
  time,
  description,
  address,
  phoneNumber,
  email,
  showNavLink
}) {
  return (
    <Card>
      <div className="services_card__logo">{logo}</div>
      <CardTitle>{title}</CardTitle>
      <p className="services_card__time">{time}</p>
      <p className="services_card__description">{description}</p>
      <p className="services_card__address">{address}</p>
      <p className="services_card__phone">{phoneNumber}</p>
      <p className="services_card__email">{email}</p>
      {showNavLink && <NavLink />}
    </Card>
  );
}

export default ServicesCard;
