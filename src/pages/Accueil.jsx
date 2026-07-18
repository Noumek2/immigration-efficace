import { useEffect, useRef } from "react";
import "./Accueil.css";

const testimonials = [
  { name: "Sophie Mballa", text: "Grâce à Immigration Efficace Canada, j'ai obtenu mon visa en un temps record. Service impeccable et suivi personnalisé.", stars: 5, country: "Cameroun → Canada" },
  { name: "Jean-Pierre Kouam", text: "Une équipe professionnelle et à l'écoute. Mon dossier complexe a été traité avec soin. Je recommande vivement !", stars: 5, country: "Cameroun → Canada" },
  { name: "Armelle Talla", text: "Processus rapide, transparent et efficace. J'ai eu mon visa Canadian en moins de 3 semaines. Merci !", stars: 5, country: "Cameroun → Canada" },
];

const destinations = [
  {
    name: "Chine",
    flag: "🇨🇳",
    img: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&q=80",
    desc: "Découvrez la richesse culturelle et les opportunités économiques immenses de la Chine. Visas touristiques, d'affaires et d'études disponibles."
  },
  {
    name: "Russie",
    flag: "🇷🇺",
    img: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=600&q=80",
    desc: "Explorez les merveilles architecturales et l'histoire fascinante de la Russie. Accompagnement complet pour vos démarches de visa."
  },
];

function useIntersect(options) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add("in-view"); } });
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { el.style.transitionDelay = `${delay}ms`; el.classList.add("in-view"); }
      });
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`animate-up ${className}`}>{children}</div>;
}

export default function Accueil({ setPage }) {
  return (
    <div className="accueil-page">
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg-overlay" />
        <div className="hero-content container">
          <div className="hero-badge">🍁 Spécialiste Visa Canadien</div>
          <h1 className="hero-title">
            Votre Avenir au Canada<br />
            <span className="hero-title-accent">Commence Ici</span>
          </h1>
          <p className="hero-subtitle">
            Immigration Efficace Canada vous accompagne dans chaque étape de votre parcours migratoire avec expertise, rigueur et bienveillance.
          </p>
          <div className="hero-actions">
            <button className="btn-primary-hero" onClick={() => setPage("apropos")}>
              En Savoir Plus <span className="btn-arrow">→</span>
            </button>
            <button className="btn-secondary-hero" onClick={() => setPage("contact")}>
              Consultation Gratuite
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">500+</span><span className="stat-label">Visas obtenus</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">98%</span><span className="stat-label">Taux de succès</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">5★</span><span className="stat-label">Satisfaction client</span></div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>↓</span>
        </div>
      </section>

      {/* INFOS CARDS */}
      <section className="info-section">
        <div className="container">
          <AnimatedSection><h2 className="section-title">Nos Coordonnées & Présence</h2></AnimatedSection>
          <div className="row g-4 mt-2">
            {[
              { icon: "📞", title: "Téléphone", val: "+237 696 843 760", sub: "Disponible 7j/7" },
              { icon: "🎯", title: "Spécialité", val: "Visa Canadien", sub: "Acquisition simplifiée" },
              { icon: "🎵", title: "TikTok", val: "@immigration.effic0", sub: "Suivez-nous", link: "https://www.tiktok.com/@immigration.effic0" },
              { icon: "🌍", title: "Couverture", val: "Internationale", sub: "Service mondial" },
            ].map((c, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <AnimatedSection delay={i * 100}>
                  <div className="info-card">
                    <div className="info-card-icon">{c.icon}</div>
                    <div className="info-card-title">{c.title}</div>
                    {c.link
                      ? <a href={c.link} target="_blank" rel="noreferrer" className="info-card-val link">{c.val}</a>
                      : <div className="info-card-val">{c.val}</div>
                    }
                    <div className="info-card-sub">{c.sub}</div>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-label">Nos Meilleures Destinations</div>
            <h2 className="section-title">Explorez le Monde avec Nous</h2>
            <p className="section-sub">Au-delà du Canada, nous facilitons vos voyages vers les destinations les plus prisées.</p>
          </AnimatedSection>
          <div className="row g-4 mt-3">
            {destinations.map((d, i) => (
              <div className="col-md-6" key={i}>
                <AnimatedSection delay={i * 120}>
                  <div className="dest-card">
                    <div className="dest-img-wrap">
                      <img src={d.img} alt={d.name} className="dest-img" />
                      <div className="dest-overlay" />
                      <div className="dest-flag">{d.flag}</div>
                    </div>
                    <div className="dest-body">
                      <h3 className="dest-name">{d.name}</h3>
                      <p className="dest-desc">{d.desc}</p>
                      <button className="dest-btn" onClick={() => setPage("services")}>
                        Voir les visas →
                      </button>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-label">Pourquoi Nous Choisir</div>
            <h2 className="section-title white">L'Excellence au Service de Votre Avenir</h2>
          </AnimatedSection>
          <div className="row g-4 mt-3">
            {[
              { icon: "⚡", title: "Rapidité", desc: "Traitement accéléré de vos dossiers pour des résultats dans les meilleurs délais." },
              { icon: "🔒", title: "Fiabilité", desc: "98% de taux de succès. Vos documents sont entre les mains d'experts certifiés." },
              { icon: "💬", title: "Suivi Personnalisé", desc: "Un conseiller dédié vous accompagne de A à Z tout au long de votre processus." },
              { icon: "💡", title: "Expertise", desc: "Des années d'expérience dans les procédures d'immigration canadiennes et internationales." },
            ].map((w, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <AnimatedSection delay={i * 100}>
                  <div className="why-card">
                    <div className="why-icon">{w.icon}</div>
                    <h4 className="why-title">{w.title}</h4>
                    <p className="why-desc">{w.desc}</p>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-label">Témoignages</div>
            <h2 className="section-title">Ce Que Disent Nos Clients</h2>
          </AnimatedSection>
          <div className="row g-4 mt-3">
            {testimonials.map((t, i) => (
              <div className="col-md-4" key={i}>
                <AnimatedSection delay={i * 100}>
                  <div className="testi-card">
                    <div className="testi-stars">{"★".repeat(t.stars)}</div>
                    <p className="testi-text">"{t.text}"</p>
                    <div className="testi-author">
                      <div className="testi-avatar">{t.name[0]}</div>
                      <div>
                        <div className="testi-name">{t.name}</div>
                        <div className="testi-country">{t.country}</div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="cta-title">Prêt à Commencer Votre Voyage ?</h2>
            <p className="cta-sub">Obtenez une consultation gratuite avec l'un de nos experts en immigration.</p>
            <button className="btn-primary-hero" onClick={() => setPage("contact")}>
              Contactez-nous Maintenant →
            </button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
