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
      <div className="card__logo">{logo}</div>
      <CardTitle>{title}</CardTitle>
      <p className="card__time">{time}</p>
      <p className="card__description">{description}</p>
      <p className="card__address">{address}</p>
      <p className="card__phone">{phoneNumber}</p>
      <p className="card__email">{email}</p>
      {showNavLink && <NavLink />}
    </Card>
  );
}

export default ServicesCard;
