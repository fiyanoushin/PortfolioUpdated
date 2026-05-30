import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Layers, 
  Code, 
  Cpu, 
  ArrowRight, 
  Menu, 
  X, 
  CheckCircle, 
  ChevronRight, 
  Download
} from 'lucide-react';

// Inline Custom Brand SVG Components (to ensure zero rolldown compile issues)
const Github = ({ className, style, size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className, style, size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  // Navigation & Modal States
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Simple Typewriter Animation for the subtitle cycling
  const typewriterPhrases = [
    "I build scalable web applications.",
    "I develop REST APIs.",
    "I engineer backend systems.",
    "I create full stack solutions."
  ];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    let timer;
    const currentPhrase = typewriterPhrases[phraseIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
        setTypingSpeed(30);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        setTypingSpeed(60);
      }, typingSpeed);
    }

    if (!isDeleting && displayedText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex]);

  // Section Tracking on Scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Please fill in all fields.", "error");
      return;
    }

    setFormSubmitting(true);

    const parms = {
      name: formData.name,
      email: formData.email,
      message: formData.message
    };

    const serviceID = "service_od92iqp";
    const templateID = "template_lriai3n";

    if (window.emailjs) {
      window.emailjs.send(serviceID, templateID, parms)
        .then((res) => {
          setFormData({ name: '', email: '', message: '' });
          showToast("Message sent successfully!");
          setFormSubmitting(false);
        })
        .catch((err) => {
          console.error("EmailJS Error:", err);
          showToast("Failed to send message.", "error");
          setFormSubmitting(false);
        });
    } else {
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        showToast("Message sent! (Demo mode)");
        setFormSubmitting(false);
      }, 1000);
    }
  };

  const showToast = (message, type = "success") => {
    setToastMessage({ text: message, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Aesthetic Simplified Projects
  const projects = [
    {
      id: "goeat",
      title: "GoEat",
      category: "E-Commerce Web Application",
      tagline: "A mini e-commerce website designed to make dessert selling sweet and seamless.",
      technologies: ["React", "State Management", "Django", "DRF", "Tailwind CSS", "PostgreSQL"],
      features: [
        "Product Catalog: Beautiful grid layout displaying gourmet sweets and dessert categories.",
        "Shopping Cart & Wishlist: Real-time cart calculations and persistent favorites list."
      ],
      role: "Designed the interactive React user interface, structured states, and configured local persistence."
    },
    {
      id: "synq",
      title: "SYNQ",
      category: "Team Collaboration platform",
      tagline: "A real-time collaboration platform for communication, task management, and teamwork.",
      technologies: ["Python", "Django", "DRF", "React", "REST API", "PostgreSQL", "Docker", "Redis", "RabbitMQ"],
      features: [
       "Developed REST APIs for messaging and task management.",
      "Implemented WebSocket communication for real-time updates.",
      "Integrated Redis and RabbitMQ services.",
      "Optimized database performance and query execution.",
      "Built responsive React dashboards."
      ],
      role: "Developed backend services, API architecture, real-time communication, and frontend modules."
    },
    {
      id: "knowscope",
      title: "KnowScope",
      category: "AI-Based Learning Platform",
      tagline: "An intelligent learning platform leveraging AI-powered content retrieval and assessment systems.",
      technologies: ["Python", "FastAPI", "LangGraph","LLM APIs","RAG","MongoDB","React"],
      features: [
         "Developed backend APIs using FastAPI.",
         "Implemented intelligent content retrieval using AI techniques.",
         "Built quiz and feedback modules using React.",
         "Integrated vector search and RAG pipelines.",
         "Optimized structured data processing and application performance."
      ],
      role:  "Built backend APIs, AI integration pipelines, and frontend learning features."
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* COZY FLOATING NAVIGATION */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'rgba(250, 248, 245, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(44, 41, 39, 0.04)',
        transition: 'all 0.3s ease'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '65px'
        }}>
          {/* Minimalist Logo */}
          <a href="#home" style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-serif)', fontStyle: 'italic', letterSpacing: '-0.5px' }}>
            fiya.
          </a>

          {/* Navigation Links */}
          <div className="navbar-links" style={{ display: 'none', alignItems: 'center', gap: '2.25rem' }}>
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`nav-link ${activeSection === item ? 'active' : ''}`}
                style={{
                  fontSize: '0.9rem',
                  color: activeSection === item ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: activeSection === item ? 600 : 500
                }}
              >
                {item}
              </a>
            ))}
            <a 
              href="/resume.pdf" 
              download="Fiya_Noushin_CV.pdf"
              className="btn-aesthetic-secondary" 
              style={{ padding: '7px 16px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Download size={13} />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'flex', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
            className="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div style={{
            background: 'var(--bg-card)',
            borderBottom: '1px solid rgba(44, 41, 39, 0.05)',
            padding: '1.25rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  textTransform: 'capitalize',
                  color: activeSection === item ? 'var(--text-primary)' : 'var(--text-secondary)'
                }}
              >
                {item}
              </a>
            ))}
            {/* <a 
              href="/resume.pdf" 
              download="Fiya_Noushin_CV.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-aesthetic" 
              style={{ justifyContent: 'center', fontSize: '0.85rem', marginTop: '0.5rem' }}
            >
              <Download size={14} />
              <span>Download CV</span>
            </a> */}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" style={{ padding: '140px 0 90px 0', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <div className="hero-layout">
            
            {/* Left side: Clean copywriting */}
            <div>
              <h1 style={{ fontSize: '3.75rem', lineHeight: 1.1, marginBottom: '1.25rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                Hi, I'm <br />
                <span style={{ fontStyle: 'italic', color: 'var(--accent-warm)' }}>Fiya Noushin</span>.
              </h1>
              
              <div style={{
                fontSize: '1.25rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '2rem',
                maxWidth: '480px',
                minHeight: '60px'
              }}>
                I am a Software Developer and<br />
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{displayedText}</span>
                <span className="cursor-blink" style={{ marginLeft: '2px', color: 'var(--accent-warm)' }}>|</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <a href="#projects" className="btn-aesthetic">
                  <span>Explore Work</span>
                  <ArrowRight size={15} />
                </a>
                <a 
                  href="/fiyanoushin_fullstack.pdf" 
                  download="fiyanoushin_fullstack.pdf"
                  className="btn-aesthetic-secondary"
                >
                  <Download size={15} />
                  <span>Download CV</span>
                </a>
              </div>

              {/* Muted Minimal Tags */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '3rem', flexWrap: 'wrap' }}>
                {['React', 'Django', 'FastAPI', 'Python'].map((tag) => (
                  <span key={tag} className="aesthetic-badge">{tag}</span>
                ))}
              </div>
            </div>

            {/* Right side: Cozy Pinterest Photo Box / SVG Illustration */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
  <div
    className="pinterest-card"
    style={{
      width: '100%',
      maxWidth: '360px',
      height: '430px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-card)',
      padding: '1.5rem',
      position: 'relative'
    }}
  >
    <div
      style={{
        width: '180px',
        height: '180px',
        borderRadius: '50%',
        border: '3px solid var(--accent-sand)',
        overflow: 'hidden',
        marginBottom: '1.5rem',
        boxShadow: '0 10px 25px rgba(0,0,0,0.08)'
      }}
    >
      <img
        src="/fiyyyaa.png"
        alt="Fathima Fiya Noushin"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top'
        }}
      />
    </div>

    <h3
      style={{
        fontSize: '1.2rem',
        fontWeight: 600,
        color: 'var(--text-primary)',
        marginBottom: '0.25rem'
      }}
    >
      Fathima Fiya Noushin
    </h3>

    <p
      style={{
        fontSize: '0.85rem',
        color: 'var(--text-secondary)',
        fontStyle: 'italic',
        marginBottom: '1.5rem'
      }}
    >
      Malappuram, Kerala, India
    </p>
  </div>
