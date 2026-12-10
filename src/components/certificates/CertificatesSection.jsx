import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { certificates } from "../../data/certificates";
import SectionHeading from "../shared/SectionHeading";
import "./CertificatesSection.css";

function CertificatesSection() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStart = useRef(null);
  const activeCertificate = certificates[activeIndex];

  function moveSelection(direction) {
    setActiveIndex((index) => (index + direction + certificates.length) % certificates.length);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveSelection(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveSelection(1);
    }
  }

  function handlePointerDown(event) {
    dragStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event) {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) > 48) moveSelection(distance < 0 ? 1 : -1);
  }

  return (
    <section id="certificates" className="certificates section-pad">
      <SectionHeading index="07 / CERTIFICATES">
        Learning, made<br /><em>visible.</em>
      </SectionHeading>
      <div className="certificate-gallery">
        <div className="certificate-viewer">
          <div
            className="certificate-stage"
            role="region"
            aria-label="Certificate gallery. Use the left and right arrow keys to browse."
            tabIndex={0}
            style={{ aspectRatio: `${activeCertificate.width} / ${activeCertificate.height}` }}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { dragStart.current = null; }}
          >
            {[2, 1].map((offset) => {
              const behindCertificate =
                certificates[(activeIndex + offset) % certificates.length];
              return (
                <div
                  className={`certificate-layer certificate-layer-${offset}`}
                  key={behindCertificate.id}
                  aria-hidden="true"
                />
              );
            })}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCertificate.id}
                className="certificate-front"
                initial={reducedMotion ? false : { opacity: 0, x: 18, rotate: 0.6 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -18, rotate: -0.6 }}
                transition={{ duration: reducedMotion ? 0 : 0.24 }}
              >
                {activeCertificate.file ? (
                  <img
                    className="certificate-preview-image"
                    title={`${activeCertificate.title} certificate preview`}
                    alt={`${activeCertificate.title}, issued by ${activeCertificate.issuer}`}
                    src={`/certificate-previews/${activeCertificate.id}.jpg`}
                  />
                ) : (
                  <div className="certificate-unavailable-preview">
                    <Award size={38} strokeWidth={1.3} aria-hidden="true" />
                    <span>Certificate file unavailable</span>
                  </div>
                )}
                {activeCertificate.featured && <span className="certificate-featured">FEATURED</span>}
              </motion.div>
            </AnimatePresence>
            <span className="certificate-drag-hint" aria-hidden="true">DRAG TO EXPLORE</span>
          </div>
          <div className="certificate-controls">
            <button type="button" aria-label="Previous certificate" onClick={() => moveSelection(-1)}>
              <ArrowLeft size={17} />
            </button>
            <p aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span aria-hidden="true"> / </span>
              {String(certificates.length).padStart(2, "0")}
            </p>
            <button type="button" aria-label="Next certificate" onClick={() => moveSelection(1)}>
              <ArrowRight size={17} />
            </button>
          </div>
          <div
            className="certificate-progress"
            role="progressbar"
            aria-label="Certificate gallery progress"
            aria-valuemin={1}
            aria-valuemax={certificates.length}
            aria-valuenow={activeIndex + 1}
          >
            <span style={{ transform: `scaleX(${(activeIndex + 1) / certificates.length})` }} />
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={activeCertificate.id}
            className="certificate-details"
            aria-live="polite"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
          >
            <p className="certificate-category">
              {activeCertificate.featured ? "FEATURED · " : ""}
              {activeCertificate.category}
            </p>
            <h3>{activeCertificate.title}</h3>
            <dl>
              <div><dt>Issuer</dt><dd>{activeCertificate.issuer}</dd></div>
              <div><dt>Date</dt><dd>{activeCertificate.date}</dd></div>
            </dl>
            <div className="certificate-topics">
              {activeCertificate.topics.map((topic) => <span key={topic}>{topic}</span>)}
            </div>
            {activeCertificate.file ? (
              <a
                className="certificate-original button button-primary"
                href={`${activeCertificate.file}#page=${activeCertificate.page}&zoom=page-fit`}
                target="_blank"
                rel="noreferrer"
              >
                View Original <ArrowUpRight size={16} />
              </a>
            ) : (
              <p className="certificate-missing" role="status">{activeCertificate.unavailableReason}</p>
            )}
            <p className="certificate-navigation-hint">
              Drag the preview or use the arrow keys to browse all {certificates.length} credentials.
            </p>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default CertificatesSection;
