import mail from "../assets/mail.jpg";
const Footer = ({ isLoading, token }) => {
  return isLoading ? (
    <main>
      <p>Loading...</p>
    </main>
  ) : token ? (
    <footer>
      <div className="image">
        <img src={mail} alt="email-image" />
      </div>
      <div className="button">
        <p>
          <a href="mailto:zamoh@orange.fr" target="_blank">
            Contact us
          </a>
        </p>
      </div>
    </footer>
  ) : null;
};

export default Footer;
