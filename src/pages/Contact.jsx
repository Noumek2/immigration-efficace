import { useState, useEffect, useRef } from "react";
import "./Contact.css";

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { el.style.transitionDelay = `${delay}ms`; el.classList.add("ct-in"); } });
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="ct-animate">{children}</div>;
}

export default function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", sujet: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ nom: "", email: "", telephone: "", sujet: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* BANNER */}
      <section className="ct-banner">
        <div className="ct-banner-overlay" />
        <div className="ct-banner-content">
          <div className="ct-breadcrumb">Accueil / Contact</div>
          <h1 className="ct-banner-title">Contactez-Nous</h1>
          <p className="ct-banner-sub">Notre équipe est disponible pour répondre à toutes vos questions</p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="ct-main">
        <div className="container">
          <div className="row g-5">
            {/* INFO */}
            <div className="col-lg-5">
              <AnimatedSection>
                <div className="ct-label">Nos Coordonnées</div>
                <h2 className="ct-section-title">Parlons de Votre Projet</h2>
                <p className="ct-desc">Que vous ayez une question sur nos services ou souhaitiez démarrer votre dossier, notre équipe est prête à vous accompagner.</p>
              </AnimatedSection>

              <div className="ct-info-list">
                {[
                  { icon: "📞", label: "Téléphone", val: "+237 696 843 760", link: "tel:+237696843760" },
                  { icon: "🎵", label: "TikTok", val: "@immigration.effic0", link: "https://www.tiktok.com/@immigration.effic0" },
                  { icon: "⏰", label: "Disponibilité", val: "7 jours / 7 · 8h – 20h", link: null },
                  { icon: "🌍", label: "Service", val: "International · Afrique & Europe", link: null },
                ].map((c, i) => (
                  <AnimatedSection key={i} delay={i * 80}>
                    <div className="ct-info-item">
                      <div className="ct-info-icon">{c.icon}</div>
                      <div>
                        <div className="ct-info-label">{c.label}</div>
                        {c.link
                          ? <a href={c.link} target="_blank" rel="noreferrer" className="ct-info-val link">{c.val}</a>
                          : <div className="ct-info-val">{c.val}</div>
                        }
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection delay={200}>
                <div className="ct-social-card">
                  <p className="ct-social-text">Suivez-nous sur TikTok pour des conseils et actualités sur l'immigration canadienne.</p>
                  <a href="https://www.tiktok.com/@immigration.effic0" target="_blank" rel="noreferrer" className="ct-tiktok-btn">
                    🎵 Suivre sur TikTok
                  </a>
                </div>
              </AnimatedSection>
            </div>

            {/* FORM */}
            <div className="col-lg-7">
              <AnimatedSection delay={100}>
                <div className="ct-form-card">
                  <h3 className="ct-form-title">Envoyez-Nous un Message</h3>
                  {sent && (
                    <div className="ct-success">
                      ✅ Votre message a été envoyé avec succès ! Nous vous répondrons dans les 24h.
                    </div>
                  )}
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="ct-label-input">Nom complet *</label>
                        <input className="ct-input" name="nom" value={form.nom} onChange={handleChange} placeholder="Votre nom" required />
                      </div>
                      <div className="col-md-6">
                        <label className="ct-label-input">Email *</label>
                        <input className="ct-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="votre@email.com" required />
                      </div>
                      <div className="col-md-6">
                        <label className="ct-label-input">Téléphone</label>
                        <input className="ct-input" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+237 XXX XXX XXX" />
                      </div>
                      <div className="col-md-6">
                        <label className="ct-label-input">Sujet *</label>
                        <select className="ct-input" name="sujet" value={form.sujet} onChange={handleChange} required>
                          <option value="">Choisir un sujet</option>
                          <option>Visa Canadien Tourisme</option>
                          <option>Visa Étudiant Canada</option>
                          <option>Visa Travail Canada</option>
                          <option>Visa Famille</option>
                          <option>Visa Chine</option>
                          <option>Visa Russie</option>
                          <option>Autre</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="ct-label-input">Message *</label>
                        <textarea className="ct-input ct-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Décrivez votre situation et vos besoins..." required />
                      </div>
                      <div className="col-12">
                        <button className="ct-submit-btn" type="submit">
                          Envoyer le Message →
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ct-faq">
        <div className="container">
          <AnimatedSection>
            <div className="ct-label">Questions Fréquentes</div>
            <h2 className="ct-section-title">Vous Avez des Questions ?</h2>
          </AnimatedSection>
          <div className="row g-4 mt-2">
            {[
              { q: "Combien de temps faut-il pour obtenir un visa canadien ?", r: "Le délai varie selon le type de visa et votre profil. En moyenne, nos clients obtiennent leur visa en 3 à 6 semaines grâce à notre expertise." },
              { q: "Quels documents dois-je préparer ?", r: "Les documents varient selon le visa demandé. Lors de votre consultation gratuite, nous vous fournirons une liste personnalisée et complète." },
              { q: "Proposez-vous une consultation gratuite ?", r: "Oui ! Nous offrons une première consultation gratuite pour analyser votre situation et vous orienter vers la meilleure solution." },
              { q: "Quel est votre taux de succès ?", r: "Notre taux de succès est de 98%, ce qui nous place parmi les meilleures agences d'immigration de la région." },
            ].map((f, i) => (
              <div className="col-md-6" key={i}>
                <AnimatedSection delay={i * 80}>
                  <div className="ct-faq-card">
                    <h5 className="ct-faq-q">❓ {f.q}</h5>
                    <p className="ct-faq-r">{f.r}</p>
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
