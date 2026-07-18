import { useEffect, useRef } from "react";
import "./Services.css";

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { el.style.transitionDelay = `${delay}ms`; el.classList.add("sv-in"); } });
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="sv-animate">{children}</div>;
}

const services = [
  { icon: "🍁", title: "Visa Canadien Tourisme", desc: "Obtenez votre visa de tourisme canadien rapidement et sans stress. Notre équipe prend en charge l'intégralité du processus.", price: "Sur devis", features: ["Analyse de votre dossier", "Préparation des documents", "Suivi de la demande", "Accompagnement post-décision"] },
  { icon: "🎓", title: "Visa Étudiant Canada", desc: "Réalisez votre rêve d'étudier au Canada. Nous facilitons votre demande de permis d'études.", price: "Sur devis", features: ["Sélection de l'établissement", "Demande de permis d'études", "Lettre d'invitation", "Conseil en bourse"] },
  { icon: "💼", title: "Visa Travail Canada", desc: "Accédez au marché du travail canadien. Nous traitons vos demandes de permis de travail.", price: "Sur devis", features: ["Analyse d'admissibilité", "Permis de travail ouvert", "Permis fermé", "Suivi employeur"] },
  { icon: "👨‍👩‍👧", title: "Visa Famille", desc: "Rejoignez vos proches au Canada. Nos experts traitent les demandes de regroupement familial.", price: "Sur devis", features: ["Parrainage conjoint", "Parrainage parents", "Analyse cas complexes", "Suivi complet"] },
  { icon: "🇨🇳", title: "Visa Chine", desc: "Planifiez votre voyage en Chine en toute sérénité. Visas touristiques, affaires et étudiants.", price: "Sur devis", features: ["Visa touristique", "Visa d'affaires", "Visa d'études", "Visa transit"] },
  { icon: "🇷🇺", title: "Visa Russie", desc: "Obtenez votre visa russe facilement. Accompagnement complet pour toutes les catégories.", price: "Sur devis", features: ["Visa touristique", "Invitation officielle", "Visa d'affaires", "Visa humanitaire"] },
];

export default function Services({ setPage }) {
  return (
    <div className="services-page">
      {/* BANNER */}
      <section className="sv-banner">
        <div className="sv-banner-overlay" />
        <div className="sv-banner-content">
          <div className="sv-breadcrumb">Accueil / Services</div>
          <h1 className="sv-banner-title">Nos Services</h1>
          <p className="sv-banner-sub">Des solutions complètes pour tous vos besoins d'immigration</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="sv-intro">
        <div className="container text-center">
          <AnimatedSection>
            <div className="sv-label">Ce Que Nous Faisons</div>
            <h2 className="sv-section-title">Des Services Taillés sur Mesure</h2>
            <p className="sv-intro-text">
              Chaque parcours migratoire est unique. C'est pourquoi nous proposons une gamme complète de services personnalisés pour accompagner chaque profil, de la demande de visa jusqu'à l'installation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="sv-grid-section">
        <div className="container">
          <div className="row g-4">
            {services.map((s, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <AnimatedSection delay={i * 80}>
                  <div className="sv-card">
                    <div className="sv-card-icon">{s.icon}</div>
                    <h3 className="sv-card-title">{s.title}</h3>
                    <p className="sv-card-desc">{s.desc}</p>
                    <ul className="sv-features">
                      {s.features.map((f, j) => (
                        <li key={j}><span className="sv-check">✓</span> {f}</li>
                      ))}
                    </ul>
                    <button className="sv-btn" onClick={() => setPage("contact")}>
                      Demander ce service
                    </button>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sv-process">
        <div className="container">
          <AnimatedSection>
            <div className="sv-label">Comment Ça Marche</div>
            <h2 className="sv-section-title" style={{ color: "#fff" }}>Notre Processus en 4 Étapes</h2>
          </AnimatedSection>
          <div className="row g-4 mt-3">
            {[
              { num: "01", title: "Consultation", desc: "Prenez rendez-vous pour une consultation gratuite avec l'un de nos experts." },
              { num: "02", title: "Analyse du Dossier", desc: "Nous analysons votre situation et déterminons la meilleure stratégie." },
              { num: "03", title: "Préparation", desc: "Nous préparons et vérifions minutieusement tous vos documents." },
              { num: "04", title: "Soumission & Suivi", desc: "Nous soumettons votre dossier et assurons un suivi jusqu'à l'obtention du visa." },
            ].map((p, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <AnimatedSection delay={i * 100}>
                  <div className="sv-step">
                    <div className="sv-step-num">{p.num}</div>
                    <h4 className="sv-step-title">{p.title}</h4>
                    <p className="sv-step-desc">{p.desc}</p>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sv-cta">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="sv-cta-title">Commençons Votre Démarche Aujourd'hui</h2>
            <p className="sv-cta-sub">Consultation gratuite et sans engagement avec l'un de nos experts.</p>
            <button className="sv-cta-btn" onClick={() => setPage("contact")}>
              Prendre Rendez-vous →
            </button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
