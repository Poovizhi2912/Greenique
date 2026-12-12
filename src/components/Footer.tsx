import {
  CallIcon,
  EmailIcon,
  LocationIcon,

} from "../assets/icons/Icons";

export default function Footer() {

  return (
    <div className="footer-wrapper">
      <div className="detail-container">
        <div className="title">Greenique</div>
        <div className="location-container">
          <div className="location-icon">
            <LocationIcon />
          </div>
          <div className="loction">
            70 West Buckingham Ave. Farmingdale, NY 11735
          </div>
        </div>
        <div className="contact-container">
          <div className="mail-icon">
            <EmailIcon />
          </div>
          <div className="contact">contact@greenique.com</div>
        </div>
        <div className="number-container">
          <div className="number-icon">
            <CallIcon />
          </div>
          <div className="number">+88 01911 717 490</div>
        </div>
      </div>
    </div>
  );
}
