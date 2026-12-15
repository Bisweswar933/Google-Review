import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Native <dialog> gives focus trapping and Escape-to-close.
export default function Modal({ title, children, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <motion.div className="modal-body" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2>{title}</h2>
        {children}
      </motion.div>
    </dialog>
  );
}
