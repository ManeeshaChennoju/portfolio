import { motion } from "framer-motion";
import { Variants } from "framer-motion";

import {
  Phone,
  Mail,
  Linkedin,
  Download,
  ChevronRight,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

import {
  cvFile,
  skills,
  experience,
  education,
  languages,
  personalInfo,
  summary,
  workExperience,
  navLinks,
} from "../data/portfolioData";

const fade: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
    },
  }),
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar__inner">
          <a href="#" className="navbar__logo">
            CM.
          </a>

          <nav
            className={`navbar__links ${
              menuOpen ? "navbar__links--open" : ""
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              className="btn btn--outline btn--sm"
              onClick={() => setMenuOpen(false)}
            >
              Let's Talk
            </a>
          </nav>

          <button
            className="navbar__toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main className="main">
        {/* Hero */}
        <motion.section
          className="section hero"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div
            variants={fade}
            custom={0}
            className="hero__eyebrow"
          >
            <span className="hero__line" />
            <span className="hero__label">{personalInfo.title}</span>
          </motion.div>

          <motion.h1
            variants={fade}
            custom={1}
            className="hero__name"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.h2
            variants={fade}
            custom={2}
            className="hero__tagline"
          >
            I design and build scalable full stack web applications and
            enterprise solutions.
          </motion.h2>

          <motion.p
            variants={fade}
            custom={3}
            className="hero__location"
          >
            <MapPin size={18} />
            {personalInfo.location}
          </motion.p>

          <motion.div
            variants={fade}
            custom={4}
            className="hero__cta"
          >
            <a
              href={cvFile}
              download="Chennoju_Maneesha_CV.pdf"
              className="btn btn--primary"
            >
              <Download size={16} />
              Download CV
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </motion.div>
        </motion.section>

        {/* About */}
        <motion.section
          id="about"
          className="section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h3
            variants={fade}
            className="section__title"
          >
            <span className="section__num">01.</span> Summary
          </motion.h3>

          <motion.div
            variants={fade}
            className="about__body"
          >
            {summary.map((item, index) => (
              <p key={index}>{item}</p>
            ))}
          </motion.div>
        </motion.section>

        {/* Skills */}
        <motion.section
          id="skills"
          className="section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h3
            variants={fade}
            className="section__title"
          >
            <span className="section__num">02.</span> Technical Skills
          </motion.h3>

          <div className="skills__grid">
            {skills.map((group, index) => (
              <motion.div
                key={index}
                variants={fade}
                custom={index}
                className="skill-card"
              >
                <h4 className="skill-card__category">
                  {group.category}
                </h4>

                <div className="skill-card__tags">
                  {group.items.map((item, idx) => (
                    <span key={idx} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          id="experience"
          className="section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h3
            variants={fade}
            className="section__title"
          >
            <span className="section__num">03.</span> Experience
          </motion.h3>

          <div className="timeline">
            <div className="timeline__dot" />
            <div className="timeline__line" />

            <motion.div
              variants={fade}
              className="timeline__item"
            >
              <div className="timeline__header">
                <div>
                  <h4 className="timeline__role">
                    {workExperience.role}
                  </h4>

                  <p className="timeline__company">
                    {workExperience.company}
                  </p>
                </div>

                <span className="timeline__period">
                  {workExperience.period}
                </span>
              </div>

              <ul className="timeline__list">
                {experience.map((item, index) => (
                  <li
                    key={index}
                    className="timeline__point"
                  >
                    <ChevronRight
                      size={14}
                      className="timeline__chevron"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Education & Languages */}
        <motion.section
          id="education"
          className="section edu-lang"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <div className="edu-lang__col">
            <motion.h3
              variants={fade}
              className="section__title"
            >
              <span className="section__num">04.</span> Education
            </motion.h3>

            <div className="edu__list">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fade}
                  custom={index}
                  className="edu-card"
                >
                  <div className="edu-card__top">
                    <h4 className="edu-card__degree">
                      {item.degree}
                    </h4>

                    {item.year && (
                      <span className="edu-card__year">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <p className="edu-card__school">
                    {item.school}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="edu-lang__col">
            <motion.h3
              variants={fade}
              className="section__title"
            >
              <span className="section__num">05.</span> Languages
            </motion.h3>

            <div className="lang__list">
              {languages.map((lang, index) => (
                <motion.div
                  key={index}
                  variants={fade}
                  custom={index}
                  className="lang-card"
                >
                  <span className="lang-card__name">
                    {lang.name}
                  </span>

                  <span
                    className={`tag tag--level ${
                      lang.level === "Native"
                        ? "tag--primary"
                        : ""
                    }`}
                  >
                    {lang.level}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          id="contact"
          className="section contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.span
            variants={fade}
            className="contact__eyebrow"
          >
            06. What's Next?
          </motion.span>

          <motion.h3
            variants={fade}
            className="contact__title"
          >
            Get In Touch
          </motion.h3>

          <motion.p
            variants={fade}
            className="contact__body"
          >
            I am actively looking for new opportunities.
            Whether you have a question or want to discuss
            a project, my inbox is always open.
          </motion.p>

          <motion.div
            variants={fade}
            className="contact__btns"
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn btn--primary btn--lg"
            >
              <Mail size={16} />
              Say Hello
            </a>

            <a
              href={`tel:${personalInfo.phone}`}
              className="btn btn--outline btn--lg"
            >
              <Phone size={16} />
              {personalInfo.phone}
            </a>
          </motion.div>

          <motion.div
            variants={fade}
            className="contact__social"
          >
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact__social-link"
            >
              <Linkedin size={22} />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </motion.section>
      </main>

      <footer className="footer">
        <p>
          Built with precision by {personalInfo.name}.
        </p>

        <p className="footer__copy">
          © {new Date().getFullYear()} All Rights Reserved
        </p>
      </footer>
    </div>
  );
}