// App.js
import portfolio from './img/portfolio.jpg';
import school from './img/school.jpg';
import React, { useState } from 'react';
import { 
   FaCode, FaBars, FaTimes, FaGithub, FaLinkedin, FaTwitter,
  FaGraduationCap, FaBriefcase, FaHtml5, FaCss3Alt, FaJs, FaReact, 
  FaNodeJs,FaGitAlt, FaFigma, FaLaptopCode, FaMobileAlt,
   FaPaintBrush, FaServer, FaEnvelope, 
  FaPhone, FaMapMarkerAlt
} from 'react-icons/fa';

import { 
  SiNextdotjs, 
  SiMongodb, 
  SiPostgresql, 
} from 'react-icons/si';
import { Link, animateScroll as scroll } from 'react-scroll';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      image: 'https://via.placeholder.com/400x300?text=E-Commerce+Platform',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      description: 'A full-featured e-commerce platform with product catalog, shopping cart, and payment integration.'
    },
   
    {
      id: 2,
      title: 'School Management Website',
      category: 'mobile',
      image: school,
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      github: '#',
      // live: '#',
      description: 'A mobile application for managing school activities, including attendance, grades, and communication.'
    },
    {
      id: 4,
      title: 'Design Portfolio Website',
      category: 'design',
      image: 'https://via.placeholder.com/400x300?text=Design+Portfolio+Website',
      tech: ['Figma', 'Webflow', 'Responsive Design'],
      github: '#',
      live: '#',
      description: 'A visually stunning portfolio website for a graphic designer with smooth animations.'
    },
  
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

    const filters = [
      { name: 'All', value: 'all', icon: <FaLaptopCode /> },
      { name: 'Web', value: 'web', icon: <FaLaptopCode /> },
      { name: 'Mobile', value: 'mobile', icon: <FaMobileAlt /> },
      { name: 'Design', value: 'design', icon: <FaPaintBrush /> },
      { name: 'Backend', value: 'backend', icon: <FaServer /> }
    ];

  const education = [
   
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'AWKUM Timergara Campus',
      year: '2023 - 2027',
      description: 'Focused on software engineering principles and database systems.'
    }
  ];

  const experience = [
    {
      title: 'Frontend Developer',
      company: '@ DevelopersHub Corporation.',
      year: '2025 - Present',
      description: 'Lead development of responsive web applications using HTML, CSS, and JavaScript.'
    }
  ];
  
  const categories = [
    {
      name: 'Frontend',
      icon: <FaReact />,
      skills: [
        { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
        { name: 'JavaScript', icon: <FaJs />, level: 85 },
        { name: 'React', icon: <FaReact />, level: 90 },
        { name: 'Next.js', icon: <SiNextdotjs />, level: 85 },
      ]
    },
    {
      name: 'Backend',
      icon: <FaNodeJs />,
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 85 },
        { name: 'Express', icon: <FaNodeJs />, level: 80 },
      ]
    },
    {
      name: 'Databases',
      icon: <SiMongodb />,
      skills: [
        { name: 'MySQL', icon: <SiPostgresql />, level: 70 },
      ]
    },
    {
      name: 'Tools & Others',
      icon: <FaGitAlt />,
      skills: [
        { name: 'Git', icon: <FaGitAlt />, level: 85 },
        { name: 'GitHub', icon: <FaGitAlt />, level: 85 },
        { name: 'Figma', icon: <FaFigma />, level: 75 },
      ]
    }
  ];

  // Helper function to get tech icons
  const getTechIcon = (tech) => {
    switch(tech) {
      case 'React':
        return <FaReact />;
      case 'Next.js':
        return <SiNextdotjs />;
      case 'Figma':
        return <FaFigma />;
      case 'Node.js':
        return <FaNodeJs />;
      default:
        return null;
    }
  };


  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <Link 
                to="hero" 
                smooth={true} 
                duration={500} 
                onClick={closeMenu}
                className="logo-link"
              >
                <FaCode className="logo-icon" /> Portfolio
              </Link>
            </div>
            
            <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
              <Link 
                to="hero" 
                smooth={true} 
                duration={500} 
                offset={-70}
                onClick={closeMenu}
                className="nav-link"
                activeClass="active"
              >
                Home
              </Link>
              <Link 
                to="about" 
                smooth={true} 
                duration={500} 
                offset={-70}
                onClick={closeMenu}
                className="nav-link"
                activeClass="active"
              >
                About
              </Link>
              <Link 
                to="technologies" 
                smooth={true} 
                duration={500} 
                offset={-70}
                onClick={closeMenu}
                className="nav-link"
                activeClass="active"
              >
                Skills
              </Link>
              <Link 
                to="projects" 
                smooth={true} 
                duration={500} 
                offset={-70}
                onClick={closeMenu}
                className="nav-link"
                activeClass="active"
              >
                Projects
              </Link>
              <Link 
                to="contact" 
                smooth={true} 
                duration={500} 
                offset={-70}
                onClick={closeMenu}
                className="nav-link"
                activeClass="active"
              >
                Contact
              </Link>
            
            </div>
            
            <div className="nav-toggle" onClick={toggleMenu}>
              {isOpen ? <FaTimes /> : <FaBars />}
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="hero" className="hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-text">
                <h1>
                  Hi, I'm <span className="highlight">Naveed Ul Hassan</span>
                  <br />
                  A Frontend Developer
                </h1>
                <p className="subtitle">
                  I create beautiful, functional websites and applications
                </p>
                <p>
                  I'm a passionate web developer focused on crafting clean, user-friendly experiences. 
                  I specialize in frontend development with modern technologies and frameworks.
                </p>
                <div className="hero-btns">
                  <Link 
                    to="projects" 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                    className="btn"
                  >
                    View My Work
                  </Link>
                  <a href="#contact" className="btn btn-outline">
                    Get In Touch
                  </a>
                </div>
                <div className="social-links">
                  <a href="https://github.com/Naveeduhassan" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                  </a>
                  <a href="https://www.linkedin.com/in/naveed-ul-hassan-902b8125b"
                   target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <FaTwitter />
                  </a>
                </div>
              </div>
              <div className="hero-image">
                <div className="profile-circle">
                  <img src={portfolio} alt="Naveed" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about">
          <div className="container">
            <div className="section-title">
              <h2>About Me</h2>
            </div>
            <div className="about-content">
              <div className="about-text">
                <p>
                  I'm a passionate web developer with over a year of experience creating 
                  digital experiences that are both beautiful and functional. My journey 
                  in web development started when I was in college, and I've been 
                  fascinated by the power of the web ever since.
                </p>
                <p>
                  I specialize in frontend development, focusing on creating responsive, 
                  accessible, and performant user interfaces. I enjoy solving complex 
                  problems and turning design concepts into reality. When I'm not coding, 
                  I'm usually reading about the latest web technologies or contributing 
                  to open-source projects.
                </p>
                <p>
                  My approach combines technical expertise with a strong sense of design 
                  and user experience. I believe that great websites should not only look 
                  good but also be intuitive and accessible to all users.
                </p>
                <a href="#contact" className="btn">Let's Work Together</a>
              </div>
              <div className="about-info">
                <div className="info-category">
                  <h3><FaGraduationCap /> Education</h3>
                  {education.map((item, index) => (
                    <div className="info-item" key={index}>
                      <h4>{item.degree}</h4>
                      <p className="info-school">{item.school}</p>
                      <p className="info-year">{item.year}</p>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
                <div className="info-category">
                  <h3><FaBriefcase /> Experience</h3>
                  {experience.map((item, index) => (
                    <div className="info-item" key={index}>
                      <h4>{item.title}</h4>
                      <p className="info-school">{item.company}</p>
                      <p className="info-year">{item.year}</p>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section id="technologies" className="technologies">
          <div className="container">
            <div className="section-title">
              <h2>My Skills</h2>
            </div>
            <div className="skills-content">
              {categories.map((category, index) => (
                <div className="skill-category" key={index}>
                  <h3>
                    {category.icon}
                    {category.name}
                  </h3>
                  <div className="skills-list">
                    {category.skills.map((skill, skillIndex) => (
                      <div className="skill-item" key={skillIndex}>
                        <div className="skill-header">
                          <div className="skill-icon">
                            {skill.icon}
                          </div>
                          <span>{skill.name}</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress" 
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                        <div className="skill-level">
                          {skill.level}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="projects">
          <div className="container">
            <div className="section-title">
              <h2>My Projects</h2>
            </div>
            <div className="filters">
              {filters.map((filter, index) => (
                <button
                  key={index}
                  className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.icon}
                  {filter.name}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <div className="project-card" key={project.id}>
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <div className="project-links">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                          <FaGithub />
                        </a>
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                          Live Demo
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech, index) => (
                        <span key={index} className="tech-tag">
                          {getTechIcon(tech)}
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact">
          <div className="container">
            <div className="section-title">
              <h2>Get In Touch</h2>
            </div>
            <div className="contact-content">
              <div className="contact-info">
                <h3>Let's Talk</h3>
                <p>
                  I'm always interested in new opportunities and exciting projects. 
                  Feel free to contact me for collaborations or just to say hello!
                </p>
                <div className="contact-details">
                  <div className="contact-item">
                    <FaEnvelope />
                    <div>
                      <h4>Email</h4>
                      <p>www.naveedulhassan048@gmail.com</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaPhone />
                    <div>
                      <h4>Phone</h4>
                      <p>+92 304-0247439</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaMapMarkerAlt />
                    <div>
                      <h4>Location</h4>
                      <p>KPK, Pakistan</p>
                    </div>
                  </div>
                </div>
                <div className="social-links">
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <FaTwitter />
                  </a>
                  <a href="www.linkedin.com/in/naveed-ul-hassan-902b8125b"
                   target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                  </a>
                  <a href="https://github.com/Naveeduhassan" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                  </a>
                </div>
              </div>
              <div className="contact-form">
                <form onSubmit={handleFormSubmit}>
                  {isSubmitted ? (
                    <div className="success-message">
                      Thank you! Your message has been sent successfully.
                    </div>
                  ) : (
                    <>
                      <div className="form-group">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleFormChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="email"
                          name="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={handleFormChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="text"
                          name="subject"
                          placeholder="Subject"
                          value={formData.subject}
                          onChange={handleFormChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <textarea
                          name="message"
                          placeholder="Your Message"
                          value={formData.message}
                          onChange={handleFormChange}
                          rows="5"
                          required
                        ></textarea>
                      </div>
                      <button type="submit" className="btn">
                        Send Message
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <Link 
                to="hero" 
                smooth={true} 
                duration={500}
                className="logo-link"
              >
                <FaCode /> Portfolio
              </Link>
              <p>Creating digital experiences with passion and precision.</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link 
                    to="hero" 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="about" 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link 
                    to="technologies" 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                  >
                    Skills
                  </Link>
                </li>
                <li>
                  <Link 
                    to="projects" 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link 
                    to="contact" 
                    smooth={true} 
                    duration={500} 
                    offset={-70}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer-contact">
              <h4>Contact Info</h4>
              <p>
                <span>Email:</span> www.naveedulhassan048@gmail.com
              </p>
              <p>
                <span>Phone:</span> +92 304-0247439
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Naveed Ul Hassan. All rights reserved.</p>
            <p>Designed & Built with <span className="heart">♥</span> using React</p>
          </div>
        </div>
      </footer>
    </div>

  );
}

export default App;