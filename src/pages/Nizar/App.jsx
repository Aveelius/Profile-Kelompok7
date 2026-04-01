import { useState, useEffect } from "react";
import NizarPhoto from './assets/Nizar.jpeg'
const profileData = {
  namaLengkap: "Moch Nizar Maulana",
  kelas: "T2E",
  jurusan: "Teknologi Informasi",
  prodi: "d3 Teknologi Informasi",
  domisili: "Malang, Jawa Timur",
  foto: NizarPhoto,
  tentangDiri: `Halo! Perkenalkan, saya Moch Nizar Maulana, mahasiswa aktif Teknologi Informasi yang penuh semangat dalam dunia teknologi dan pengembangan perangkat lunak. Saya memiliki ketertarikan yang besar terhadap web development, khususnya di bidang front-end development dengan menggunakan berbagai framework modern seperti React, Next.js, dan Tailwind CSS. Selain itu, saya juga sedang mengeksplorasi dunia kecerdasan buatan dan machine learning untuk memahami bagaimana teknologi dapat digunakan untuk memecahkan masalah nyata di masyarakat. Di luar akademik, saya aktif mengikuti berbagai komunitas teknologi di Malang dan sering berpartisipasi dalam hackathon maupun kompetisi pemrograman. Saya percaya bahwa kolaborasi dan terus belajar adalah kunci untuk berkembang di era digital ini. Hobi saya selain coding adalah fotografi, membaca buku teknologi, dan bermain futsal bersama teman-teman. Saya berharap dapat berkontribusi nyata di industri teknologi Indonesia setelah lulus dan menciptakan solusi inovatif yang bermanfaat bagi banyak orang.`,
  sosmed: {
    instagram: "@myfvckingboy",
  },
  skills: ["React", "JavaScript", "Python", "Tailwind CSS", "Node.js", "Git"],
};

const skills = profileData.skills;

