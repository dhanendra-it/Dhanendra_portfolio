import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  MapPin,
  Building2,
  GraduationCap,
} from "lucide-react";
import { getProjectBySlug } from "./projectsData";
import Footer from "./Footer";
import "./projectDetail.css";

const EASE = [0.16, 1, 0.3, 1];
const pad = (n) => String(n).padStart(2, "0");

const ProjectDetailContent = ({ slug }) => {
  const project = getProjectBySlug(slug);
  const cs = project?.caseStudy;
  const gallery = cs?.gallery ?? [];
  const count = gallery.length;

  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const goPrev = useCallback(() => {
    if (!count) return;
    setActiveIdx((i) => (i - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (!count) return;
    setActiveIdx((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  if (!project || !cs) {
    return (
      <div className="cs">
        <div className="cs__wrap" style={{ paddingTop: "6rem", textAlign: "center" }}>
          <p className="cs__sec-kicker">404 · Not Found</p>
          <h1 className="cs__title" style={{ marginTop: "0.75rem" }}>
            Case study not found
          </h1>
          <p className="cs__tagline" style={{ margin: "1.25rem auto 2.2rem" }}>
            This project either uses a single preview card or hasn’t been documented yet.
          </p>
          <Link to="/#project" className="cs__cta-link">
            <ArrowLeft size={14} /> Back to Selected Work
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const activeSlide = gallery[activeIdx] || gallery[0];

  return (
    <div className="cs">
      <main className="cs__wrap">
        <Link to="/#project" className="cs__back">
          <ArrowLeft aria-hidden="true" />
          Back to Selected Work
        </Link>

        {/* ───────── HERO ───────── */}
        <motion.header
          className="cs__hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="cs__eyebrow">
            <span className="cs__badge">Flagship Case Study</span>
            <span>{[project.category, project.year].filter(Boolean).join(" · ")}</span>
          </div>

          <h1 className="cs__title">
            {project.title.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{project.title.split(" ").slice(-1)[0]}</em>
          </h1>

          <p className="cs__tagline">{cs.tagline}</p>

          <div className="cs__meta">
            <div className="cs__meta-item">
              <span>Client</span>
              <strong>{cs.client?.name}</strong>
            </div>
            <div className="cs__meta-item">
              <span>Role</span>
              <strong>{cs.role}</strong>
            </div>
            <div className="cs__meta-item">
              <span>Platform</span>
              <strong>{cs.platform}</strong>
            </div>
            <div className="cs__meta-item">
              <span>Release</span>
              <strong>{cs.version}</strong>
            </div>
          </div>
        </motion.header>

        {/* ───────── 5-SCREENSHOT INTERACTIVE GALLERY ───────── */}
        {gallery.length > 0 && (
          <section className="cs__gallery" aria-label="Application screenshots">
            <div className="cs__stage">
              <div className="cs__chrome">
                <span className="cs__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="cs__chrome-label">
                  {project.title} — {activeSlide.module}
                </span>
                <div className="cs__chrome-actions">
                  <button
                    type="button"
                    className="cs__icon-btn"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="cs__icon-btn"
                    onClick={goNext}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="cs__icon-btn"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full screen preview"
                  >
                    <Maximize2 size={14} />
                  </button>
                </div>
              </div>

              <div
                className="cs__viewport"
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setLightboxOpen(true)}
                aria-label={`Inspect ${activeSlide.title} full screen`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={`${project.title} — ${activeSlide.title}`}
                    initial={{ opacity: 0.25, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                </AnimatePresence>
              </div>

              <div className="cs__caption">
                <div>
                  <h3>{activeSlide.title}</h3>
                  <p>{activeSlide.caption}</p>
                </div>
                <span className="cs__counter">
                  {pad(activeIdx + 1)} / {pad(gallery.length)}
                </span>
              </div>
            </div>

            <div className="cs__thumbs" role="tablist" aria-label="Select screenshot">
              {gallery.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  data-active={idx === activeIdx}
                  className="cs__thumb"
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="cs__thumb-img">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="cs__thumb-meta">
                    <span className="cs__thumb-num">{pad(idx + 1)}</span>
                    <span className="cs__thumb-title">{item.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ───────── HIGHLIGHTS / METRICS ───────── */}
        {cs.metrics?.length > 0 && (
          <section className="cs__metrics" aria-label="Project highlights">
            {cs.metrics.map((m) => (
              <div key={m.label} className="cs__metric">
                <div className="cs__metric-val">{m.value}</div>
                <div className="cs__metric-lbl">{m.label}</div>
              </div>
            ))}
          </section>
        )}

        {/* ───────── CLIENT SPOTLIGHT ───────── */}
        {cs.client && (
          <section className="cs__section">
            <div className="cs__sec-head">
              <div>
                <p className="cs__sec-kicker">(01 · Client Profile)</p>
                <h2 className="cs__h2">Built for {cs.client.name}</h2>
              </div>
            </div>

            <div className="cs__client">
              <div>
                <h3>{cs.client.name}</h3>
                <p>{cs.client.summary}</p>
              </div>
              <div className="cs__client-facts">
                <div className="cs__fact">
                  <Building2 aria-hidden="true" />
                  <div>
                    <small>Organization</small>
                    <span>{cs.client.name}</span>
                  </div>
                </div>
                <div className="cs__fact">
                  <MapPin aria-hidden="true" />
                  <div>
                    <small>Location</small>
                    <span>{cs.client.location}</span>
                  </div>
                </div>
                <div className="cs__fact">
                  <GraduationCap aria-hidden="true" />
                  <div>
                    <small>Programs</small>
                    <span>{cs.client.domain}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ───────── CHALLENGE & SOLUTION ───────── */}
        <section className="cs__section">
          <div className="cs__sec-head">
            <div>
              <p className="cs__sec-kicker">(02 · Context)</p>
              <h2 className="cs__h2">Problem &amp; Engineering Solution</h2>
            </div>
          </div>

          <div className="cs__two">
            <article className="cs__box">
              <h3>The Challenge</h3>
              <p>{cs.challenge}</p>
            </article>
            <article className="cs__box">
              <h3>The Solution</h3>
              <p>{cs.solution}</p>
            </article>
          </div>
        </section>

        {/* ───────── CORE CAPABILITIES ───────── */}
        {cs.features?.length > 0 && (
          <section className="cs__section">
            <div className="cs__sec-head">
              <div>
                <p className="cs__sec-kicker">(03 · Capabilities)</p>
                <h2 className="cs__h2">Core Modules Shipped</h2>
              </div>
            </div>

            <div className="cs__features">
              {cs.features.map((feat, idx) => (
                <article key={feat.title} className="cs__feat">
                  <span className="cs__feat-num">{pad(idx + 1)}</span>
                  <h3>{feat.title}</h3>
                  <p>{feat.detail}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ───────── ARCHITECTURE & TECH STACK ───────── */}
        {cs.architecture?.length > 0 && (
          <section className="cs__section">
            <div className="cs__sec-head">
              <div>
                <p className="cs__sec-kicker">(04 · Architecture)</p>
                <h2 className="cs__h2">System Stack &amp; Layers</h2>
              </div>
            </div>

            <div className="cs__arch">
              {cs.architecture.map((row) => (
                <div key={row.layer} className="cs__arch-row">
                  <span className="cs__arch-layer">{row.layer}</span>
                  <span className="cs__arch-stack">{row.stack}</span>
                </div>
              ))}
            </div>

            <ul className="cs__tags">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ───────── BOTTOM NAVIGATION ───────── */}
        <div className="cs__footer-nav">
          <Link to="/#project" className="cs__cta-link">
            <ArrowLeft size={14} aria-hidden="true" />
            All Projects
          </Link>
          <Link to="/Contact" className="cs__cta-link">
            Build a custom ERP for your business
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </main>

      <Footer />

      {/* ───────── FULLSCREEN LIGHTBOX ───────── */}
      <AnimatePresence>
        {lightboxOpen && activeSlide && (
          <motion.div
            className="cs__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <div className="cs__lightbox-bar" onClick={(e) => e.stopPropagation()}>
              <span>
                {pad(activeIdx + 1)} / {pad(gallery.length)} — {activeSlide.title}
              </span>
              <button
                type="button"
                className="cs__lightbox-close"
                onClick={() => setLightboxOpen(false)}
              >
                Close <X size={14} />
              </button>
            </div>
            <img
              src={activeSlide.src}
              alt={activeSlide.title}
              className="cs__lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="cs__lightbox-nav" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="cs__lightbox-close"
                onClick={goPrev}
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <button
                type="button"
                className="cs__lightbox-close"
                onClick={goNext}
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  return <ProjectDetailContent key={slug} slug={slug} />;
};

export default ProjectDetail;
