import mail from "../assets/mail.jpg";
const Footer = ({ isLoading, token }) => {
  return isLoading ? (
    <main>
      <p>Chargement…</p>
    </main>
  ) : token ? (
    <footer>
      <div className="image">
        <img src={mail} alt="" />
      </div>
      <a href="mailto:zamoh@orange.fr">Me contacter</a>
    </footer>
  ) : null;
};

export default Footer;