</div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">about.</h2>
          <p className="section-subtitle">A simple developer with a serious drive for coding.</p>

          <div className="about-layout">
            
            {/* Direct Narrative */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyItems: 'center', gap: '1.25rem' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                My journey began with HTML, CSS, and JavaScript. I loved designing layouts, but quickly grew curious about how data operates behind the scenes. 
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                This led me to explore <strong>Python Full Stack Development</strong>. Today, I build complete, functional web applications. I use <strong>Django</strong> and <strong>FastAPI</strong> to construct secure, reliable backend systems, and unified frameworks like <strong>React</strong> to establish interactive user interfaces.
              </p>
            </div>

            {/* Quick clean specs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="pinterest-card" style={{ padding: '1.25rem 1.5rem' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Core Specialty</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                Designing scalable backend architectures, REST APIs, authentication systems, and full stack web applications using Python, Django, FastAPI, and React.
                </p>
              </div>

              <div className="pinterest-card" style={{ padding: '1.25rem 1.5rem' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Engineering Tools</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                Python, Django, FastAPI, React, PostgreSQL, MongoDB, Docker, AWS EC2, Git, Redis, Celery, RabbitMQ.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 className="section-title">skills.</h2>
          <p className="section-subtitle">The tools and frameworks I use to engineer digital products.</p>

          <div className="pinterest-grid">
            
            {/* Frontend */}
            <div className="pinterest-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                <Code size={18} className="text-accent-warm" style={{ color: 'var(--accent-warm)' }} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, border: 'none' }}>Frontend</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {["React.js", "JavaScript", "Responsive Design", "Tailwind CSS", "Vite"].map(skill => (
                  <span key={skill} className="aesthetic-badge">{skill}</span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="pinterest-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                <Cpu size={18} style={{ color: 'var(--accent-sage)' }} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Backend</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {["Python", "Django", "Django REST Framework", "FastAPI", "RESTful APIs", "JWT Authentication"].map(skill => (
                  <span key={skill} className="aesthetic-badge">{skill}</span>
                ))}
              </div>
            </div>

            {/* Tools & Databases */}
            <div className="pinterest-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                <Layers size={18} style={{ color: 'var(--text-tertiary)' }} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Tools</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {["PostgreSQL", "MOngoDB","Git", "GitHub", "Postman", "SQLite", "AWS EC2", "Docker", "Swagger"].map(skill => (
                  <span key={skill} className="aesthetic-badge">{skill}</span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">projects.</h2>
          <p className="section-subtitle">Clean, functional builds showcasing simple and effective code.</p>

          <div className="pinterest-grid">
            
            {projects.map((project) => (
              <div 
                key={project.id}
                className="pinterest-card"
                style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
                onClick={() => setSelectedProject(project)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--accent-warm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {project.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {project.title}
                </h3>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1.25rem', flexGrow: 1, lineHeight: 1.5 }}>
                  {project.tagline}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.5rem' }}>
                  {project.technologies.map(tech => (
                    <span key={tech} className="aesthetic-badge" style={{ padding: '3px 8px', fontSize: '0.72rem' }}>{tech}</span>
                  ))}
                </div>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--accent-warm)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  <span>View Details</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* MINIMALIST DETAILED OVERLAY MODAL */}
      {selectedProject && (
        <div className={`modal-overlay ${selectedProject ? 'active' : ''}`} onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>
              <X size={16} />
            </button>

            <span style={{ fontSize: '0.75rem', color: 'var(--accent-warm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {selectedProject.category}
            </span>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginTop: '0.25rem', marginBottom: '1.25rem', fontWeight: 600 }}>
              {selectedProject.title}
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              {selectedProject.tagline}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Key Features</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '16px', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {selectedProject.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>My Role</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', fontStyle: 'italic' }}>
                  {selectedProject.role}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.75rem' }}>
              {selectedProject.technologies.map(tech => (
                <span key={tech} className="aesthetic-badge" style={{ fontSize: '0.75rem' }}>{tech}</span>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="btn-aesthetic-secondary" 
                onClick={() => setSelectedProject(null)} 
                style={{ padding: '8px 18px', fontSize: '0.82rem' }}
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT SECTION WITH FUNCTIONAL EMAILJS FORM */}
      <section id="contact" style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 className="section-title">contact.</h2>
          <p className="section-subtitle">Open to software engineering, backend development, and full stack opportunities..</p>

          <div className="contact-layout">
            
            {/* Information Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="pinterest-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Mail size={18} style={{ color: 'var(--accent-warm)' }} />
                <div>
                  <span style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email</span>
                  <a href="mailto:fathimafiyanoushin@gmail.com" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                    fathimafiyanoushin@gmail.com
                  </a>
                </div>
              </div>

              <div className="pinterest-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Phone size={18} style={{ color: 'var(--accent-sage)' }} />
                <div>
                  <span style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Phone</span>
                  <a href="tel:+916238848783" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                    +91 62388 48783
                  </a>
                </div>
              </div>

              <div className="pinterest-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <MapPin size={18} style={{ color: 'var(--text-tertiary)' }} />
                <div>
                  <span style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Location</span>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                    Kerala, India
                  </strong>
                </div>
              </div>

              {/* CV Action inside information block */}
              <div className="pinterest-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Interested in reviewing my offline resume?</p>
                <a 
                  href="/fiyanoushin_fullstack.pdf" 
                  download="fiyanoushin_fullstack.pdf"
                  className="btn-aesthetic"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Download size={15} />
                  <span>Download CV / Resume</span>
                </a>
              </div>
            </div>

            {/* Contact Form Pin */}
            <div className="pinterest-card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.25rem' }}>Send Message</h3>
              
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <input 
                    type="text" 
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="form-input"
                    required
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <input 
                    type="email" 
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    className="form-input"
                    required
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <textarea 
                    id="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your Message..."
                    rows={4}
                    className="form-input"
                    style={{ resize: 'none' }}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-aesthetic" 
                  style={{ justifyContent: 'center', marginTop: '0.25rem' }}
                  disabled={formSubmitting}
                >
                  {formSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <span>Send Email</span>
                  )}
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid rgba(44, 41, 39, 0.05)',
        padding: '2.5rem 0',
        marginTop: 'auto',
        background: 'var(--bg-secondary)'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div>
            <p style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem' }}>Fiya Noushin</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Software Developer | Python • Django • FastAPI • React</p>
          </div>

          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
            &copy; {new Date().getFullYear()} Fiyanoushin.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="https://github.com/fiyanoushin" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} className="contact-link">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/fathima-fiya-noushin/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} className="contact-link">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </footer>

      {/* AESTHETIC FLOATING TOAST */}
      {toastMessage && (
        <div className="toast active" style={{
          borderColor: toastMessage.type === 'error' ? '#c77053' : 'var(--accent-sage)'
        }}>
          <CheckCircle size={16} style={{ color: toastMessage.type === 'error' ? '#c77053' : 'var(--accent-sage)' }} />
          <span>{toastMessage.text}</span>
        </div>
      )}
    </div>
  );
}
