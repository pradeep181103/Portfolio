import { useState, useEffect, useRef } from "react";

const NAVY = "#0a192f";
const TEAL = "#64ffda";
const SLATE = "#8892b0";
const LIGHT_SLATE = "#a8b2d8";
const LIGHTEST_SLATE = "#ccd6f6";
const WHITE = "#e6f1ff";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&family=Calibre:wght@400;500;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${NAVY}; }
  ::-webkit-scrollbar-thumb { background: #233554; border-radius: 3px; }

  body {
    background: ${NAVY};
    color: ${SLATE};
    font-family: 'Calibre', 'San Francisco', 'SF Pro Text', system-ui, sans-serif;
    line-height: 1.6;
    overflow-x: hidden;
  }

  ::selection { background: ${TEAL}33; color: ${TEAL}; }

  .mono { font-family: 'Fira Code', 'Courier New', monospace; }

  /* Preloader */
  .preloader {
    position: fixed; inset: 0;
    background: ${NAVY};
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    z-index: 9999;
    transition: opacity 0.6s ease, visibility 0.6s ease;
  }
  .preloader.hidden { opacity: 0; visibility: hidden; }
  .preloader-initials {
    font-size: 72px; font-weight: 700;
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    animation: pulse 1.5s ease-in-out infinite;
    border: 2px solid ${TEAL};
    width: 120px; height: 120px;
    display: flex; align-items: center; justify-content: center;
    border-radius: 4px;
    margin-bottom: 20px;
  }
  .preloader p {
    color: ${SLATE};
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    letter-spacing: 3px;
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 ${TEAL}44; }
    50% { box-shadow: 0 0 0 16px ${TEAL}00; }
  }

  /* Sidebar nav */
  .sidebar {
    position: fixed;
    left: 0; top: 0; bottom: 0;
    width: 70px;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 24px;
    z-index: 100;
  }
  .sidebar::after {
    content: '';
    position: absolute;
    bottom: 0; left: 50%;
    width: 1px; height: 120px;
    background: ${SLATE};
    transform: translateX(-50%);
  }
  .sidebar-icon {
    color: ${SLATE};
    font-size: 18px;
    text-decoration: none;
    transition: all 0.3s;
    display: flex; align-items: center; justify-content: center;
  }
  .sidebar-icon:hover { color: ${TEAL}; transform: translateY(-3px); }

  /* Right sidebar email */
  .right-sidebar {
    position: fixed;
    right: 0; top: 0; bottom: 0;
    width: 70px;
    display: flex; flex-direction: column;
    align-items: center; justify-content: flex-end;
    padding-bottom: 140px;
    z-index: 100;
  }
  .right-sidebar::after {
    content: '';
    position: absolute;
    bottom: 0; left: 50%;
    width: 1px; height: 120px;
    background: ${SLATE};
    transform: translateX(-50%);
  }
  .email-link {
    color: ${SLATE};
    font-family: 'Fira Code', monospace;
    font-size: 12px;
    letter-spacing: 2px;
    writing-mode: vertical-rl;
    text-decoration: none;
    transition: all 0.3s;
    margin-bottom: 20px;
  }
  .email-link:hover { color: ${TEAL}; transform: translateY(-3px); }

  /* Top nav */
  .topnav {
    position: fixed; top: 0; left: 0; right: 0;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 50px;
    height: 70px;
    background: ${NAVY}ee;
    backdrop-filter: blur(10px);
    z-index: 200;
    transition: box-shadow 0.3s;
  }
  .topnav.scrolled { box-shadow: 0 10px 30px -10px #020c1b; }
  .nav-logo {
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 20px;
    font-weight: 700;
    text-decoration: none;
  }
  .nav-links { display: flex; align-items: center; gap: 32px; list-style: none; }
  .nav-links a {
    color: ${LIGHTEST_SLATE};
    text-decoration: none;
    font-size: 13px;
    font-family: 'Fira Code', monospace;
    transition: color 0.3s;
  }
  .nav-links a:hover { color: ${TEAL}; }
  .nav-links .num { color: ${TEAL}; margin-right: 5px; }
  .nav-resume {
    color: ${TEAL};
    border: 1px solid ${TEAL};
    padding: 10px 16px;
    border-radius: 4px;
    text-decoration: none;
    font-size: 13px;
    font-family: 'Fira Code', monospace;
    transition: all 0.3s;
    background: transparent;
  }
  .nav-resume:hover { background: ${TEAL}11; }

  /* Main content */
  main {
    padding: 0 150px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* Section styles */
  section {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 100px 0;
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  section.visible { opacity: 1; transform: translateY(0); }

  .section-title {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 40px;
    white-space: nowrap;
  }
  .section-title h2 {
    font-size: 28px;
    font-weight: 600;
    color: ${LIGHTEST_SLATE};
  }
  .section-title .num {
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 20px;
  }
  .section-title::after {
    content: '';
    display: block;
    width: 100%;
    height: 1px;
    background: #233554;
  }

  /* HERO */
  #hero {
    min-height: 100vh;
    padding-top: 70px;
  }
  .hero-greeting {
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 16px;
    margin-bottom: 20px;
    display: block;
  }
  .hero-name {
    font-size: clamp(40px, 8vw, 80px);
    font-weight: 700;
    color: ${LIGHTEST_SLATE};
    line-height: 1.1;
    margin-bottom: 10px;
  }
  .hero-role {
    font-size: clamp(28px, 6vw, 60px);
    font-weight: 700;
    color: ${SLATE};
    line-height: 1.1;
    margin-bottom: 30px;
  }
  .hero-desc {
    max-width: 540px;
    color: ${SLATE};
    font-size: 17px;
    margin-bottom: 50px;
    line-height: 1.7;
  }
  .hero-cta {
    display: inline-block;
    color: ${TEAL};
    border: 1px solid ${TEAL};
    border-radius: 4px;
    padding: 18px 28px;
    font-size: 14px;
    font-family: 'Fira Code', monospace;
    text-decoration: none;
    transition: all 0.3s;
    letter-spacing: 1px;
  }
  .hero-cta:hover { background: ${TEAL}11; transform: translateY(-2px); }

  /* ABOUT */
  .about-grid {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 60px;
    align-items: start;
  }
  .about-text p {
    color: ${SLATE};
    margin-bottom: 16px;
    font-size: 17px;
    line-height: 1.8;
  }
  .about-text a { color: ${TEAL}; text-decoration: none; }
  .tech-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 24px;
    list-style: none;
  }
  .tech-list li {
    color: ${SLATE};
    font-family: 'Fira Code', monospace;
    font-size: 13px;
    display: flex; align-items: center; gap: 8px;
  }
  .tech-list li::before { content: '▹'; color: ${TEAL}; }
  .about-img-wrap {
    position: relative;
  }
  .about-img-box {
    background: linear-gradient(135deg, #112240, #0a192f);
    border: 2px solid ${TEAL}55;
    border-radius: 8px;
    padding: 40px;
    text-align: center;
    font-size: 80px;
    line-height: 1;
    position: relative;
    transition: all 0.3s;
  }
  .about-img-box:hover { border-color: ${TEAL}; transform: translate(-4px, -4px); }
  .about-img-box::after {
    content: '';
    position: absolute;
    inset: 8px -8px -8px 8px;
    border: 2px solid ${TEAL}33;
    border-radius: 8px;
    z-index: -1;
    transition: all 0.3s;
  }
  .about-img-box:hover::after { inset: 12px -12px -12px 12px; }
  .about-badge {
    margin-top: 16px;
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 13px;
    text-align: center;
  }

  /* EXPERIENCE */
  .exp-layout { display: grid; grid-template-columns: 200px 1fr; gap: 0; }
  .exp-tabs { border-left: 2px solid #233554; }
  .exp-tab {
    display: block;
    padding: 14px 20px;
    color: ${SLATE};
    font-family: 'Fira Code', monospace;
    font-size: 13px;
    cursor: pointer;
    background: none;
    border: none;
    text-align: left;
    width: 100%;
    transition: all 0.3s;
    border-left: 2px solid transparent;
    margin-left: -2px;
    white-space: nowrap;
  }
  .exp-tab:hover { background: #112240; color: ${TEAL}; }
  .exp-tab.active { color: ${TEAL}; border-left-color: ${TEAL}; background: #112240; }
  .exp-content { padding: 10px 30px; }
  .exp-title { font-size: 22px; font-weight: 600; color: ${LIGHTEST_SLATE}; }
  .exp-company { color: ${TEAL}; }
  .exp-dates {
    font-family: 'Fira Code', monospace;
    font-size: 13px;
    color: ${SLATE};
    margin: 6px 0 20px;
  }
  .exp-bullets { list-style: none; }
  .exp-bullets li {
    color: ${SLATE};
    font-size: 16px;
    padding: 6px 0;
    display: flex; gap: 12px;
    line-height: 1.6;
  }
  .exp-bullets li::before { content: '▹'; color: ${TEAL}; flex-shrink: 0; margin-top: 2px; }

  /* PROJECTS */
  .featured-project {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    align-items: center;
    margin-bottom: 60px;
    position: relative;
  }
  .featured-project.reverse { direction: rtl; }
  .featured-project.reverse > * { direction: ltr; }
  .proj-visual {
    background: linear-gradient(135deg, #112240, #0d2137);
    border-radius: 8px;
    padding: 60px 40px;
    text-align: center;
    font-size: 60px;
    border: 1px solid #233554;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
  }
  .proj-visual::before {
    content: '';
    position: absolute; inset: 0;
    background: ${TEAL}08;
    opacity: 0;
    transition: opacity 0.3s;
  }
  .proj-visual:hover::before { opacity: 1; }
  .proj-visual:hover { border-color: ${TEAL}44; }
  .proj-info { padding: 20px; }
  .proj-featured-label {
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 13px;
    margin-bottom: 10px;
  }
  .proj-name {
    font-size: 24px;
    font-weight: 700;
    color: ${LIGHTEST_SLATE};
    margin-bottom: 20px;
    line-height: 1.2;
  }
  .proj-desc {
    background: #112240;
    padding: 24px;
    border-radius: 6px;
    color: ${LIGHT_SLATE};
    font-size: 15px;
    line-height: 1.7;
    margin-bottom: 20px;
    box-shadow: 0 10px 30px -15px #020c1b;
  }
  .proj-tech {
    display: flex; flex-wrap: wrap; gap: 10px;
    list-style: none;
    margin-bottom: 16px;
  }
  .proj-tech li {
    font-family: 'Fira Code', monospace;
    font-size: 12px;
    color: ${SLATE};
  }
  .proj-links { display: flex; gap: 16px; }
  .proj-link {
    color: ${LIGHTEST_SLATE};
    text-decoration: none;
    font-size: 20px;
    transition: color 0.3s;
  }
  .proj-link:hover { color: ${TEAL}; }

  /* SKILLS */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 24px;
  }
  .skill-category {
    background: #112240;
    border-radius: 8px;
    padding: 28px;
    border: 1px solid #233554;
    transition: all 0.3s;
  }
  .skill-category:hover { border-color: ${TEAL}44; transform: translateY(-4px); }
  .skill-cat-title {
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    margin-bottom: 18px;
    display: flex; align-items: center; gap: 8px;
  }
  .skill-item {
    margin-bottom: 14px;
  }
  .skill-label {
    display: flex; justify-content: space-between;
    color: ${LIGHT_SLATE};
    font-size: 14px;
    margin-bottom: 6px;
  }
  .skill-bar {
    height: 4px;
    background: #233554;
    border-radius: 2px;
    overflow: hidden;
  }
  .skill-fill {
    height: 100%;
    background: linear-gradient(90deg, ${TEAL}, #00b4d8);
    border-radius: 2px;
    transition: width 1s ease;
  }

  /* EDUCATION */
  .edu-timeline { position: relative; padding-left: 32px; }
  .edu-timeline::before {
    content: '';
    position: absolute;
    left: 0; top: 8px; bottom: 0;
    width: 2px;
    background: #233554;
  }
  .edu-item {
    position: relative;
    margin-bottom: 40px;
    background: #112240;
    padding: 28px 32px;
    border-radius: 8px;
    border: 1px solid #233554;
    transition: all 0.3s;
  }
  .edu-item::before {
    content: '';
    position: absolute;
    left: -40px; top: 28px;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: ${TEAL};
    border: 2px solid ${NAVY};
    box-shadow: 0 0 0 3px ${TEAL}33;
  }
  .edu-item:hover { border-color: ${TEAL}44; transform: translateX(4px); }
  .edu-degree { font-size: 18px; font-weight: 600; color: ${LIGHTEST_SLATE}; margin-bottom: 4px; }
  .edu-school { color: ${TEAL}; font-size: 15px; margin-bottom: 6px; }
  .edu-meta {
    display: flex; gap: 20px;
    font-family: 'Fira Code', monospace;
    font-size: 13px;
    color: ${SLATE};
    flex-wrap: wrap;
  }
  .edu-score { color: ${TEAL}; }

  /* CONTACT */
  .contact-inner {
    max-width: 600px;
    margin: 0 auto;
    text-align: center;
  }
  .contact-overline {
    color: ${TEAL};
    font-family: 'Fira Code', monospace;
    font-size: 14px;
    margin-bottom: 20px;
    display: block;
  }
  .contact-title { font-size: 52px; font-weight: 700; color: ${LIGHTEST_SLATE}; margin-bottom: 20px; }
  .contact-desc { color: ${SLATE}; font-size: 17px; line-height: 1.7; margin-bottom: 50px; }
  .contact-btn {
    display: inline-block;
    color: ${TEAL};
    border: 1px solid ${TEAL};
    border-radius: 4px;
    padding: 20px 36px;
    font-size: 14px;
    font-family: 'Fira Code', monospace;
    text-decoration: none;
    transition: all 0.3s;
  }
  .contact-btn:hover { background: ${TEAL}11; transform: translateY(-2px); }
  .contact-socials {
    display: flex; justify-content: center; gap: 28px;
    margin-top: 60px;
    list-style: none;
  }
  .contact-socials a {
    color: ${SLATE};
    font-size: 22px;
    text-decoration: none;
    transition: all 0.3s;
    display: flex; align-items: center; justify-content: center;
  }
  .contact-socials a:hover { color: ${TEAL}; transform: translateY(-3px); }

  footer {
    text-align: center;
    padding: 30px;
    font-family: 'Fira Code', monospace;
    font-size: 12px;
    color: ${SLATE};
  }
  footer a { color: ${SLATE}; text-decoration: none; }
  footer a:hover { color: ${TEAL}; }

  /* Mobile */
  @media (max-width: 900px) {
    main { padding: 0 40px; }
    .sidebar, .right-sidebar { display: none; }
    .about-grid { grid-template-columns: 1fr; }
    .exp-layout { grid-template-columns: 1fr; }
    .exp-tabs { border-left: none; border-bottom: 2px solid #233554; display: flex; overflow-x: auto; }
    .exp-tab { border-left: none; border-bottom: 2px solid transparent; margin-left: 0; margin-bottom: -2px; }
    .exp-tab.active { border-left: none; border-bottom-color: ${TEAL}; }
    .featured-project { grid-template-columns: 1fr; }
    .featured-project.reverse { direction: ltr; }
    .contact-title { font-size: 36px; }
    .nav-links { display: none; }
  }
`;

const projects = [
  {
    name: "Full Stack Inventory Management System",
    desc: "A complete full-stack web application with CRUD functionality, user authentication, and role-based access control. Deployed on AWS EC2 using Docker, demonstrating real-world cloud deployment skills.",
    tech: ["Java", "Spring Boot", "React.js", "MySQL", "Docker", "AWS EC2"],
    github: "https://github.com/pradeep181103/JAVA-PERSONAL-PROJECT",
    emoji: "🛒",
    featured: true,
  },
  {
    name: "Credit Card Fraud Detection",
    desc: "Machine learning system using Isolation Forest, One-Class SVM, DBSCAN, and Autoencoders to detect fraudulent transactions. Achieved 96% accuracy on imbalanced financial datasets.",
    tech: ["Python", "Scikit-learn", "ML", "Google Colab"],
    github: "https://github.com/Pradeepkumar0534/Mini-Project",
    emoji: "🔐",
    featured: true,
  },
  {
    name: "Crop Price Prediction",
    desc: "Hybrid BiLSTM + XGBoost model for agricultural crop price forecasting. Achieved R² = 0.92, RMSE = 0.033, MAE = 0.012. Integrated SHAP for model interpretability.",
    tech: ["Python", "BiLSTM", "XGBoost", "SHAP"],
    github: "https://github.com/Pradeepkumar0534/A-Multi-Modal-Deep-Learning-Framework-for-Crop-Price-Prediction-on-Crop-Price-Prediction-Dataset",
    emoji: "🌾",
    featured: false,
  },
];

const skillCategories = [
  {
    title: "⚙️ Languages",
    skills: [
      { name: "Java", level: 90 },
      { name: "JavaScript", level: 80 },
      { name: "Python", level: 50 },
    ]
  },
  {
    title: "🧩 Frameworks",
    skills: [
      { name: "Spring Boot", level: 85 },
      { name: "React.js", level: 80 },
      { name: "Node.js", level: 75 },
    ]
  },
  {
    title: "🗄️ Database & Tools",
    skills: [
      { name: "MySQL", level: 75 },
      { name: "Git / GitHub", level: 80 },
      { name: "REST APIs", level: 85 },
    ]
  },
  {
    title: "☁️ DevOps & Cloud",
    skills: [
      { name: "Docker", level: 65 },
      { name: "AWS EC2", level: 60 },
      { name: "Postman", level: 80 },
    ]
  },
];

const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "DRK College of Engineering, Hyderabad",
    years: "2021 – 2025",
    score: "CGPA: 6.92 / 10",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Narayana Junior College, Hyderabad",
    years: "2019 – 2021",
    score: "80.6%",
  },
  {
    degree: "SSC — Secondary School Certificate",
    school: "SSD Grammar High School, Hyderabad",
    years: "2019",
    score: "GPA: 8.2 / 10",
  },
];

function useIntersection(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function Section({ id, children }) {
  const ref = useRef();
  const visible = useIntersection(ref);
  return (
    <section id={id} ref={ref} className={visible ? "visible" : ""}>
      {children}
    </section>
  );
}

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSkillsVisible(true); },
      { threshold: 0.1 }
    );
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, []);

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <>
      <style>{styles}</style>

      {/* Preloader */}
      <div className={`preloader ${loading ? "" : "hidden"}`}>
        <div className="preloader-initials">PK</div>
        <p>Loading Portfolio...</p>
      </div>

      {/* Left sidebar */}
      <div className="sidebar">
        <a href="https://github.com/pradeep181103" target="_blank" rel="noopener noreferrer" className="sidebar-icon" title="GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>
        <a href="https://linkedin.com/in/pradeep-kumar-gottapu-147538241" target="_blank" rel="noopener noreferrer" className="sidebar-icon" title="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
        <a href="mailto:pradeepkumargottapu1814@gmail.com" className="sidebar-icon" title="Email">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </a>
      </div>

      {/* Right sidebar */}
      <div className="right-sidebar">
        <a href="mailto:pradeepkumargottapu1814@gmail.com" className="email-link">
          pradeepkumargottapu1814@gmail.com
        </a>
      </div>

      {/* Top nav */}
      <nav className={`topnav ${scrolled ? "scrolled" : ""}`}>
        <a href="#hero" className="nav-logo">PK</a>
        <ul className="nav-links">
          {[["About","#about"],["Experience","#experience"],["Projects","#projects"],["Skills","#skills"],["Education","#education"],["Contact","#contact"]].map(([label, href], i) => (
            <li key={href}>
              <a href={href}>
                <span className="num">0{i+1}.</span>{label}
              </a>
            </li>
          ))}
        </ul>
        <a href="https://drive.google.com/file/d/1Pi_UzJXG_ML3L9_I4IuzFaKdYZ_XGyop/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="nav-resume">Resume</a>
      </nav>

      <main>
        {/* HERO */}
        <Section id="hero">
          <span className="hero-greeting mono">Hi, my name is</span>
          <h1 className="hero-name">Pradeep Kumar Gottapu.</h1>
          <h2 className="hero-role">I build things for the web.</h2>
          <p className="hero-desc">
            I'm a fresher Full Stack Developer specializing in Java, Spring Boot, and React.js.
            I love building scalable web applications and solving real-world problems with clean, maintainable code.
            Currently looking for my first IT role in Hyderabad.
          </p>
          <a href="#projects" className="hero-cta">Check out my projects ↓</a>
        </Section>

        {/* ABOUT */}
        <Section id="about">
          <div className="section-title">
            <span className="num mono">01.</span>
            <h2>About Me</h2>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Hello! I'm Pradeep, a Computer Science graduate from <a href="#">DRK College of Engineering</a> (2025) based in Hyderabad, India. I'm passionate about building digital experiences that live on the internet — from pixel-perfect UIs to robust backend APIs.
              </p>
              <p>
                I completed a <a href="#">Java Full Stack Developer certification</a> at Veda IT, covering Core Java, Spring Boot, RESTful APIs, MySQL, and React.js. I also bring 5 months of professional experience from VXI Global Solutions, where I sharpened my communication and client-handling skills.
              </p>
              <p>Here are a few technologies I've been working with recently:</p>
              <ul className="tech-list">
                {["Java & Spring Boot","React.js","MySQL","Node.js","Docker & AWS EC2","REST APIs","Git & GitHub","Python & ML"].map(t => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="about-img-wrap">
              <div className="about-img-box">👨‍💻</div>
              <div className="about-badge mono">// fresher · full stack · java</div>
            </div>
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience">
          <div className="section-title">
            <span className="num mono">02.</span>
            <h2>Where I've Worked</h2>
          </div>
          <div className="exp-layout">
            <div className="exp-tabs">
              {["VXI Global Solutions", "Veda IT (Training)"].map((tab, i) => (
                <button
                  key={tab}
                  className={`exp-tab ${activeTab === i ? "active" : ""}`}
                  onClick={() => setActiveTab(i)}
                >{tab}</button>
              ))}
            </div>
            <div className="exp-content">
              {activeTab === 0 && (
                <>
                  <div className="exp-title">Account Associate <span className="exp-company">@ VXI Global Solutions</span></div>
                  <div className="exp-dates mono">Aug 2025 – Dec 2025</div>
                  <ul className="exp-bullets">
                    <li>Handled client accounts and resolved queries efficiently in a fast-paced, high-volume environment.</li>
                    <li>Developed strong professional communication, active listening, and conflict-resolution skills through daily client interaction.</li>
                    <li>Collaborated with team leads to consistently meet SLA targets and performance KPIs.</li>
                    <li>Demonstrated adaptability and discipline in a structured corporate environment — skills directly transferable to software teams.</li>
                  </ul>
                </>
              )}
              {activeTab === 1 && (
                <>
                  <div className="exp-title">Java Full Stack Trainee <span className="exp-company">@ Veda IT</span></div>
                  <div className="exp-dates mono">2025</div>
                  <ul className="exp-bullets">
                    <li>Completed intensive training covering Core Java, Advanced Java, Spring Boot, and RESTful API development.</li>
                    <li>Built front-end applications using React.js, HTML5, CSS3, and JavaScript with hands-on projects.</li>
                    <li>Worked with MySQL for database design, CRUD operations, and query optimization.</li>
                    <li>Completed a capstone full stack project demonstrating end-to-end application development skills.</li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects">
          <div className="section-title">
            <span className="num mono">03.</span>
            <h2>Things I've Built</h2>
          </div>

          {featuredProjects.map((proj, i) => (
            <div key={proj.name} className={`featured-project ${i % 2 === 1 ? "reverse" : ""}`}>
              <div className="proj-visual">{proj.emoji}</div>
              <div className="proj-info">
                <div className="proj-featured-label mono">Featured Project</div>
                <div className="proj-name">{proj.name}</div>
                <div className="proj-desc">{proj.desc}</div>
                <ul className="proj-tech">
                  {proj.tech.map(t => <li key={t} className="mono">{t}</li>)}
                </ul>
                <div className="proj-links">
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" className="proj-link" title="GitHub">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}

          {otherProjects.map(proj => (
            <div key={proj.name} style={{ background: "#112240", border: "1px solid #233554", borderRadius: 8, padding: 28, marginBottom: 16, transition: "all 0.3s", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${TEAL}44`; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#233554"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <span style={{ fontSize: 36 }}>{proj.emoji}</span>
                <a href={proj.github} target="_blank" rel="noopener noreferrer" className="proj-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, color: LIGHTEST_SLATE, marginBottom: 10 }}>{proj.name}</div>
              <div style={{ color: SLATE, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{proj.desc}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {proj.tech.map(t => <span key={t} style={{ fontFamily: "Fira Code, monospace", fontSize: 12, color: SLATE }}>{t}</span>)}
              </div>
            </div>
          ))}
        </Section>

        {/* SKILLS */}
        <Section id="skills">
          <div className="section-title">
            <span className="num mono">04.</span>
            <h2>Skills & Technologies</h2>
          </div>
          <div className="skills-grid" ref={skillsRef}>
            {skillCategories.map(cat => (
              <div key={cat.title} className="skill-category">
                <div className="skill-cat-title mono">{cat.title}</div>
                {cat.skills.map(skill => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-label">
                      <span>{skill.name}</span>
                      <span style={{ color: TEAL }}>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-fill" style={{ width: skillsVisible ? `${skill.level}%` : "0%" }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="education">
          <div className="section-title">
            <span className="num mono">05.</span>
            <h2>Education</h2>
          </div>
          <div className="edu-timeline">
            {education.map(e => (
              <div key={e.degree} className="edu-item">
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-meta">
                  <span className="mono">{e.years}</span>
                  <span className="edu-score mono">{e.score}</span>
                </div>
              </div>
            ))}
            <div className="edu-item">
              <div className="edu-degree">Java Full Stack Developer Certification</div>
              <div className="edu-school">Veda IT, Hyderabad</div>
              <div className="edu-meta">
                <span className="mono">2025</span>
                <span className="edu-score mono">Core Java · Spring Boot · React.js · MySQL</span>
              </div>
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact">
          <div className="contact-inner">
            <span className="contact-overline mono">05. What's Next?</span>
            <h2 className="contact-title">Get In Touch</h2>
            <p className="contact-desc">
              I'm currently looking for fresher Full Stack / Java Developer opportunities in Hyderabad.
              Whether you have a job opening, a project idea, or just want to say hi — my inbox is always open!
            </p>
            <a href="mailto:pradeepkumargottapu1814@gmail.com" className="contact-btn">Say Hello ✉</a>
            <ul className="contact-socials">
              <li>
                <a href="https://github.com/pradeep181103" target="_blank" rel="noopener noreferrer" title="GitHub">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/pradeep-kumar-gottapu-147538241" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </li>
              <li>
                <a href="mailto:pradeepkumargottapu1814@gmail.com" title="Email">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </Section>
      </main>

      <footer>
        <p>Designed & Built by <a href="https://github.com/pradeep181103">Pradeep Kumar Gottapu</a></p>
        <p style={{ marginTop: 8 }}>© {new Date().getFullYear()} · Open to work 🚀</p>
      </footer>
    </>
  );
}
