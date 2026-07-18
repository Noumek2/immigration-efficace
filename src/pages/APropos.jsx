import { useEffect, useRef } from "react";
import "./APropos.css";

function AnimatedSection({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { el.style.transitionDelay = `${delay}ms`; el.classList.add("in-view"); }
      });
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`ap-animate ${className}`}>{children}</div>;
}

const team = [
  { name: "Dr. Amara Nkosi", role: "Directrice Générale", initials: "AN", color: "#0a2463" },
  { name: "Marc-Antoine Lévy", role: "Conseiller Senior", initials: "ML", color: "#d62828" },
  { name: "Fatima Ouedraogo", role: "Experte Dossiers", initials: "FO", color: "#1e4fc2" },
];

const milestones = [
  { year: "2018", title: "Fondation", desc: "Création d'Immigration Efficace Canada avec une vision claire: simplifier l'immigration pour tous." },
  { year: "2020", title: "Expansion", desc: "Extension de nos services à l'international et ouverture de nouveaux partenariats stratégiques." },
  { year: "2022", title: "500+ Visas", desc: "Franchissement du cap des 500 visas obtenus avec un taux de succès record de 98%." },
  { year: "2024", title: "Leader Régional", desc: "Reconnaissance comme agence de référence en matière d'immigration canadienne en Afrique centrale." },
];

const testimonials = [
  { name: "Christine Awona", text: "L'équipe est d'une professionnalisme exemplaire. Mon visa a été obtenu en 3 semaines seulement !", stars: 5 },
  { name: "Bernard Tchinda", text: "Service de qualité supérieure, disponibilité constante, et résultats garantis. Je recommande !", stars: 5 },
  { name: "Laure Messi", text: "Processus clair et transparent. J'ai été informée à chaque étape. Merci infiniment !", stars: 5 },
];

export default function APropos() {
  return (
    <div className="apropos-page">
      {/* BANNER */}
      <section className="ap-banner">
        <div className="ap-banner-overlay" />
        <div className="ap-banner-content">
          <div className="ap-breadcrumb">Accueil / À Propos</div>
          <h1 className="ap-banner-title">À Propos de Nous</h1>
          <p className="ap-banner-sub">Votre partenaire de confiance pour une immigration réussie</p>
        </div>
      </section>

      {/* HISTORY */}
      <section className="ap-history">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <AnimatedSection>
                <div className="ap-label">Notre Histoire</div>
                <h2 className="ap-section-title">Une Agence Née d'une Passion pour l'Humain</h2>
                <p className="ap-text">
                  Fondée en 2018, <strong>Immigration Efficace Canada</strong> est née d'une conviction profonde : chaque personne mérite d'avoir accès à des opportunités sans frontières. Face aux complexités du système d'immigration canadien, notre fondatrice a décidé de créer une agence qui place l'être humain au cœur de chaque démarche.
                </p>
                <p className="ap-text">
                  Depuis nos débuts, nous avons accompagné des centaines de familles, d'étudiants et de professionnels dans leur parcours migratoire. Notre approche combine rigueur administrative, empathie et expertise pour garantir les meilleurs résultats possible.
                </p>
                <p className="ap-text">
                  Aujourd'hui, Immigration Efficace Canada est reconnue comme une référence en matière d'acquisition de visa canadien, avec un taux de succès inégalé de 98%.
                </p>
              </AnimatedSection>
            </div>
            <div className="col-lg-6">
              <AnimatedSection delay={150}>
                <div className="ap-img-card">
                  <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&q=80" alt="Notre équipe" className="ap-history-img" />
                  <div className="ap-img-badge">
                    <span className="ap-img-badge-num">98%</span>
                    <span className="ap-img-badge-txt">Taux de succès</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="ap-milestones">
        <div className="container">
          <AnimatedSection>
            <div className="ap-label">Notre Parcours</div>
            <h2 className="ap-section-title">Les Étapes Clés de Notre Histoire</h2>
          </AnimatedSection>
          <div className="ap-timeline">
            {milestones.map((m, i) => (
              <AnimatedSection key={i} delay={i * 120}>
                <div className={`ap-timeline-item ${i % 2 === 0 ? "left" : "right"}`}>
                  <div className="ap-timeline-year">{m.year}</div>
                  <div className="ap-timeline-dot" />
                  <div className="ap-timeline-card">
                    <h4 className="ap-timeline-title">{m.title}</h4>
                    <p className="ap-timeline-desc">{m.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
            <div className="ap-timeline-line" />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="ap-why">
        <div className="container">
          <AnimatedSection>
            <div className="ap-label">Nos Atouts</div>
            <h2 className="ap-section-title">Pourquoi Nous Choisir ?</h2>
            <p className="ap-text" style={{ maxWidth: 600 }}>Nous combinons expertise, technologie et humanité pour vous offrir le meilleur service d'immigration disponible.</p>
          </AnimatedSection>
          <div className="row g-4 mt-3">
            {[
              { icon: "🏆", num: "500+", label: "Visas obtenus", desc: "Dossiers traités avec succès depuis notre création." },
              { icon: "⚡", num: "3 sem.", label: "Délai moyen", desc: "Traitement rapide et efficace de vos demandes de visa." },
              { icon: "🎯", num: "98%", label: "Taux de succès", desc: "Le meilleur taux de la région, une fierté pour notre équipe." },
              { icon: "🌍", num: "15+", label: "Nationalités", desc: "Nous accompagnons des clients de partout en Afrique et au-delà." },
              { icon: "📋", num: "100%", label: "Dossiers complets", desc: "Vérification rigoureuse de chaque document avant soumission." },
              { icon: "💬", num: "24/7", label: "Support client", desc: "Disponibles pour répondre à toutes vos questions à tout moment." },
            ].map((w, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <AnimatedSection delay={i * 80}>
                  <div className="ap-why-card">
                    <div className="ap-why-icon">{w.icon}</div>
                    <div className="ap-why-num">{w.num}</div>
                    <div className="ap-why-label">{w.label}</div>
                    <p className="ap-why-desc">{w.desc}</p>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="ap-team">
        <div className="container">
          <AnimatedSection>
            <div className="ap-label">Notre Équipe</div>
            <h2 className="ap-section-title">Des Experts à Votre Service</h2>
          </AnimatedSection>
          <div className="row g-4 mt-3 justify-content-center">
            {team.map((t, i) => (
              <div className="col-md-4 col-sm-6" key={i}>
                <AnimatedSection delay={i * 100}>
                  <div className="ap-team-card">
                    <div className="ap-team-avatar" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}aa)` }}>
                      {t.initials}
                    </div>
                    <h4 className="ap-team-name">{t.name}</h4>
                    <p className="ap-team-role">{t.role}</p>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="ap-testimonials">
        <div className="container">
          <AnimatedSection>
            <div className="ap-label white-label">Témoignages</div>
            <h2 className="ap-section-title" style={{ color: "#fff" }}>La Parole à Nos Clients</h2>
          </AnimatedSection>
          <div className="row g-4 mt-3">
            {testimonials.map((t, i) => (
              <div className="col-md-4" key={i}>
                <AnimatedSection delay={i * 100}>
                  <div className="ap-testi-card">
                    <div className="ap-testi-stars">{"★".repeat(t.stars)}</div>
                    <p className="ap-testi-text">"{t.text}"</p>
                    <div className="ap-testi-name">{t.name}</div>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
