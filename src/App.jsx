import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  BrainCircuit,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  CodeXml,
  Download,
  ExternalLink,
  Lightbulb,
  Mail,
  Menu,
  MessageCircle,
  Plug,
  Search,
  Settings,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";

import {
  journey,
  learning,
  profile,
  projects,
  skills,
  stats,
} from "./data/profile.js";
import "./App.css";

const BASE = import.meta.env.BASE_URL;
const asset = (path) => (path ? `${BASE}${path.replace(/^\//, "")}` : "");

const whatsappUrl = profile.whatsapp
  ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
      profile.whatsappMessage,
    )}`
  : profile.linkedin;

const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "recorrido", label: "Recorrido" },
  { id: "proyectos", label: "Proyectos" },
  { id: "conocimientos", label: "Conocimientos" },
  { id: "contacto", label: "Contacto" },
];

const ICONS = {
  search: Search,
  settings: Settings,
  brain: BrainCircuit,
  check: ClipboardCheck,
  code: CodeXml,
  plug: Plug,
};

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function useEscape(onEscape, enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const handler = (event) => {
      if (event.key === "Escape") onEscape();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onEscape, enabled]);
}

function LinkedInIcon() {
  return (
    <span className="linkedin-custom" aria-hidden="true">
      in
    </span>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 3C8.82 3 3 8.6 3 15.5c0 2.43.73 4.7 1.99 6.62L3.7 29l7.08-1.85A13.5 13.5 0 0 0 16 28c7.18 0 13-5.6 13-12.5S23.18 3 16 3Zm0 22.7c-1.8 0-3.55-.48-5.08-1.4l-.36-.21-4.2 1.1.77-4.02-.24-.38a9.84 9.84 0 0 1-1.57-5.29C5.32 9.87 10.1 5.3 16 5.3s10.68 4.57 10.68 10.2S21.9 25.7 16 25.7Zm5.86-7.62c-.32-.15-1.9-.9-2.2-1-.3-.1-.51-.15-.73.16-.21.3-.83 1-.99 1.2-.18.2-.36.23-.67.08-1.85-.88-3.06-1.58-4.29-3.58-.32-.53.32-.49.92-1.63.1-.2.05-.38-.03-.54-.08-.15-.73-1.68-1-2.3-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.38-.3.3-1.14 1.07-1.14 2.6s1.18 3.02 1.34 3.23c.16.2 2.31 3.4 5.6 4.77 2.08.87 2.9.94 3.94.8 1.26-.18 1.9-1.24 2.17-2.44.27-1.2.27-2.23.19-2.44-.08-.21-.29-.31-.6-.46Z"
      />
    </svg>
  );
}

function ProjectFallback({ type }) {
  if (type === "whatsapp") {
    return (
      <div className="project-fallback fallback-whatsapp" aria-hidden="true">
        <div className="wa-logo">
          <WhatsAppIcon />
        </div>

        <div className="fake-chat">
          <span className="chat-label">Conversación automatizada</span>
          <p className="bubble right">Hola! Te escribo desde el script 👋</p>
          <p className="bubble left">El proceso se completó correctamente.</p>
          <p className="bubble right short">Perfecto, gracias!</p>
        </div>
      </div>
    );
  }

  if (type === "sheets") {
    return (
      <div className="project-fallback fallback-sheets" aria-hidden="true">
        <div className="sheet-logo">▦</div>
        <ArrowRight />
        <div className="workflow-mini">
          <span>
            <CheckCircle2 /> Nuevo registro
          </span>
          <span>
            <CheckCircle2 /> Estado: Completado
          </span>
          <span>
            <CheckCircle2 /> Email enviado
          </span>
        </div>
        <ArrowRight />
        <div className="mail-logo">
          <Mail />
        </div>
      </div>
    );
  }

  return (
    <div className="project-fallback fallback-links" aria-hidden="true">
      <div className="document-icon">
        <span />
        <span />
        <span />
      </div>

      <div className="link-error">
        <strong>404</strong>
        <small>LINK ERROR</small>
      </div>

      <div className="url-list">
        <span>
          ejemplo.com <b>200</b>
        </span>
        <span>
          sitio.com/docs <b className="error">404</b>
        </span>
        <span>
          test.com/guia <b>200</b>
        </span>
      </div>
    </div>
  );
}

function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.image) {
    return <ProjectFallback type={project.fallback} />;
  }

  return (
    <img
      src={asset(project.image)}
      alt={`Vista del proyecto ${project.title}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function ContactCard({ close }) {
  return (
    <div className="contact-card">
      {close && (
        <button
          className="contact-close"
          onClick={close}
          aria-label="Cerrar contacto"
        >
          <X />
        </button>
      )}

      <div className="contact-profile">
        <div className="contact-avatar">
          <img
            src={asset("images/marco.webp")}
            alt={profile.name}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <span>{profile.shortName[0]}</span>
        </div>

        <div>
          <strong>{profile.name}</strong>
          {profile.available && (
            <small>
              <i />
              Disponible para nuevas oportunidades
            </small>
          )}
        </div>
      </div>

      <div className="contact-message">
        <strong>¡Hola! 👋</strong>
        <p>
          Si te interesan mis proyectos, tenés alguna consulta o querés
          charlar sobre oportunidades, escribime.
        </p>
      </div>

      <a
        className="contact-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        {profile.whatsapp ? (
          <>
            <WhatsAppIcon />
            Escribirme por WhatsApp
          </>
        ) : (
          <>
            <LinkedInIcon />
            Escribirme por LinkedIn
          </>
        )}
      </a>

      <div className="contact-other">
        <span>También podés encontrarme en:</span>
      </div>

      <div className="contact-links">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <LinkedInIcon />
          <div>
            <strong>LinkedIn</strong>
            <small>{profile.linkedinUser}</small>
          </div>
          <ExternalLink />
        </a>

        {profile.email && (
          <a href={`mailto:${profile.email}`} className="contact-link">
            <Mail />
            <div>
              <strong>Email</strong>
              <small>{profile.email}</small>
            </div>
            <ExternalLink />
          </a>
        )}

        {profile.github && (
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <CodeXml />
            <div>
              <strong>GitHub</strong>
              <small>{profile.github.replace(/^https?:\/\//, "")}</small>
            </div>
            <ExternalLink />
          </a>
        )}
      </div>
    </div>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Modal({ open, onClose, className, label, children }) {
  const dialogRef = useRef(null);
  useEscape(onClose, open);

  // Accesibilidad: al abrir, el foco entra al modal y queda atrapado
  // adentro con Tab; al cerrar, vuelve al botón que lo abrió.
  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const frame = requestAnimationFrame(() => dialogRef.current?.focus());

    const trap = (event) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || current === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", trap);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", trap);
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={className}
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            onClick={(event) => event.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseStudy({ project, close, contact }) {
  return (
    <div className="case-card">
      <button
        className="contact-close"
        onClick={close}
        aria-label="Cerrar caso de estudio"
      >
        <X />
      </button>

      <div className="case-image">
        <ProjectImage project={project} />
      </div>

      <div className="case-body">
        <span className="section-number">CASO {project.id}</span>
        <h4>{project.title}</h4>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <dl className="case-steps">
          <div>
            <dt>
              <Target /> Problema
            </dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>
              <Lightbulb /> Solución
            </dt>
            <dd>{project.solution}</dd>
          </div>
          <div>
            <dt>
              <TrendingUp /> Resultado
            </dt>
            <dd>{project.result}</dd>
          </div>
          {project.qa && (
            <div>
              <dt>
                <Bug /> Mirada QA
              </dt>
              <dd>{project.qa}</dd>
            </div>
          )}
        </dl>

        <p className="case-note">
          El código de este proyecto es privado. Si querés ver una demo o
          conocer más detalles, escribime.
        </p>

        <button className="button-primary" onClick={contact}>
          Consultar por este proyecto
          <MessageCircle />
        </button>
      </div>
    </div>
  );
}

function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [dockHover, setDockHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [caseStudy, setCaseStudy] = useState(null);

  const active = useActiveSection(NAV.map((item) => item.id));

  const go = (id) => {
    setMenuOpen(false);
    scrollTo(id);
  };

  const openContact = () => {
    setCaseStudy(null);
    setContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <div className="global-grid" />
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <a className="skip-link" href="#sobre-mi">
          Saltar al contenido
        </a>

        <header className="navbar">
          <div className="navbar-inner">
            <button
              className="brand"
              onClick={() => go("inicio")}
              aria-label="Ir al inicio"
            >
              {profile.shortName.toUpperCase()}
              <span>.</span>
            </button>

            <nav aria-label="Secciones">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  className={active === item.id ? "selected" : undefined}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => go(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="nav-actions">
              {profile.cv ? (
                <a
                  className="nav-cv"
                  href={asset(profile.cv)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download />
                  Descargar CV
                </a>
              ) : (
                <button className="nav-cv" onClick={openContact}>
                  <MessageCircle />
                  Contactame
                </button>
              )}

              <button
                className="nav-toggle"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="mobile-nav"
                aria-label="Secciones"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {NAV.map((item) => (
                  <button
                    key={item.id}
                    className={active === item.id ? "selected" : undefined}
                    onClick={() => go(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          <section id="inicio" className="hero">
            <div className="hero-content">
              <motion.div
                className="hero-text"
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="eyebrow">
                  <i />
                  QA · TESTING · AUTOMATIZACIÓN CON IA
                </div>

                <h1>
                  Hola, soy <span>{profile.shortName}.</span>
                </h1>

                <h2>
                  Empecé en QA Manual.
                  <br />
                  Hoy también uso IA para
                  <br />
                  <strong>transformar problemas en soluciones.</strong>
                </h2>

                <p className="hero-description">
                  Testing, análisis, automatización y aprendizaje continuo.{" "}
                  <br />
                  No busco saberlo todo: busco entender el problema,{" "}
                  <br />
                  investigar, probar y encontrar una solución.
                </p>

                <div className="hero-actions">
                  <button
                    className="button-primary"
                    onClick={() => go("proyectos")}
                  >
                    Ver proyectos
                    <ArrowRight />
                  </button>

                  <button className="button-outline" onClick={openContact}>
                    Hablemos
                    <MessageCircle />
                  </button>
                </div>

                <div className="stats">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <strong className={stat.accent ? "infinity" : undefined}>
                        {stat.value}
                      </strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="hero-visual"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9 }}
              >
                <div className="hero-photo">
                  <img
                    src={asset("images/hero-workspace.webp")}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="hero-photo-fallback">
                    <div className="fallback-laptop">
                      <div className="fallback-screen">
                        <div className="fallback-top">
                          <span />
                          <span />
                          <span />
                        </div>

                        <div className="fallback-workflow">
                          <div className="node n1">QA</div>
                          <div className="node n2">API</div>
                          <div className="node n3">IA</div>
                          <div className="node n4">✓</div>

                          <i className="line l1" />
                          <i className="line l2" />
                          <i className="line l3" />
                        </div>
                      </div>

                      <div className="fallback-keyboard" />
                    </div>
                  </div>

                  <div className="photo-overlay" />
                </div>

                {[
                  { cls: "float-testing", Icon: Search, label: "Testing", y: -8, d: 4 },
                  { cls: "float-automation", Icon: Settings, label: "Automatización", y: 7, d: 4.8 },
                  { cls: "float-ai", Icon: BrainCircuit, label: "IA", y: -6, d: 4.4 },
                  { cls: "float-solutions", Icon: Zap, label: "Soluciones", y: 8, d: 5 },
                ].map(({ cls, Icon, label, y, d }) => (
                  <motion.div
                    key={cls}
                    className={`float-card ${cls}`}
                    animate={{ y: [0, y, 0] }}
                    transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Icon />
                    {label}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          <section id="sobre-mi" className="about-section">
            <div className="content-width about-grid">
              <div>
                <span className="section-number">01.</span>
                <h3>
                  No se trata solo
                  <br />
                  de <em>encontrar bugs.</em>
                </h3>
              </div>

              <div className="about-text">
                <p>
                  Mi recorrido comenzó en QA Manual, trabajando con testing
                  funcional y exploratorio. Con el tiempo empecé a buscar
                  formas de resolver tareas repetitivas, validar más rápido y
                  entender mejor lo que ocurre detrás de una aplicación.
                </p>

                <p>
                  Hoy complemento el testing con automatizaciones, APIs,
                  datos e inteligencia artificial como herramienta de apoyo
                  para investigar y construir soluciones.
                </p>

                <div className="qualities">
                  {["Proactividad", "Responsabilidad", "Pensamiento crítico", "Aprendizaje continuo"].map(
                    (quality) => (
                      <span key={quality}>
                        <CheckCircle2 /> {quality}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>

          <section id="recorrido" className="journey-section">
            <div className="content-width">
              <span className="section-number">02.</span>

              <div className="section-heading">
                <h3>Mi recorrido</h3>
                <p>
                  De QA Manual a incorporar automatización e inteligencia
                  artificial como herramientas para resolver problemas.
                </p>
              </div>

              <div className="journey-grid">
                {journey.map((step, index) => {
                  const Icon = ICONS[step.icon];
                  return (
                    <article
                      key={step.title}
                      className={step.featured ? "featured" : undefined}
                    >
                      <Icon />
                      <small aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </small>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="proyectos" className="projects-section">
            <div className="content-width projects-shell">
              <div className="projects-header">
                <div>
                  <span className="section-number">03.</span>
                  <h3>Proyectos</h3>
                </div>

                <p>
                  Algunos proyectos en los que apliqué testing, automatización
                  e IA para resolver problemas reales. El código es privado,
                  pero en cada caso de estudio te cuento el problema, la
                  solución y el resultado.
                </p>
              </div>

              <div className="projects-grid">
                {projects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    className="project"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -7 }}
                  >
                    <div className="project-image">
                      <ProjectImage project={project} />
                    </div>

                    <div className="project-body">
                      <h4>{project.title}</h4>
                      <p>{project.description}</p>

                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>

                      <div className="project-actions">
                        <button
                          className="project-primary"
                          onClick={() => setCaseStudy(project)}
                        >
                          Ver caso de estudio
                          <ArrowRight />
                        </button>

                        <button className="project-contact" onClick={openContact}>
                          <WhatsAppIcon />
                          Consultar
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section id="conocimientos" className="knowledge-section">
            <div className="content-width">
              <span className="section-number">04.</span>

              <div className="section-heading">
                <h3>
                  Aprender,
                  <br />
                  probar y construir.
                </h3>
                <p>
                  Las prácticas y herramientas que uso en el día a día para
                  asegurar calidad y automatizar lo repetitivo.
                </p>
              </div>

              <div className="skills-grid">
                {skills.map((group) => {
                  const Icon = ICONS[group.icon];
                  return (
                    <article key={group.title} className="skill-group">
                      <header>
                        <Icon />
                        <h4>{group.title}</h4>
                      </header>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              <div className="knowledge-card">
                <BrainCircuit />

                <div>
                  <small>ACTUALMENTE APRENDIENDO</small>
                  <strong>{learning.title}</strong>
                  <p>{learning.text}</p>
                </div>

                <span className="learning-status">
                  <i />
                  En curso
                </span>
              </div>
            </div>
          </section>

          <section id="contacto" className="final-section">
            <div className="content-width final-box">
              <div>
                <span className="section-number">05.</span>
                <h3>
                  ¿Tenés una idea,
                  <br />
                  proyecto o desafío?
                </h3>
              </div>

              <div>
                <p>
                  Si querés conocer más sobre mis proyectos o conversar sobre
                  una oportunidad, podemos hablar.
                </p>

                <div className="final-actions">
                  <button className="button-primary" onClick={openContact}>
                    Hablemos
                    <MessageCircle />
                  </button>

                  <a
                    className="button-outline"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                    <ExternalLink />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <div
          className={`contact-dock-area${active === "inicio" ? " is-hidden" : ""}`}
          onMouseEnter={() => setDockHover(true)}
          onMouseLeave={() => setDockHover(false)}
        >
          <AnimatePresence>
            {dockHover && !contactOpen && !caseStudy && (
              <motion.div
                className="dock-preview"
                initial={{ opacity: 0, x: 25, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 25, scale: 0.96 }}
              >
                <ContactCard />
              </motion.div>
            )}
          </AnimatePresence>

          <aside className="dock" aria-label="Contacto rápido">
            <button
              className="dock-whatsapp"
              onClick={openContact}
              aria-label="Abrir contacto"
            >
              {profile.whatsapp ? <WhatsAppIcon /> : <MessageCircle />}
              <i />
            </button>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>

            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Enviar email">
                <Mail />
              </a>
            )}

            <button onClick={() => go("inicio")} aria-label="Volver arriba">
              <ArrowUp />
            </button>
          </aside>
        </div>

        <Modal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          className="contact-modal"
          label="Contacto"
        >
          <ContactCard close={() => setContactOpen(false)} />
        </Modal>

        <Modal
          open={Boolean(caseStudy)}
          onClose={() => setCaseStudy(null)}
          className="case-modal"
          label={caseStudy ? `Caso de estudio: ${caseStudy.title}` : ""}
        >
          {caseStudy && (
            <CaseStudy
              project={caseStudy}
              close={() => setCaseStudy(null)}
              contact={openContact}
            />
          )}
        </Modal>

        <footer>
          <strong>
            {profile.shortName.toUpperCase()}
            <span>.</span>
          </strong>
          <p>QA · Testing · Automatización · IA</p>
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
