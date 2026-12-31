import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconClose, IconExternal, IconGamepad } from './Icons';

export const ProjectModal = ({ project, onClose }) => {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    lastFocusedRef.current = document.activeElement;
    document.body.classList.add('modal-open');
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="modal-dialog glass-panel"
            style={{ '--proj-color': project.color, '--proj-rgb': project.rgb, '--proj-gradient': project.gradient }}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-top-bar" aria-hidden="true" />
            <div className="modal-header">
              <div>
                <span className="modal-category">{project.category} · {project.date}</span>
                <h2 id="project-modal-title" className="modal-title">{project.title}</h2>
                <p className="modal-subtitle">{project.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <IconClose />
              </button>
            </div>

            {project.image && (
              <div className="modal-media">
                <img
                  src={project.image}
                  alt={project.imageAlt || `${project.title} preview`}
                  width={1200}
                  height={655}
                  decoding="async"
                />
              </div>
            )}

            <p className="modal-desc">{project.description}</p>

            <h3 className="modal-section-heading">Key Highlights</h3>
            <ul className="proj-highlights modal-highlights">
              {project.highlights.map((h) => (
                <li key={h}>
                  <span className="hl-dot" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h3 className="modal-section-heading">Tech Stack</h3>
            <div className="proj-stack modal-stack">
              {project.tech.map((t) => (
                <span key={t} className="proj-chip">{t}</span>
              ))}
            </div>

            <div className="modal-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-play btn-sm"
                  aria-label={`${project.liveLabel || 'Open live demo'} for ${project.title} (opens in new tab)`}
                >
                  <IconGamepad width={16} height={16} />
                  {project.liveLabel || 'Play Live'}
                  <IconExternal width={14} height={14} />
                </a>
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-sm"
                aria-label={`${project.linkLabel} for ${project.title} on GitHub (opens in new tab)`}
              >
                {project.linkLabel}
                <IconExternal width={15} height={15} />
              </a>
              <button type="button" className="btn-outline btn-sm" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
