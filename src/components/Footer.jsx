import "./Footer.css";

export default function Footer({ setPage }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="footer-logo-block">
                <span className="footer-logo-lib">Liberté</span>
                <span className="footer-logo-service"> Service</span>
              </div>
              <p className="footer-tagline-full">Immigration Efficace Canada</p>
              <p className="footer-about">
                Votre partenaire de confiance pour une immigration canadienne réussie. Expertise, rigueur et bienveillance au service de votre avenir.
              </p>
              <a href="https://www.tiktok.com/@immigration.effic0" target="_blank" rel="noreferrer" className="footer-tiktok">
                🎵 @immigration.effic0
              </a>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <h5 className="footer-heading">Navigation</h5>
              <ul className="footer-links">
                {[["accueil","Accueil"],["apropos","À Propos"],["services","Services"],["contact","Contact"]].map(([id,label]) => (
                  <li key={id}><button className="footer-link-btn" onClick={() => setPage(id)}>{label}</button></li>
                ))}
              </ul>
            </div>
            <div className="col-lg-3 col-md-4 col-6">
              <h5 className="footer-heading">Nos Services</h5>
              <ul className="footer-links">
                {["Visa Canadien","Visa Étudiant","Visa Travail","Visa Famille","Visa Chine","Visa Russie"].map(s => (
                  <li key={s}><button className="footer-link-btn" onClick={() => setPage("services")}>{s}</button></li>
                ))}
              </ul>
            </div>
            <div className="col-lg-3 col-md-4">
              <h5 className="footer-heading">Contact</h5>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <span>📞</span>
                  <a href="tel:+237696843760" className="footer-contact-link">+237 696 843 760</a>
                </div>
                <div className="footer-contact-item">
                  <span>🎵</span>
                  <a href="https://www.tiktok.com/@immigration.effic0" target="_blank" rel="noreferrer" className="footer-contact-link">@immigration.effic0</a>
                </div>
                <div className="footer-contact-item">
                  <span>⏰</span>
                  <span className="footer-contact-txt">7j/7 · 8h – 20h</span>
                </div>
              </div>
              <button className="footer-cta" onClick={() => setPage("contact")}>
                Consultation Gratuite
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {year} Immigration Efficace Canada — Liberté Service. Tous droits réservés.</span>
          <span className="footer-bottom-right">🍁 Canada · 🇨🇲 Cameroun</span>
        </div>
      </div>
    </footer>
  );
}
