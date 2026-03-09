import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  MessageCircle,
  Mail,
  Instagram,
  ChevronRight,
  ExternalLink,
  Code2,
  Cpu,
  Layout,
  Search,
  ArrowUpRight,
  GraduationCap,
  Download,
  Menu,
  X,
  Zap,
  Star,
  Palette,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Import Assets
import heroImage from "./assets/aromal_v2.jpg";
import vacayhomeImg from "./assets/vacayhome.png";
import grihasthashramamImg from "./assets/grihasthashramam.png";
import safecampustrackerImg from "./assets/safecampustracker.png";
import careconnectImg from "./assets/careconnect.png";
import pooyamkuttyheightsImg from "./assets/pooyamkuttyheights.png";

const Background = () => {
  const stars = Array.from({ length: 80 }).map((_, i) => ({
    id: i,
    size: Math.random() * 2 + 1,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
  }));

  const shootingStars = Array.from({ length: 3 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 50}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 20,
  }));

  return (
    <div className="stars-container">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            width: star.size,
            height: star.size,
            top: star.top,
            left: star.left,
            animation: `twinkle ${star.duration}s infinite ${star.delay}s`,
          }}
        />
      ))}
      {shootingStars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            width: "2px",
            height: "2px",
            top: s.top,
            left: s.left,
            boxShadow: "0 0 10px 2px white",
            animation: `shootingStar 10s infinite ${s.delay}s linear`,
          }}
        />
      ))}
      <div
        className="nebula"
        style={{
          width: "400px",
          height: "400px",
          top: "10%",
          left: "20%",
          background: "var(--primary)",
          animation: "float 20s infinite ease-in-out",
        }}
      />
      <div
        className="nebula"
        style={{
          width: "300px",
          height: "300px",
          bottom: "20%",
          right: "15%",
          background: "var(--secondary)",
          animation: "float 25s infinite ease-in-out reverse",
        }}
      />
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass shadow-xl" : "bg-transparent"}`}
      style={{
        paddingTop: isScrolled ? "1rem" : "3rem",
        paddingBottom: isScrolled ? "1rem" : "1.5rem",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <a
          href="#"
          style={{
            fontSize: "1.5rem",
            fontWeight: 800,
            fontFamily: "var(--font-heading)",
            letterSpacing: "-1px",
          }}
        >
          AROMAL
        </a>

        {/* Desktop Nav */}
        <ul
          style={{ display: "flex", gap: "3rem", alignItems: "center" }}
          className="hide-mobile"
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                style={{
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  color: isScrolled ? "#fff" : "#eee",
                }}
                className="nav-link"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ padding: "0.6rem 1.5rem", fontSize: "0.9rem" }}
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            display: "none",
          }}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="glass"
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              height: "100vh",
              width: "280px",
              zIndex: 100,
              padding: "5rem 2rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontSize: "1.2rem", fontWeight: 600 }}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section
      id="about"
      className="section"
      style={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "60px",
      }}
    >
      {/* Background Glows */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-5%",
          width: "400px",
          height: "400px",
          background: "var(--primary)",
          filter: "blur(180px)",
          opacity: 0.15,
          borderRadius: "50%",
          zIndex: -1,
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: "300px",
          height: "300px",
          background: "var(--secondary)",
          filter: "blur(150px)",
          opacity: 0.1,
          borderRadius: "50%",
          zIndex: -1,
        }}
      ></div>

      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span
              style={{
                color: "var(--primary)",
                fontWeight: 600,
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontSize: "0.85rem",
              }}
            >
              The Student Edge × AI Velocity
            </span>
            <h1
              style={{
                fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)",
                margin: "0.4rem 0",
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              Senior Quality. <br />
              <span className="highlight">Student Pricing.</span> <br />
              AI Speed.
            </h1>
            
            <div style={{ margin: "1.2rem 0" }}>
              <p style={{ fontSize: "1rem", color: "var(--text-muted)", lineHeight: "1.5", maxWidth: "540px" }}>
                I am <strong>Aromal</strong>, a 3rd-year BCA student leveraging <strong>AI as my primary architect</strong> to deliver high-end digital solutions with rapid velocity.
              </p>
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>

            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "var(--primary)",
                  }}
                >
                  3rd
                </span>
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                  }}
                >
                  Year BCA
                </span>
              </div>
              <div
                style={{
                  borderLeft: "1px solid var(--border)",
                  paddingLeft: "2rem",
                }}
              ></div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "var(--primary)",
                  }}
                >
                  19
                </span>
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                  }}
                >
                  Projects Done
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <img 
              src="/src/assets/aromal_v2.jpg" 
              alt="Aromal" 
              style={{ 
                width: '100%', 
                maxWidth: '420px', 
                height: 'auto', 
                borderRadius: '24px',
                boxShadow: '0 20px 50px rgba(127, 13, 242, 0.2)' 
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};


const Skills = () => {
  const skills = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3 / Tailwind", icon: "🎨" },
    { name: "JavaScript ES6+", icon: "⚡" },
    { name: "React.js", icon: "⚛️" },
    { name: "PHP", icon: "🐘" },
    { name: "MySQL", icon: "🗄️" },
    { name: "Git / GitHub", icon: "🔧" },
    { name: "Responsive Design", icon: "📱" },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">
          Technical <span className="highlight">Stack</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass"
              style={{
                padding: "2rem 1.5rem",
                textAlign: "center",
                borderRadius: "20px",
                transition: "0.15s ease-out",
              }}
              whileHover={{ y: -8, borderColor: "var(--primary)" }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                {skill.icon}
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: 600 }}>
                {skill.name}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "AI-Augmented Web Dev",
      desc: "Building logic-heavy websites in record time using advanced AI tools. High speed, zero compromise on quality.",
      icon: <Code2 size={32} />,
    },
    {
      title: "Rapid UI/UX Prototyping",
      desc: "From idea to interactive prototype in days, not weeks. Leveraging AI for creative exploration and fast execution.",
      icon: <Layout size={32} />,
    },
    {
      title: "Budget-Friendly SEO",
      desc: "Professional SEO strategies optimized for startups and small businesses. High impact at student-friendly rates.",
      icon: <Search size={32} />,
    },
    {
      title: "Next-Gen Landing Pages",
      desc: "Eye-catching, high-converting landing pages built with the latest tech and AI-generated creative assets.",
      icon: <ArrowUpRight size={32} />,
    },
  ];

  return (
    <section
      id="services"
      className="section"
      style={{ background: "var(--surface)" }}
    >
      <div className="container">
        <h2 className="section-title">
          What I <span className="highlight">Do</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass"
              style={{
                padding: "2.5rem",
                borderRadius: "24px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ color: "var(--primary)", marginBottom: "1.5rem" }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>
                {service.title}
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Edge = () => {
  const edgePoints = [
    {
      title: "Rapid Project Velocity",
      desc: "AI-driven architecture allows me to deliver complex projects in days, not weeks, without compromising quality.",
      icon: <Zap size={24} color="var(--primary)" />,
    },
    {
      title: "Student-Grade Pricing",
      desc: "Minimal overhead means you get industry-standard quality at a fraction of the market rate.",
      icon: <Star size={24} color="var(--primary)" />,
    },
    {
      title: "Modern Tech Obsessed",
      desc: "As a current BCA student, I'm constantly learning and applying the latest frameworks and AI techniques.",
      icon: <Cpu size={24} color="var(--primary)" />,
    },
  ];

  return (
    <section className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <h2 className="section-title">The AI + <span className="highlight">Student Edge</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {edgePoints.map((point) => (
            <div key={point.title} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ 
                padding: '1rem', 
                background: 'var(--glass)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                {point.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>{point.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>{point.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "VacayHome",
      category: "Full-Stack SaaS",
      desc: "A high-performance vacation rental booking platform with interactive maps and automated reporting.",
      color: "#7f0df2",
      link: "https://vacayhome.netlify.app",
      image: vacayhomeImg,
    },
    {
      title: "Grihasthashramam",
      category: "Full-Stack Temple Portal",
      desc: "A spiritual sanctuary platform for Veda Kaveri Teerthashram featuring the world's largest Sree Chakra Maha Meru, with integrated e-commerce and secure community access.",
      color: "#ffaa00",
      link: "https://grihasthramam.netlify.app",
      image: grihasthashramamImg,
    },
    {
      title: "SafeCampusTracker",
      category: "Geo-Tracking",
      desc: "A social impact utility application providing real-time geographical tracking and safety incident reporting.",
      color: "#00f2ff",
      link: "https://safecampustrackerr.netlify.app",
      image: safecampustrackerImg,
    },
    {
      title: "CareConnect",
      category: "AI Platform",
      desc: "A privacy-first mental well-being tracker featuring client-side AI sentiment analysis and simulated crisis detection.",
      color: "#ff007f",
      link: "https://careconn.netlify.app",
      image: careconnectImg,
    },
    {
      title: "PooyamkuttyHeights",
      category: "UI/UX Design",
      desc: "A visually stunning, highly interactive landing experience driven by advanced motion graphics.",
      color: "#ffaa00",
      link: "https://pooyamkutyheights.netlify.app",
      image: pooyamkuttyheightsImg,
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "4rem",
            flexWrap: "wrap",
            gap: "2rem",
          }}
        >
          <div>
            <h2
              className="section-title"
              style={{ textAlign: "left", marginBottom: "0.5rem" }}
            >
              Featured <span className="highlight">Projects</span>
            </h2>
            <p style={{ color: "var(--text-muted)" }}>
              A curation of my best works across various domains.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, background: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0.15)" }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              style={{ 
                display: "flex", 
                flexDirection: "column", 
                height: "100%",
                padding: "1.2rem",
                borderRadius: "32px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(10px)",
                cursor: "pointer"
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16/10",
                  background: "var(--surface)",
                  borderRadius: "24px",
                  marginBottom: "1.5rem",
                  position: "relative",
                  overflow: "hidden",
                  flexShrink: 0
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: `linear-gradient(135deg, ${project.color}22, transparent)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ExternalLink size={40} opacity={0.2} />
                  </div>
                )}
              </div>
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "var(--primary)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                }}
              >
                {project.category}
              </span>
              <h3
                style={{
                  fontSize: "1.5rem",
                  marginTop: "0.5rem",
                  marginBottom: "0.8rem",
                }}
              >
                {project.title}
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                {project.desc}
              </p>
              <div style={{ marginTop: "auto" }}>
                <a
                  href={project.link || "#"}
                  target={project.link && project.link !== "#" ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    color: "#fff",
                  }}
                >
                  Look at project <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section className="section" style={{ background: "var(--surface)" }}>
      <div className="container">
        <h2 className="section-title">
          Academic <span className="highlight">Background</span>
        </h2>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass"
            style={{
              padding: "3rem",
              borderRadius: "32px",
              display: "flex",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "var(--primary-soft)",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--primary)",
              }}
            >
              <GraduationCap size={32} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
                Bachelor of Computer Applications
              </h3>
              <p
                style={{
                  color: "var(--primary)",
                  fontWeight: 600,
                  marginBottom: "1.5rem",
                }}
              >
                BCA (2023-2026)
              </p>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
                Focusing on CS fundamentals, software engineering, and advanced
                web technologies. Participating in various hackathons and
                technical workshops to stay updated with industry trends.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            textAlign: "center"
          }}
        >
          <div>
            <h2
              className="section-title"
              style={{ marginBottom: "1rem" }}
            >
              Let's <span className="highlight">Build</span> Something
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "1.1rem",
                marginBottom: "3rem",
              }}
            >
              Interested in working together? Reach out via any of the platforms below.
            </p>

            <div
              style={{ 
                display: "flex", 
                flexDirection: "column", 
                gap: "2rem",
                alignItems: "center"
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
              >
                <div
                  className="glass"
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                  }}
                >
                  <Mail size={24} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Email Me
                  </p>
                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=parzival9933kz@gmail.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ fontWeight: 600 }}
                  >
                    parzival9933kz@gmail.com
                  </a>
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
              >
                <div
                  className="glass"
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                  }}
                >
                  <Linkedin size={24} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Professional
                  </p>
                  <a href="https://www.linkedin.com/in/aromalcnattianchira" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
                    linkedin.com/in/aromalcnattianchira
                  </a>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "4rem", justifyContent: "center" }}>
              {[
                { Icon: Github, href: "https://github.com/aromalcn" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/aromalcnattianchira" },
                { Icon: Instagram, href: "https://www.instagram.com/_nattianchira_/" },
                { Icon: MessageCircle, href: "https://wa.me/917012629742" }
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass"
                  style={{
                    width: "45px",
                    height: "45px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "4rem 0" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <a
          href="#"
          style={{
            fontSize: "1.5rem",
            fontWeight: 800,
            fontFamily: "var(--font-heading)",
            letterSpacing: "-1px",
          }}
        >
          AROMAL
        </a>
        <p
          style={{
            color: "var(--text-muted)",
            marginTop: "1.5rem",
            fontSize: "0.9rem",
          }}
        >
          Built with passion and AI Speed.
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=parzival9933kz@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: "var(--primary)", marginTop: "0.5rem", display: "block" }}
          >
            parzival9933kz@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="App">
      <style>{`
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: var(--transition);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        
        @media (min-width: 850px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr;
            gap: 4rem;
          }
        }
        
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-toggle { display: block !important; }
          .section-title { font-size: 2.2rem; }
        }
      `}</style>
      <Navbar />
      <Background />
      <main>
        <Hero />
        <Skills />
        <Services />
        <Edge />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
