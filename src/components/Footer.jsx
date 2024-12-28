const Footer = ({ isLoading, token }) => {
  return isLoading ? (
    <main>
      <p>Loading...</p>
    </main>
  ) : token ? (
    <footer>
      <div className="image">
        <img src="../src/assets/mail.jpg" alt="email-image" />
      </div>
      <div className="button">
        <p>
          <a href="mailto:zamoh@orange.fr" target="_blank">
            Contact me
          </a>
        </p>
      </div>
    </footer>
  ) : null;
};

export default Footer;
