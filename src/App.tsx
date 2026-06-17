import { Phone, Menu, X, Home, Wind, Layers, CheckCircle, Star, MapPin, Clock, Leaf, Award } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-wrapper">
      <style>{`
        :root {
          --bg-dark: #0D1117;
          --bg-dark-alt: #161C24;
          --bg-light: #F8F6F2;
          --bg-white: #FFFFFF;
          --text-dark: #0D1117;
          --text-light: #F8F6F2;
          --text-muted-dark: #8B949E;
          --text-muted-light: #6B6560;
          --gold: #C9A96E;
          --gold-light: #E8D5A8;
          --gold-dark: #A07840;
          --copper: #B8763A;
          --border-gold: rgba(201, 169, 110, 0.25);
          --border-light: rgba(0,0,0,0.08);
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; background: var(--bg-dark); }

        .site-wrapper { overflow-x: hidden; }

        /* NAVBAR */
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: rgba(13,17,23,0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-gold);
        }
        .navbar-inner {
          max-width: 1280px; margin: 0 auto;
          padding: 0 32px;
          height: 72px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .navbar-logo {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 700;
          color: var(--text-light);
          letter-spacing: 0.04em;
          display: flex; align-items: center; gap: 8px;
          text-decoration: none;
        }
        .navbar-logo span { color: var(--gold); }
        .navbar-logo-dot {
          width: 6px; height: 6px;
          background: var(--gold);
          border-radius: 50%;
          display: inline-block;
          margin-bottom: 2px;
        }
        .navbar-links {
          display: flex; align-items: center; gap: 40px;
          list-style: none;
        }
        .navbar-links a {
          color: var(--text-muted-dark);
          text-decoration: none;
          font-size: 14px; font-weight: 400;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          transition: color 0.2s;
        }
        .navbar-links a:hover { color: var(--gold); }
        .navbar-phone {
          display: flex; align-items: center; gap: 8px;
          color: var(--gold);
          font-weight: 600; font-size: 15px;
          letter-spacing: 0.02em;
          text-decoration: none;
          padding: 10px 20px;
          border: 1px solid var(--gold);
          background: transparent;
          transition: background 0.2s, color 0.2s;
        }
        .navbar-phone:hover {
          background: var(--gold);
          color: var(--bg-dark);
        }
        .navbar-menu-btn {
          display: none;
          background: none; border: none;
          color: var(--text-light); cursor: pointer;
          padding: 8px;
        }
        .mobile-menu {
          display: none;
          position: fixed; top: 72px; left: 0; right: 0;
          background: var(--bg-dark-alt);
          border-bottom: 1px solid var(--border-gold);
          padding: 24px 32px;
          z-index: 99;
          flex-direction: column; gap: 24px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          color: var(--text-light); text-decoration: none;
          font-size: 16px; font-weight: 400;
          letter-spacing: 0.06em; text-transform: uppercase;
        }
        .mobile-menu .navbar-phone {
          display: inline-flex; width: fit-content;
        }
        @media (max-width: 768px) {
          .navbar-links { display: none; }
          .navbar-phone.desktop-only { display: none; }
          .navbar-menu-btn { display: block; }
        }

        /* HERO */
        .hero {
          position: relative; min-height: 100vh;
          display: flex; align-items: center;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0;
          background-image: url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=85');
          background-size: cover; background-position: center;
          filter: brightness(0.35);
        }
        .hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(13,17,23,0.7) 0%, rgba(13,17,23,0.4) 60%, rgba(201,169,110,0.08) 100%);
        }
        .hero-content {
          position: relative; z-index: 2;
          max-width: 1280px; margin: 0 auto;
          padding: 120px 32px 80px;
          width: 100%;
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          color: var(--gold);
          font-size: 12px; font-weight: 500;
          letter-spacing: 0.18em; text-transform: uppercase;
          margin-bottom: 28px;
        }
        .hero-eyebrow::before {
          content: ''; display: block;
          width: 32px; height: 1px;
          background: var(--gold);
        }
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 7vw, 80px);
          line-height: 1.1; font-weight: 700;
          color: var(--text-light);
          max-width: 780px;
          margin-bottom: 24px;
          letter-spacing: -0.01em;
        }
        .hero-title .accent { color: var(--gold); }
        .hero-title .thin { font-weight: 400; font-style: italic; }
        .hero-sub {
          font-size: 18px; font-weight: 300;
          color: rgba(248,246,242,0.75);
          max-width: 560px;
          line-height: 1.65;
          margin-bottom: 16px;
          letter-spacing: 0.01em;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(201,169,110,0.12);
          border: 1px solid var(--border-gold);
          color: var(--gold-light);
          font-size: 13px; padding: 8px 16px;
          letter-spacing: 0.04em;
          margin-bottom: 40px;
        }
        .hero-actions {
          display: flex; align-items: center;
          flex-wrap: wrap; gap: 16px;
        }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--gold);
          color: var(--bg-dark);
          font-size: 14px; font-weight: 600;
          letter-spacing: 0.06em; text-transform: uppercase;
          padding: 16px 32px;
          border: none; cursor: pointer;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
        }
        .btn-primary:hover { background: var(--gold-dark); transform: translateY(-1px); }
        .btn-secondary {
          display: inline-flex; align-items: center; gap: 10px;
          background: transparent;
          color: var(--text-light);
          font-size: 14px; font-weight: 400;
          letter-spacing: 0.06em; text-transform: uppercase;
          padding: 15px 32px;
          border: 1px solid rgba(248,246,242,0.3);
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-secondary:hover { border-color: var(--gold); color: var(--gold); }
        .hero-stats {
          position: absolute; bottom: 56px; right: 32px;
          display: flex; gap: 40px;
          z-index: 2;
        }
        .hero-stat {
          text-align: right;
          border-right: 1px solid var(--border-gold);
          padding-right: 24px;
        }
        .hero-stat:last-child { border-right: none; padding-right: 0; }
        .hero-stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 36px; font-weight: 700;
          color: var(--gold);
          line-height: 1;
        }
        .hero-stat-label {
          font-size: 12px; color: rgba(248,246,242,0.55);
          letter-spacing: 0.08em; text-transform: uppercase;
          margin-top: 4px;
        }
        @media (max-width: 768px) {
          .hero-stats { display: none; }
          .hero-content { padding: 100px 24px 60px; }
        }

        /* TRUST BAR */
        .trust-bar {
          background: var(--bg-dark-alt);
          border-bottom: 1px solid var(--border-gold);
          border-top: 1px solid var(--border-gold);
        }
        .trust-bar-inner {
          max-width: 1280px; margin: 0 auto;
          padding: 20px 32px;
          display: flex; align-items: center;
          justify-content: center; flex-wrap: wrap;
          gap: 40px;
        }
        .trust-item {
          display: flex; align-items: center; gap: 10px;
          color: rgba(248,246,242,0.65);
          font-size: 13px; letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .trust-item svg { color: var(--gold); flex-shrink: 0; }

        /* SERVICES */
        .services {
          background: var(--bg-light);
          padding: 96px 32px;
        }
        .section-header {
          max-width: 1280px; margin: 0 auto;
          margin-bottom: 64px;
        }
        .section-eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          color: var(--copper);
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 20px;
        }
        .section-eyebrow::before {
          content: ''; display: block;
          width: 24px; height: 1px;
          background: var(--copper);
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 700; line-height: 1.15;
          color: var(--text-dark);
          letter-spacing: -0.01em;
          max-width: 600px;
        }
        .section-title .accent { color: var(--copper); }
        .section-sub {
          font-size: 16px; color: var(--text-muted-light);
          line-height: 1.65; max-width: 480px;
          margin-top: 16px;
        }
        .services-grid {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          background: var(--border-light);
        }
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: 1fr; gap: 24px; background: none; }
        }
        .service-card {
          background: var(--bg-white);
          overflow: hidden;
          transition: transform 0.25s;
          position: relative;
        }
        .service-card:hover { transform: translateY(-4px); }
        .service-card-img {
          width: 100%; height: 240px;
          object-fit: cover;
          display: block;
          filter: brightness(0.9);
          transition: filter 0.3s, transform 0.4s;
        }
        .service-card:hover .service-card-img { filter: brightness(1); transform: scale(1.02); }
        .service-card-img-wrap { overflow: hidden; height: 240px; }
        .service-card-body { padding: 32px 28px; }
        .service-card-icon {
          width: 44px; height: 44px;
          background: var(--bg-light);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 20px;
          transition: background 0.2s;
        }
        .service-card:hover .service-card-icon { background: var(--gold); }
        .service-card:hover .service-card-icon svg { color: var(--bg-dark) !important; }
        .service-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 700;
          color: var(--text-dark);
          margin-bottom: 12px;
          letter-spacing: 0.01em;
          line-height: 1.25;
        }
        .service-card-desc {
          font-size: 15px; color: var(--text-muted-light);
          line-height: 1.65;
        }
        .service-card-line {
          height: 2px; background: var(--gold);
          width: 32px; margin-top: 20px;
          transition: width 0.3s;
        }
        .service-card:hover .service-card-line { width: 64px; }

        /* FEATURES STRIP */
        .features-strip {
          background: var(--bg-dark);
          padding: 80px 32px;
          position: relative; overflow: hidden;
        }
        .features-strip::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 1px; background: var(--border-gold);
        }
        .features-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 64px; align-items: center;
        }
        @media (max-width: 768px) {
          .features-inner { grid-template-columns: 1fr; gap: 40px; }
        }
        .features-text .section-title { color: var(--text-light); }
        .features-text .section-sub { color: var(--text-muted-dark); }
        .features-list {
          display: flex; flex-direction: column; gap: 20px;
          margin-top: 36px;
        }
        .feature-item {
          display: flex; align-items: flex-start; gap: 16px;
          padding: 20px 24px;
          border: 1px solid var(--border-gold);
          background: rgba(201,169,110,0.04);
          transition: background 0.2s, border-color 0.2s;
        }
        .feature-item:hover {
          background: rgba(201,169,110,0.09);
          border-color: var(--gold);
        }
        .feature-item-icon { color: var(--gold); flex-shrink: 0; margin-top: 1px; }
        .feature-item-text h4 {
          font-size: 15px; font-weight: 600;
          color: var(--text-light); margin-bottom: 4px;
          letter-spacing: 0.02em;
        }
        .feature-item-text p {
          font-size: 13px; color: var(--text-muted-dark); line-height: 1.55;
        }
        .features-image-col { position: relative; }
        .features-img {
          width: 100%; height: 480px;
          object-fit: cover; display: block;
        }
        .features-img-badge {
          position: absolute; bottom: -1px; left: -1px;
          background: var(--bg-dark-alt);
          border: 1px solid var(--border-gold);
          padding: 20px 28px;
          max-width: 260px;
        }
        .features-img-badge-num {
          font-family: 'Playfair Display', serif;
          font-size: 42px; font-weight: 700;
          color: var(--gold); line-height: 1;
        }
        .features-img-badge-text {
          font-size: 12px; color: var(--text-muted-dark);
          letter-spacing: 0.06em; text-transform: uppercase;
          margin-top: 6px;
        }

        /* CTA SECTION */
        .cta-section {
          position: relative; overflow: hidden;
          padding: 0;
          min-height: 480px;
          display: flex; align-items: center;
        }
        .cta-bg {
          position: absolute; inset: 0;
          background-image: url('https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=1800&q=85');
          background-size: cover; background-position: center;
          filter: brightness(0.2);
        }
        .cta-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(90deg, rgba(13,17,23,0.92) 40%, rgba(13,17,23,0.6) 100%);
        }
        .cta-content {
          position: relative; z-index: 2;
          max-width: 1280px; margin: 0 auto;
          padding: 80px 32px;
          width: 100%;
        }
        .cta-eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          color: var(--gold);
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          margin-bottom: 20px;
        }
        .cta-eyebrow::before {
          content: ''; display: block;
          width: 24px; height: 1px; background: var(--gold);
        }
        .cta-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.1; font-weight: 700;
          color: var(--text-light);
          max-width: 680px; margin-bottom: 16px;
          letter-spacing: -0.01em;
        }
        .cta-title .accent { color: var(--gold); }
        .cta-offer {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(201,169,110,0.12);
          border: 1px solid var(--border-gold);
          color: var(--gold-light);
          font-size: 13px; padding: 8px 16px;
          letter-spacing: 0.04em;
          margin-bottom: 40px;
        }
        .cta-actions {
          display: flex; flex-wrap: wrap; gap: 16px; align-items: center;
        }
        .btn-phone {
          display: inline-flex; align-items: center; gap: 12px;
          background: transparent;
          color: var(--text-light);
          font-size: 22px; font-weight: 700;
          letter-spacing: 0.04em;
          padding: 18px 32px;
          border: 1px solid rgba(248,246,242,0.25);
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-phone:hover { border-color: var(--gold); color: var(--gold); }
        .btn-phone .phone-icon { color: var(--gold); }
        .cta-note {
          margin-top: 24px;
          font-size: 13px; color: rgba(248,246,242,0.45);
          letter-spacing: 0.04em;
          display: flex; align-items: center; gap: 8px;
        }

        /* FOOTER */
        .footer {
          background: var(--bg-dark);
          border-top: 1px solid var(--border-gold);
          padding: 56px 32px 32px;
        }
        .footer-inner {
          max-width: 1280px; margin: 0 auto;
        }
        .footer-top {
          display: grid; grid-template-columns: 2fr 1fr 1fr;
          gap: 56px; margin-bottom: 48px;
        }
        @media (max-width: 768px) {
          .footer-top { grid-template-columns: 1fr; gap: 36px; }
        }
        .footer-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 24px; font-weight: 700;
          color: var(--text-light); margin-bottom: 12px;
          letter-spacing: 0.03em;
        }
        .footer-brand-name span { color: var(--gold); }
        .footer-brand-desc {
          font-size: 14px; color: var(--text-muted-dark);
          line-height: 1.65; max-width: 300px;
          margin-bottom: 20px;
        }
        .footer-phone-link {
          display: inline-flex; align-items: center; gap: 8px;
          color: var(--gold); font-size: 16px; font-weight: 600;
          text-decoration: none; letter-spacing: 0.03em;
          transition: color 0.2s;
        }
        .footer-phone-link:hover { color: var(--gold-light); }
        .footer-col-title {
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--text-muted-dark); margin-bottom: 20px;
        }
        .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .footer-links a {
          font-size: 14px; color: rgba(248,246,242,0.55);
          text-decoration: none; letter-spacing: 0.02em;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: var(--gold); }
        .footer-bottom {
          padding-top: 24px;
          border-top: 1px solid rgba(201,169,110,0.12);
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
        }
        .footer-copy {
          font-size: 12px; color: rgba(248,246,242,0.3);
          letter-spacing: 0.04em;
        }
        .footer-loc {
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: rgba(248,246,242,0.3);
          letter-spacing: 0.04em;
        }
        .footer-loc svg { color: var(--gold); }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-inner">
          <a href="#" className="navbar-logo">
            <span className="navbar-logo-dot" />
            Nettoyage <span>26h</span>
          </a>
          <ul className="navbar-links">
            <li><a href="#">Services</a></li>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Zones desservies</a></li>
            <li><a href="#">Nous contacter</a></li>
          </ul>
          <a href="tel:5144448884" className="navbar-phone desktop-only">
            <Phone size={14} />
            514-444-8884
          </a>
          <button className="navbar-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="#">Services</a>
        <a href="#">À propos</a>
        <a href="#">Zones desservies</a>
        <a href="#">Nous contacter</a>
        <a href="tel:5144448884" className="navbar-phone">
          <Phone size={14} /> 514-444-8884
        </a>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-eyebrow">Grand Montréal · Rive-Sud · Rive-Nord · Laval</div>
          <h1 className="hero-title">
            L'excellence du<br />
            <span className="accent">nettoyage professionnel,</span><br />
            <span className="thin">à votre service.</span>
          </h1>
          <p className="hero-sub">
            Votre référence en entretien ménager et grand ménage dans le Grand Montréal, la Rive-Sud et la Rive-Nord.
          </p>
          <div className="hero-badge">
            <Star size={12} />
            Jusqu'à 20 $ de rabais sur certains services de nettoyage
          </div>
          <div className="hero-actions">
            <a href="tel:5144448884" className="btn-primary">
              <Phone size={15} />
              Demander une soumission
            </a>
            <a href="#" className="btn-secondary">
              Voir nos services
            </a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">20+</div>
            <div className="hero-stat-label">Ans d'expérience</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">24/7</div>
            <div className="hero-stat-label">Sur rendez-vous</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">100%</div>
            <div className="hero-stat-label">Satisfaction garantie</div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          <div className="trust-item">
            <Award size={16} />
            Plus de 20 ans de savoir-faire
          </div>
          <div className="trust-item">
            <Leaf size={16} />
            Produits écoresponsables
          </div>
          <div className="trust-item">
            <CheckCircle size={16} />
            Garantie de satisfaction
          </div>
          <div className="trust-item">
            <Clock size={16} />
            Disponible 24/7
          </div>
          <div className="trust-item">
            <MapPin size={16} />
            Grand Montréal & Couronnes
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="services">
        <div className="section-header">
          <div className="section-eyebrow">Nos services</div>
          <h2 className="section-title">
            Une expertise complète,<br />
            du sol <span className="accent">au plafond</span>
          </h2>
          <p className="section-sub">
            Équipements professionnels et produits certifiés écoresponsables — pour chaque surface, chaque espace.
          </p>
        </div>
        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
            <div className="service-card-img-wrap">
              <img
                className="service-card-img"
                src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=85"
                alt="Nettoyage résidentiel"
              />
            </div>
            <div className="service-card-body">
              <div className="service-card-icon">
                <Home size={20} style={{ color: "var(--copper)" }} />
              </div>
              <h3 className="service-card-title">Résidentiel &<br />Grand Ménage</h3>
              <p className="service-card-desc">
                Entretien régulier, ménage du printemps et nettoyage complet après rénovation. Chaque pièce traitée avec soin et attention.
              </p>
              <div className="service-card-line" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="service-card">
            <div className="service-card-img-wrap">
              <img
                className="service-card-img"
                src="https://images.unsplash.com/photo-1421940943431-d392fcc1079f?auto=format&fit=crop&w=800&q=85"
                alt="Services extérieurs"
              />
            </div>
            <div className="service-card-body">
              <div className="service-card-icon">
                <Wind size={20} style={{ color: "var(--copper)" }} />
              </div>
              <h3 className="service-card-title">Services<br />Extérieurs</h3>
              <p className="service-card-desc">
                Lavage de vitres, nettoyage haute pression (murs, balcons, entrées) et entretien de gouttières pour une façade impeccable.
              </p>
              <div className="service-card-line" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <div className="service-card-img-wrap">
              <img
                className="service-card-img"
                src="https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=85"
                alt="Spécialités intérieures"
              />
            </div>
            <div className="service-card-body">
              <div className="service-card-icon">
                <Layers size={20} style={{ color: "var(--copper)" }} />
              </div>
              <h3 className="service-card-title">Spécialités<br />Intérieures</h3>
              <p className="service-card-desc">
                Nettoyage de tapis, conduits de ventilation et restauration de planchers de céramique (joints). Résultats garantis.
              </p>
              <div className="service-card-line" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES STRIP */}
      <section className="features-strip">
        <div className="features-inner">
          <div className="features-text">
            <div className="section-eyebrow" style={{ color: "var(--gold)" }}>
              <span style={{ background: "var(--gold)" }} />
              Pourquoi nous choisir
            </div>
            <h2 className="section-title" style={{ color: "var(--text-light)" }}>
              Un savoir-faire de<br />
              <span style={{ color: "var(--gold)" }}>plus de 20 ans</span><br />
              au Québec
            </h2>
            <p className="section-sub" style={{ color: "var(--text-muted-dark)" }}>
              Reconnus dans le Grand Montréal pour notre rigueur, notre équipement de pointe et notre engagement envers l'environnement.
            </p>
            <div className="features-list">
              <div className="feature-item">
                <CheckCircle className="feature-item-icon" size={18} />
                <div className="feature-item-text">
                  <h4>Garantie de satisfaction</h4>
                  <p>Si vous n'êtes pas entièrement satisfait, nous revenons sans frais supplémentaires.</p>
                </div>
              </div>
              <div className="feature-item">
                <Leaf className="feature-item-icon" size={18} />
                <div className="feature-item-text">
                  <h4>Produits écoresponsables</h4>
                  <p>Nos produits certifiés protègent votre famille, vos animaux et l'environnement.</p>
                </div>
              </div>
              <div className="feature-item">
                <Star className="feature-item-icon" size={18} />
                <div className="feature-item-text">
                  <h4>Équipements professionnels</h4>
                  <p>Matériel de qualité commerciale pour des résultats au-delà des standards ménagers.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="features-image-col">
            <img
              className="features-img"
              src="https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=800&q=85"
              alt="Service professionnel"
            />
            <div className="features-img-badge">
              <div className="features-img-badge-num">20+</div>
              <div className="features-img-badge-text">Années d'expertise reconnue</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-bg" />
        <div className="cta-overlay" />
        <div className="cta-content">
          <div className="cta-eyebrow">Disponible 24/7 sur rendez-vous</div>
          <h2 className="cta-title">
            Prêt pour un intérieur<br />
            <span className="accent">propre et sain</span> ?
          </h2>
          <div className="cta-offer">
            <Star size={12} />
            Jusqu'à 20 $ de rabais sur certains services de nettoyage
          </div>
          <div className="cta-actions">
            <a href="tel:5144448884" className="btn-phone">
              <Phone size={20} className="phone-icon" />
              514-444-8884
            </a>
            <a href="tel:5144448884" className="btn-primary" style={{ padding: "18px 32px" }}>
              Demander une soumission gratuite
            </a>
          </div>
          <div className="cta-note">
            <CheckCircle size={13} style={{ color: "var(--gold)" }} />
            Soumission gratuite · Aucun engagement · Réponse rapide
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-brand-name">Nettoyage <span>26h</span></div>
              <p className="footer-brand-desc">
                Votre référence en entretien ménager et grand ménage dans le Grand Montréal, la Rive-Sud, la Rive-Nord et Laval.
              </p>
              <a href="tel:5144448884" className="footer-phone-link">
                <Phone size={16} />
                514-444-8884
              </a>
            </div>
            <div>
              <div className="footer-col-title">Services</div>
              <ul className="footer-links">
                <li><a href="#">Résidentiel & Grand Ménage</a></li>
                <li><a href="#">Services Extérieurs</a></li>
                <li><a href="#">Spécialités Intérieures</a></li>
                <li><a href="#">Nettoyage après rénovation</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Informations</div>
              <ul className="footer-links">
                <li><a href="#">À propos</a></li>
                <li><a href="#">Zones desservies</a></li>
                <li><a href="#">Nous contacter</a></li>
                <li><a href="#">Soumission gratuite</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2024 Nettoyage 26h. Tous droits réservés.</span>
            <div className="footer-loc">
              <MapPin size={12} />
              Grand Montréal · Rive-Sud · Rive-Nord · Laval
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