function SkillBadge({ skill, delay }) {
  return (
    <span
      className="skill-badge"
      style={{ animationDelay: `${delay}ms` }}
    >
      {skill}
    </span>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function ProfilePage() {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("tentang");

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'DM Sans', sans-serif;
          background: #0a0a0f;
          color: #e8e6e0;
          min-height: 100vh;
        }

        .page-wrapper {
          min-height: 100vh;
          background: radial-gradient(ellipse at 20% 50%, rgba(120, 80, 255, 0.08) 0%, transparent 60%),
                      radial-gradient(ellipse at 80% 20%, rgba(255, 100, 150, 0.06) 0%, transparent 50%),
                      radial-gradient(ellipse at 50% 80%, rgba(0, 200, 180, 0.05) 0%, transparent 50%),
                      #0a0a0f;
        }

        .noise-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }

        .content {
          position: relative;
          z-index: 1;
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px 80px;
        }

        /* Header */
        .header-tag {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          margin-bottom: 48px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-tag::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, rgba(255,255,255,0.1), transparent);
        }

        /* Hero section */
        .hero {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 60px;
          align-items: start;
          margin-bottom: 64px;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-left { display: flex; flex-direction: column; justify-content: center; }

        .name-display {
          font-family: 'Playfair Display', serif;
          font-size: clamp(42px, 6vw, 72px);
          font-weight: 900;
          line-height: 1.0;
          letter-spacing: -0.02em;
          margin-bottom: 24px;
          background: linear-gradient(135deg, #ffffff 30%, rgba(255,255,255,0.4));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .identity-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
        }

        .identity-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.02em;
        }

        .pill-class {
          background: rgba(120, 80, 255, 0.15);
          border: 1px solid rgba(120, 80, 255, 0.3);
          color: #a78bfa;
        }

        .pill-prodi {
          background: rgba(255, 100, 150, 0.12);
          border: 1px solid rgba(255, 100, 150, 0.25);
          color: #f9a8d4;
        }

        .pill-domisili {
          background: rgba(0, 200, 180, 0.1);
          border: 1px solid rgba(0, 200, 180, 0.2);
          color: #5eead4;
        }

        /* Photo */
        .photo-container {
          position: relative;
          opacity: 0;
          transform: translateX(30px);
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
        }

        .photo-container.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .photo-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 3/4;
          border-radius: 24px;
          overflow: hidden;
          background: linear-gradient(135deg, rgba(120,80,255,0.2), rgba(255,100,150,0.2));
        }

        .photo-frame::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 26px;
          background: linear-gradient(135deg, rgba(120,80,255,0.5), rgba(255,100,150,0.5), rgba(0,200,180,0.3));
          z-index: -1;
        }

        .photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .photo-accent {
          position: absolute;
          bottom: -16px;
          right: -16px;
          width: 80px;
          height: 80px;
          border-radius: 20px;
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          box-shadow: 0 8px 32px rgba(124, 58, 237, 0.4);
        }

        .photo-label {
          position: absolute;
          top: 16px;
          left: -16px;
          background: rgba(10, 10, 15, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 8px 14px;
          font-size: 11px;
          font-weight: 600;
          color: #5eead4;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        /* Divider */
        .divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent);
          margin: 0 0 48px;
        }

        /* Tabs */
        .tab-nav {
          display: flex;
          gap: 4px;
          margin-bottom: 40px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px;
          padding: 4px;
          width: fit-content;
        }

        .tab-btn {
          padding: 10px 24px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.02em;
          border: none;
          cursor: pointer;
          transition: all 0.25s ease;
          color: rgba(255,255,255,0.4);
          background: transparent;
        }

        .tab-btn.active {
          background: rgba(255,255,255,0.08);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.1);
        }

        /* About section */
        .about-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          line-height: 1.85;
          color: rgba(255,255,255,0.65);
          position: relative;
          padding-left: 24px;
        }

        .about-text::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          bottom: 8px;
          width: 3px;
          border-radius: 2px;
          background: linear-gradient(to bottom, #7c3aed, #ec4899);
        }

        /* Skills */
        .skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 32px;
        }

        .skill-badge {
          padding: 8px 20px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 500;
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.04);
          cursor: default;
          transition: all 0.2s ease;
          opacity: 0;
          animation: fadeUp 0.5s ease forwards;
        }

        .skill-badge:hover {
          background: rgba(120, 80, 255, 0.15);
          border-color: rgba(120, 80, 255, 0.4);
          color: #a78bfa;
          transform: translateY(-2px);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Stats */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 48px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s;
        }

        .stats-row.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .stat-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 18px;
          padding: 24px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.12);
          transform: translateY(-4px);
        }

        .stat-icon { font-size: 28px; margin-bottom: 10px; }
        .stat-value {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 4px;
        }
        .stat-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }

        /* Social links */
        .social-section { margin-top: 40px; }
        .social-title {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 16px;
        }
        .social-links { display: flex; gap: 12px; flex-wrap: wrap; }
        .social-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .social-link:hover {
          color: #fff;
          border-color: rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.06);
        }

        /* Detail grid */
        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .detail-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 20px 24px;
        }

        .detail-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 8px;
        }

        .detail-value {
          font-size: 15px;
          font-weight: 500;
          color: rgba(255,255,255,0.85);
        }

        @media (max-width: 640px) {
          .hero { grid-template-columns: 1fr; gap: 40px; }
          .photo-container { max-width: 260px; }
          .hero-left { order: 2; }
          .photo-container { order: 1; }
          .stats-row { grid-template-columns: 1fr 1fr; }
          .detail-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="page-wrapper">
        <div className="noise-overlay" />
        <div className="content">

          {/* Header tag */}
          <div className="header-tag">
            ✦ Student Profile Card
          </div>

          {/* Hero */}
          <div className={`hero ${visible ? "visible" : ""}`}>
            <div className="hero-left">
              <div className="name-display">
                {profileData.namaLengkap.split(" ").map((word, i) => (
                  <span key={i} style={{ display: "block" }}>{word}</span>
                ))}
              </div>

              <div className="identity-row">
                <span className="identity-pill pill-class">
                  🎓 Kelas {profileData.kelas}
                </span>
                <span className="identity-pill pill-prodi">
                  📚 {profileData.prodi}
                </span>
                <span className="identity-pill pill-domisili">
                  📍 {profileData.domisili}
                </span>
              </div>

              {/* Social links */}
              <div className="social-section">
                <div className="social-title">Connect</div>
                <div className="social-links">
                  <a href="#" className="social-link">
                    <span>📸</span> {profileData.sosmed.instagram}
                  </a>
                </div>
              </div>
            </div>

            {/* Photo */}
            <div className={`photo-container ${visible ? "visible" : ""}`}>
              <div className="photo-label">MAHASISWA AKTIF</div>
              <div className="photo-frame">
                <img
                  src={profileData.foto}
                  alt={profileData.namaLengkap}
                />
              </div>
              <div className="photo-accent">💻</div>
            </div>
          </div>

          {/* Stats */}
          <div className={`stats-row ${visible ? "visible" : ""}`}>

            <StatCard label="Semester" value="2" icon="📅" />
            <StatCard label="IPK" value="3.38" icon="⚡" />
          </div>

          <div className="divider" />

          {/* Tabs */}
          <div className="tab-nav">
            <button
              className={`tab-btn ${activeTab === "tentang" ? "active" : ""}`}
              onClick={() => setActiveTab("tentang")}
            >
              Tentang Diri
            </button>
            <button
              className={`tab-btn ${activeTab === "detail" ? "active" : ""}`}
              onClick={() => setActiveTab("detail")}
            >
              Detail
            </button>
            <button
              className={`tab-btn ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => setActiveTab("skills")}
            >
              Skills
            </button>
          </div>

          {/* Tab content */}
          {activeTab === "tentang" && (
            <p className="about-text">{profileData.tentangDiri}</p>
          )}

          {activeTab === "detail" && (
            <div className="detail-grid">
              {[
                { label: "Nama Lengkap", value: profileData.namaLengkap },
                { label: "Kelas", value: profileData.kelas },
                { label: "Jurusan", value: profileData.jurusan },
                { label: "Program Studi", value: profileData.prodi },
                { label: "Domisili", value: profileData.domisili },
                { label: "Status", value: "Mahasiswa Aktif" },
              ].map((item) => (
                <div className="detail-card" key={item.label}>
                  <div className="detail-label">{item.label}</div>
                  <div className="detail-value">{item.value}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", marginBottom: "8px" }}>
                Teknologi yang dikuasai
              </p>
              <div className="skills-grid">
                {skills.map((skill, i) => (
                  <SkillBadge key={skill} skill={skill} delay={i * 80} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}